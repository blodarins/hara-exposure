import express from 'express';
import { validateScenarios, checkDuplicateIds, normalizeScenario } from '../utils/validation.js';
import { callFlowiseAgent, calculateExposureLocally } from '../utils/flowise.js';

const router = express.Router();

/**
 * POST /api/analyze
 * Анализ сценариев и расчет параметра E
 */
router.post('/analyze', async (req, res) => {
  try {
    console.log('📥 Получен запрос на анализ сценариев');

    const { scenarios } = req.body;

    // Валидация входных данных
    const validation = validateScenarios(scenarios);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors
      });
    }

    // Проверка уникальности ID
    const duplicateCheck = checkDuplicateIds(scenarios);
    if (!duplicateCheck.valid) {
      return res.status(400).json({
        success: false,
        errors: duplicateCheck.errors
      });
    }

    // Нормализация сценариев
    const normalizedScenarios = scenarios.map(normalizeScenario);
    console.log(`✅ Валидация пройдена: ${normalizedScenarios.length} сценариев`);

    // Попытка использовать FlowiseAI
    let results = [];
    let usedFlowise = false;
    let usedFallback = false;
    let flowiseError = null;

    const flowiseResponse = await callFlowiseAgent(normalizedScenarios);

    if (flowiseResponse.success) {
      // FlowiseAI успешно обработал сценарии
      usedFlowise = true;
      results = flowiseResponse.results;
      console.log(`✅ FlowiseAI обработал ${results.length} сценариев`);

      // Проверка на недостающие сценарии
      const processedIds = new Set(results.map(r => r.id));
      const missingScenarios = normalizedScenarios.filter(s => !processedIds.has(s.id));

      // Обработка недостающих сценариев локально
      if (missingScenarios.length > 0) {
        console.log(`⚠️  Обработка ${missingScenarios.length} недостающих сценариев локально`);
        usedFallback = true;
        const fallbackResults = missingScenarios.map(calculateExposureLocally);
        results = [...results, ...fallbackResults];
      }

    } else {
      // FlowiseAI недоступен, используем локальную логику
      console.log('⚠️  FlowiseAI недоступен, используется локальная логика');
      usedFallback = true;
      flowiseError = flowiseResponse.error;
      results = normalizedScenarios.map(calculateExposureLocally);
    }

    // Формирование итоговой таблицы HARA
    const haraTable = buildHaraTable(normalizedScenarios, results);

    // Отправка ответа
    res.json({
      success: true,
      usedFlowise,
      usedFallback,
      flowiseError,
      totalScenarios: normalizedScenarios.length,
      results,
      haraTable,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Ошибка при анализе:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/analyze/upload
 * Загрузка JSON файла со сценариями
 */
router.post('/analyze/upload', (req, res) => {
  const upload = req.app.get('upload');
  
  upload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        error: err.message
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Файл не загружен'
      });
    }

    try {
      // Парсинг JSON из файла
      const fileContent = req.file.buffer.toString('utf-8');
      const data = JSON.parse(fileContent);

      // Проверка что это массив или объект с полем scenarios
      let scenarios = Array.isArray(data) ? data : data.scenarios;

      if (!scenarios) {
        return res.status(400).json({
          success: false,
          error: 'JSON должен содержать массив сценариев или поле "scenarios"'
        });
      }

      // Передача в основной обработчик
      req.body = { scenarios };
      
      // Вызов основного обработчика анализа
      const analyzeHandler = router.stack.find(layer => 
        layer.route?.path === '/analyze' && layer.route?.methods?.post
      );

      if (analyzeHandler) {
        await analyzeHandler.route.stack[0].handle(req, res);
      }

    } catch (error) {
      console.error('❌ Ошибка при обработке файла:', error);
      res.status(400).json({
        success: false,
        error: 'Невалидный JSON файл: ' + error.message
      });
    }
  });
});

/**
 * Построение итоговой HARA таблицы
 */
function buildHaraTable(scenarios, results) {
  return scenarios.map(scenario => {
    const result = results.find(r => r.id === scenario.id) || {};

    return {
      id: scenario.id,
      malfunction: scenario.malfunction,
      scenario: scenario.scenario,
      event: scenario.event,
      harm: scenario.harm,
      S: scenario.severity || '',
      E: result.E || '',
      C: scenario.controllability || '',
      ASIL: calculateASIL(scenario.severity, result.E, scenario.controllability),
      safetyGoalId: scenario.safetyGoalId || '',
      safetyGoal: scenario.safetyGoal || '',
      P_occurrence: result.P_occurrence || 0,
      K_conditions: result.K_conditions || 0,
      P_total: result.P_total || 0,
      method: result.localFallback ? 'local' : 'flowise',
      explanation: result.explanation || ''
    };
  });
}

/**
 * Расчет ASIL на основе S, E, C
 */
function calculateASIL(S, E, C) {
  // Если хотя бы один параметр не задан, ASIL не рассчитывается
  if (!S || !E || !C) {
    return '';
  }

  // Упрощенная таблица ASIL (ISO 26262)
  const asilTable = {
    'S1': { 'E1': { 'C1': 'QM', 'C2': 'QM', 'C3': 'QM' }, 'E2': { 'C1': 'QM', 'C2': 'QM', 'C3': 'QM' }, 'E3': { 'C1': 'QM', 'C2': 'QM', 'C3': 'A' }, 'E4': { 'C1': 'QM', 'C2': 'A', 'C3': 'B' } },
    'S2': { 'E1': { 'C1': 'QM', 'C2': 'QM', 'C3': 'QM' }, 'E2': { 'C1': 'QM', 'C2': 'QM', 'C3': 'A' }, 'E3': { 'C1': 'QM', 'C2': 'A', 'C3': 'B' }, 'E4': { 'C1': 'A', 'C2': 'B', 'C3': 'C' } },
    'S3': { 'E1': { 'C1': 'QM', 'C2': 'QM', 'C3': 'A' }, 'E2': { 'C1': 'QM', 'C2': 'A', 'C3': 'B' }, 'E3': { 'C1': 'A', 'C2': 'B', 'C3': 'C' }, 'E4': { 'C1': 'B', 'C2': 'C', 'C3': 'D' } }
  };

  try {
    return asilTable[S]?.[E]?.[C] || '';
  } catch {
    return '';
  }
}

export default router;
