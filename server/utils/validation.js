/**
 * Валидация входных данных сценариев
 */
export function validateScenarios(data) {
  const errors = [];
  
  // Проверка типа данных
  if (!data) {
    errors.push('Данные отсутствуют');
    return { valid: false, errors };
  }

  // Проверка что это массив
  if (!Array.isArray(data)) {
    errors.push('Данные должны быть массивом сценариев');
    return { valid: false, errors };
  }

  // Проверка что массив не пустой
  if (data.length === 0) {
    errors.push('Массив сценариев пуст');
    return { valid: false, errors };
  }

  // Проверка каждого сценария
  data.forEach((scenario, index) => {
    const scenarioErrors = validateScenario(scenario, index);
    errors.push(...scenarioErrors);
  });

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Валидация одного сценария
 */
function validateScenario(scenario, index) {
  const errors = [];
  const prefix = `Сценарий ${index + 1}`;

  // Обязательные поля
  const requiredFields = ['id', 'malfunction', 'scenario', 'event', 'harm'];
  
  requiredFields.forEach(field => {
    if (!scenario[field]) {
      errors.push(`${prefix}: отсутствует обязательное поле "${field}"`);
    } else if (typeof scenario[field] !== 'string' || scenario[field].trim() === '') {
      errors.push(`${prefix}: поле "${field}" должно быть непустой строкой`);
    }
  });

  // Проверка ID на уникальность будет в основной функции
  if (scenario.id && !/^[A-Z0-9-]+$/i.test(scenario.id)) {
    errors.push(`${prefix}: ID должен содержать только буквы, цифры и дефисы`);
  }

  // Проверка ODD если присутствует
  if (scenario.odd && typeof scenario.odd !== 'object') {
    errors.push(`${prefix}: поле "odd" должно быть объектом`);
  }

  // Проверка conditions если присутствует
  if (scenario.conditions && typeof scenario.conditions !== 'object') {
    errors.push(`${prefix}: поле "conditions" должно быть объектом`);
  }

  return errors;
}

/**
 * Проверка уникальности ID
 */
export function checkDuplicateIds(scenarios) {
  const ids = scenarios.map(s => s.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  
  if (duplicates.length > 0) {
    return {
      valid: false,
      errors: [`Найдены дублирующиеся ID: ${[...new Set(duplicates)].join(', ')}`]
    };
  }
  
  return { valid: true, errors: [] };
}

/**
 * Нормализация сценария к единому формату
 */
export function normalizeScenario(scenario) {
  return {
    id: scenario.id?.trim() || '',
    malfunction: scenario.malfunction?.trim() || '',
    scenario: scenario.scenario?.trim() || '',
    event: scenario.event?.trim() || '',
    harm: scenario.harm?.trim() || '',
    odd: normalizeODD(scenario.odd),
    conditions: normalizeConditions(scenario.conditions),
    // Дополнительные поля
    severity: scenario.severity || scenario.S || '',
    controllability: scenario.controllability || scenario.C || '',
    safetyGoalId: scenario.safetyGoalId || scenario.id_sg || '',
    safetyGoal: scenario.safetyGoal || scenario.safety_goal || ''
  };
}

/**
 * Нормализация ODD (Operational Design Domain)
 */
function normalizeODD(odd) {
  if (!odd || typeof odd !== 'object') {
    return {};
  }

  return {
    roadType: odd.road_type || odd.roadType || '',
    speed: odd.speed || '',
    weather: odd.weather || '',
    visibility: odd.visibility || '',
    timeOfDay: odd.time_of_day || odd.timeOfDay || '',
    ...odd
  };
}

/**
 * Нормализация условий эксплуатации
 */
function normalizeConditions(conditions) {
  if (!conditions || typeof conditions !== 'object') {
    return {};
  }

  return {
    trafficDensity: conditions.traffic_density || conditions.trafficDensity || '',
    timeOfDay: conditions.time_of_day || conditions.timeOfDay || '',
    driverExperience: conditions.driver_experience || conditions.driverExperience || '',
    ...conditions
  };
}

/**
 * Извлечение ключевых факторов для оценки частоты
 */
export function extractFrequencyFactors(scenario) {
  const factors = [];

  // Анализ ODD
  if (scenario.odd) {
    if (scenario.odd.roadType) {
      factors.push(`Тип дороги: ${scenario.odd.roadType}`);
    }
    if (scenario.odd.speed) {
      factors.push(`Скорость: ${scenario.odd.speed}`);
    }
    if (scenario.odd.weather) {
      factors.push(`Погода: ${scenario.odd.weather}`);
    }
  }

  // Анализ условий
  if (scenario.conditions) {
    if (scenario.conditions.trafficDensity) {
      factors.push(`Плотность трафика: ${scenario.conditions.trafficDensity}`);
    }
    if (scenario.conditions.timeOfDay) {
      factors.push(`Время суток: ${scenario.conditions.timeOfDay}`);
    }
  }

  // Анализ описания сценария
  const scenarioText = scenario.scenario.toLowerCase();
  
  if (scenarioText.includes('город') || scenarioText.includes('urban')) {
    factors.push('Городская среда');
  }
  if (scenarioText.includes('трасса') || scenarioText.includes('highway')) {
    factors.push('Загородная трасса');
  }
  if (scenarioText.includes('парковка') || scenarioText.includes('parking')) {
    factors.push('Парковка');
  }
  if (scenarioText.includes('пешеход') || scenarioText.includes('pedestrian')) {
    factors.push('Наличие пешеходов');
  }

  return factors;
}
