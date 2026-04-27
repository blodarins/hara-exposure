# HARA Exposure - ISO 26262 Analysis Tool

Автоматизированный расчёт параметра Exposure (E) для HARA-анализа по стандарту ISO 26262.

## 🚀 Быстрый запуск

### Вариант 1: Двойной клик (рекомендуется)
Просто дважды кликни на **`START.bat`** - всё установится и запустится автоматически.

### Вариант 2: Командная строка
```bash
npm install
npm run build
npm run server
```

Откройте http://localhost:3000

## 📁 Файлы запуска

- **START.bat** - Полная установка и запуск
- **QUICK_START.bat** - Быстрый запуск (если уже собирали)
- **DEV_MODE.bat** - Режим разработки с hot reload
- **STOP.bat** - Остановка всех процессов

## ⚙️ Настройка FlowiseAI (опционально)

Для использования AI-агента:

1. Скопируй `.env.example` в `.env`
2. Укажи настройки FlowiseAI:
   ```env
   FLOWISE_BASE_URL=https://cloud.flowiseai.com
   FLOWISE_CHATFLOW_ID=твой-chatflow-id
   FLOWISE_API_KEY=твой-api-key
   ```
3. Импортируй `hara_exposure_agent_improved.json` в FlowiseAI
4. Перезапусти сервер

Без настройки FlowiseAI система использует локальную логику расчёта.

## 📊 Возможности

- Загрузка сценариев через JSON файл или текстовый ввод
- Автоматическая оценка параметра E (E0-E4)
- Расчёт P_occurrence, K_conditions, P_total
- Формирование HARA-таблицы
- Экспорт результатов в CSV
- Визуализация процесса обработки
- AI-агент для точной оценки (опционально)

## 🛠️ Технологии

- **Frontend:** React, Framer Motion, Tailwind CSS
- **Backend:** Node.js, Express
- **AI:** FlowiseAI + Google Gemini (опционально)

## 📝 Структура проекта

```
hara-claude-project/
├── START.bat                    ← Запуск приложения
├── src/                         ← Исходный код фронтенда
├── server/                      ← Серверная часть
├── public/assets/               ← Статические файлы (герб, логотип)
├── hara_exposure_agent_improved.json  ← FlowiseAI агент
└── README.md                    ← Документация
```

## 📖 Подробная инструкция

См. файл **ЗАПУСК.md** для детальных инструкций.

---

**Версия:** 1.0.0  
**Дата:** 2026-04-27  
**Стандарт:** ISO 26262
