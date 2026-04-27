# Деплой на Railway.app

## Шаг 1: Создай аккаунт на Railway

1. Перейди на https://railway.app
2. Зарегистрируйся через GitHub (рекомендуется)

## Шаг 2: Загрузи проект на GitHub

Если проект ещё не на GitHub:

```bash
cd C:\Users\Dany\Downloads\hara-claude-project

# Инициализируй Git (если ещё не сделано)
git init

# Добавь все файлы
git add .

# Создай коммит
git commit -m "Initial commit - HARA Exposure project"

# Создай репозиторий на GitHub и привяжи его
git remote add origin https://github.com/твой-username/hara-exposure.git
git branch -M main
git push -u origin main
```

## Шаг 3: Деплой на Railway

1. **Зайди на Railway:** https://railway.app
2. **Нажми "New Project"**
3. **Выбери "Deploy from GitHub repo"**
4. **Выбери свой репозиторий** `hara-exposure`
5. **Railway автоматически определит Node.js проект**

## Шаг 4: Настрой переменные окружения

В Railway Dashboard → Settings → Variables добавь:

```
PORT=3000
FLOWISE_BASE_URL=https://cloud.flowiseai.com
FLOWISE_CHATFLOW_ID=6e53814c-b39c-4cda-996c-110f404d5955
FLOWISE_API_KEY=8H-yZHfKn8UCHuGnXz2HIpAxNa6vowJzeViKVA1j7tg
ENABLE_FALLBACK=true
NODE_ENV=production
```

## Шаг 5: Получи URL Railway

После деплоя Railway даст тебе URL типа:
```
https://твой-проект.up.railway.app
```

Проверь, что сайт работает!

## Шаг 6: Привяжи свой домен с reg.ru

### В Railway:

1. Перейди в **Settings → Domains**
2. Нажми **"Custom Domain"**
3. Введи свой домен: `твой-домен.ru`
4. Railway покажет CNAME запись, например:
   ```
   CNAME: твой-проект.up.railway.app
   ```

### В reg.ru:

1. Зайди в **панель управления доменом**
2. Перейди в **"Управление DNS"**
3. Добавь записи:

   **Для корневого домена (твой-домен.ru):**
   - Тип: `CNAME` или `ALIAS`
   - Имя: `@`
   - Значение: `твой-проект.up.railway.app`

   **Для www (www.твой-домен.ru):**
   - Тип: `CNAME`
   - Имя: `www`
   - Значение: `твой-проект.up.railway.app`

4. **Сохрани изменения**

⚠️ **Важно:** DNS изменения могут занять от 5 минут до 24 часов.

## Шаг 7: Настрой SSL (HTTPS)

Railway автоматически настроит SSL сертификат для твоего домена!

## Проверка

После настройки DNS проверь:
- https://твой-домен.ru
- https://www.твой-домен.ru

Оба должны работать!

## Обновление сайта

Чтобы обновить сайт в будущем:

```bash
git add .
git commit -m "Описание изменений"
git push
```

Railway автоматически пересоберёт и задеплоит новую версию!

## Полезные команды Railway CLI (опционально)

Установи Railway CLI:
```bash
npm install -g @railway/cli
```

Команды:
```bash
railway login          # Войти в аккаунт
railway link           # Привязать проект
railway up             # Задеплоить
railway logs           # Посмотреть логи
railway variables      # Управление переменными
```

## Стоимость

Railway предоставляет:
- **$5 бесплатно каждый месяц**
- Твой проект потребляет ~$5-10/месяц при среднем трафике
- Первый месяц может быть бесплатным

## Поддержка

Если возникнут проблемы:
- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway

---

**Готово!** Твой HARA Exposure будет доступен на твоём домене! 🚀
