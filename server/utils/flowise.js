import axios from 'axios';

/**
 * Вызов FlowiseAI для оценки сценариев
 */
export async function callFlowiseAgent(scenarios) {
  const baseUrl = process.env.FLOWISE_BASE_URL;
  const chatflowId = process.env.FLOWISE_CHATFLOW_ID;
  const apiKey = process.env.FLOWISE_API_KEY;

  // Проверка конфигурации
  if (!baseUrl || !chatflowId) {
    console.warn('⚠️  FlowiseAI не настроен, используется локальная логика');
    return { success: false, error: 'FlowiseAI not configured' };
  }

  try {
    const prompt = buildFlowisePrompt(scenarios);
    const url = `${baseUrl}/api/v1/prediction/${chatflowId}`;

    console.log(`🤖 Отправка запроса в FlowiseAI: ${url}`);

    const response = await axios.post(
      url,
      {
        question: prompt,
        overrideConfig: {
          returnSourceDocuments: false
        }
      },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey && { 'Authorization': `Bearer ${apiKey}` })
        },
        timeout: 180000 // 3 минуты для обработки множества сценариев
      }
    );

    console.log('✅ Получен ответ от FlowiseAI');
    console.log('📄 Тип ответа:', typeof response.data);
    
    // Логируем структуру ответа
    if (typeof response.data === 'object') {
      console.log('📄 Ключи ответа:', Object.keys(response.data));
      // Логируем первые 500 символов каждого ключа
      Object.keys(response.data).forEach(key => {
        const value = response.data[key];
        if (typeof value === 'string') {
          console.log(`📄 ${key} (первые 500 символов):`, value.substring(0, 500));
        } else {
          console.log(`📄 ${key} (тип):`, typeof value);
        }
      });
    } else {
      console.log('📄 Сырой ответ (первые 500 символов):', String(response.data).substring(0, 500));
    }

    // Парсинг ответа
    const parsed = parseFlowiseResponse(response.data, scenarios);
    
    if (parsed.success) {
      return { success: true, results: parsed.results };
    } else {
      console.warn('⚠️  Не удалось распарсить ответ FlowiseAI');
      return { success: false, error: 'AI-сервис вернул некорректный формат данных' };
    }

  } catch (error) {
    console.error('❌ Ошибка при вызове FlowiseAI:', error.message);
    
    // Детальное логирование ошибки
    if (error.response) {
      console.error('📄 Статус ответа:', error.response.status);
      console.error('📄 Данные ответа:', JSON.stringify(error.response.data).substring(0, 500));
      console.error('📄 Заголовки:', JSON.stringify(error.response.headers));
    }
    
    if (error.code === 'ECONNREFUSED') {
      return { success: false, error: 'FlowiseAI недоступен (ECONNREFUSED)' };
    }
    if (error.response?.status === 404) {
      return { success: false, error: 'Неверный CHATFLOW_ID' };
    }
    if (error.response?.status === 401 || error.response?.status === 403) {
      return { success: false, error: 'Неверный API ключ или доступ запрещён' };
    }
    if (error.response?.status === 500) {
      return { success: false, error: 'Внутренняя ошибка FlowiseAI (проверьте настройки агента)' };
    }
    
    return { success: false, error: error.message };
  }
}

/**
 * Построение промпта для FlowiseAI
 */
function buildFlowisePrompt(scenarios) {
  const prompt = `Оцени Exposure (E) для сценариев по ISO 26262.

Классификация E (по частоте встречаемости):
- E0: P_total < 0.001
- E1: 0.001 ≤ P_total < 0.1
- E2: 0.1 ≤ P_total < 0.4
- E3: 0.4 ≤ P_total < 0.7
- E4: P_total ≥ 0.7

Алгоритм:
1. P_occurrence (0-1): базовая частота
2. K_conditions (0.5-2.0): корректирующий коэффициент
3. P_total = P_occurrence × K_conditions
4. Определи E по таблице

Сценарии:
${JSON.stringify(scenarios, null, 2)}

ВЕРНИ ТОЛЬКО JSON МАССИВ:
[{"id":"SC-001","P_occurrence":0.7,"K_conditions":1.2,"P_total":0.84,"E":"E4","explanation":"..."}]

БЕЗ markdown, БЕЗ текста, ТОЛЬКО JSON массив.`;

  return prompt;
}

/**
 * Парсинг ответа от FlowiseAI
 */
function parseFlowiseResponse(data, originalScenarios) {
  try {
    // FlowiseAI может вернуть разные форматы
    let text = '';
    
    if (typeof data === 'string') {
      text = data;
    } else if (data.text) {
      text = data.text;
    } else if (data.output) {
      text = data.output;
    } else if (data.response) {
      text = data.response;
    } else if (data.answer) {
      text = data.answer;
    } else if (data.result) {
      text = data.result;
    } else {
      text = JSON.stringify(data);
    }

    console.log('📄 Извлечённый текст (первые 500 символов):', text.substring(0, 500));

    // Очистка текста от возможных артефактов
    text = text.trim();
    
    // Удаление возможных префиксов типа [r], [rows], etc.
    text = text.replace(/^\[r\]\s*=?\s*/i, '');
    text = text.replace(/^\[rows\]\s*=?\s*/i, '');
    text = text.replace(/^rows\s*=?\s*/i, '');
    
    // Попытка 1: Извлечение JSON из markdown блока
    let jsonMatch = text.match(/```(?:json)?\s*(\[[\s\S]*?\])\s*```/);
    
    // Попытка 2: Поиск JSON массива в тексте
    if (!jsonMatch) {
      jsonMatch = text.match(/\[[\s\S]*\]/);
    }
    
    // Попытка 3: Поиск JSON объекта с полем rows
    if (!jsonMatch) {
      const objMatch = text.match(/\{[\s\S]*"rows"[\s\S]*\}/);
      if (objMatch) {
        try {
          const obj = JSON.parse(objMatch[0]);
          if (obj.rows && Array.isArray(obj.rows)) {
            console.log('✅ Найден JSON объект с полем rows');
            return parseRowsArray(obj.rows, originalScenarios);
          }
        } catch (e) {
          console.warn('⚠️  Не удалось распарсить объект с rows');
        }
      }
    }
    
    if (!jsonMatch) {
      console.warn('❌ JSON массив не найден в ответе FlowiseAI');
      console.warn('📄 Полный текст ответа:', text.substring(0, 1000));
      return { success: false };
    }

    const jsonText = jsonMatch[1] || jsonMatch[0];
    console.log('✅ Найден JSON (первые 300 символов):', jsonText.substring(0, 300));

    const results = JSON.parse(jsonText);

    return parseRowsArray(results, originalScenarios);

  } catch (error) {
    console.error('❌ Ошибка парсинга ответа FlowiseAI:', error.message);
    console.error('📄 Стек ошибки:', error.stack);
    return { success: false };
  }
}

/**
 * Парсинг массива результатов
 */
function parseRowsArray(results, originalScenarios) {
  // Валидация результатов
  if (!Array.isArray(results)) {
    console.warn('❌ Ответ не является массивом');
    return { success: false };
  }

  // Проверка что все сценарии обработаны
  const validResults = results.filter(r => 
    r.id && 
    r.E && 
    typeof r.P_occurrence === 'number' &&
    typeof r.K_conditions === 'number' &&
    typeof r.P_total === 'number'
  );

  if (validResults.length === 0) {
    console.warn('❌ Нет валидных результатов');
    return { success: false };
  }

  console.log(`✅ Валидных результатов: ${validResults.length} из ${results.length}`);

  // Дополнение недостающих сценариев
  const processedIds = new Set(validResults.map(r => r.id));
  const missingScenarios = originalScenarios.filter(s => !processedIds.has(s.id));

  if (missingScenarios.length > 0) {
    console.warn(`⚠️  FlowiseAI не обработал ${missingScenarios.length} сценариев`);
  }

  return { success: true, results: validResults };
}

/**
 * Локальная резервная логика расчета E
 */
export function calculateExposureLocally(scenario) {
  console.log(`🔧 Локальный расчет для сценария ${scenario.id}`);

  // Базовая частота на основе типа сценария
  let P_occurrence = 0.5; // По умолчанию средняя
  let K_conditions = 1.0; // По умолчанию нейтральный

  const scenarioText = scenario.scenario.toLowerCase();
  const eventText = scenario.event.toLowerCase();

  // Определение P_occurrence на основе контекста
  if (scenarioText.includes('город') || scenarioText.includes('urban')) {
    P_occurrence = 0.7; // Городские сценарии частые
  } else if (scenarioText.includes('трасса') || scenarioText.includes('highway')) {
    P_occurrence = 0.5; // Средняя частота
  } else if (scenarioText.includes('парковка') || scenarioText.includes('parking')) {
    P_occurrence = 0.3; // Реже
  }

  // Корректировка на основе события
  if (eventText.includes('пешеход') || eventText.includes('pedestrian')) {
    P_occurrence *= 1.2; // Пешеходы увеличивают частоту
  }

  // Определение K_conditions на основе ODD
  if (scenario.odd) {
    if (scenario.odd.weather === 'rain' || scenario.odd.weather === 'snow') {
      K_conditions *= 1.3; // Плохая погода увеличивает риск
    }
    if (scenario.odd.visibility === 'low') {
      K_conditions *= 1.2;
    }
  }

  // Корректировка на основе условий
  if (scenario.conditions) {
    if (scenario.conditions.trafficDensity === 'high') {
      K_conditions *= 1.3;
    }
    if (scenario.conditions.timeOfDay === 'night') {
      K_conditions *= 1.2;
    }
  }

  // Ограничение значений
  P_occurrence = Math.min(Math.max(P_occurrence, 0), 1);
  K_conditions = Math.min(Math.max(K_conditions, 0.5), 2.0);

  // Расчет итоговой частоты
  const P_total = Math.min(P_occurrence * K_conditions, 1);

  // Сопоставление с категорией E
  const E = mapPtotalToE(P_total);

  // Формирование пояснения
  const explanation = `Локальный расчет: базовая частота ${P_occurrence.toFixed(2)}, ` +
    `коэффициент условий ${K_conditions.toFixed(2)}, ` +
    `итоговая частота ${P_total.toFixed(2)}. ` +
    `Категория ${E} присвоена на основе упрощенных правил.`;

  return {
    id: scenario.id,
    P_occurrence: parseFloat(P_occurrence.toFixed(3)),
    K_conditions: parseFloat(K_conditions.toFixed(3)),
    P_total: parseFloat(P_total.toFixed(3)),
    E,
    explanation,
    localFallback: true
  };
}

/**
 * Сопоставление P_total с категорией E
 */
export function mapPtotalToE(P_total) {
  if (P_total < 0.1) return 'E1';
  if (P_total < 0.4) return 'E2';
  if (P_total < 0.7) return 'E3';
  return 'E4';
}
