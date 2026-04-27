# 🚀 Быстрый деплой на Railway

## 1. Создай GitHub репозиторий

```bash
cd C:\Users\Dany\Downloads\hara-claude-project

git init
git add .
git commit -m "Initial commit"

# Создай репозиторий на https://github.com/new
# Затем:
git remote add origin https://github.com/твой-username/hara-exposure.git
git branch -M main
git push -u origin main
```

## 2. Деплой на Railway

1. Зайди на https://railway.app
2. Войди через GitHub
3. New Project → Deploy from GitHub repo
4. Выбери репозиторий `hara-exposure`
5. Railway автоматически задеплоит проект

## 3. Настрой переменные окружения

Settings → Variables:
```
PORT=3000
FLOWISE_BASE_URL=https://cloud.flowiseai.com
FLOWISE_CHATFLOW_ID=6e53814c-b39c-4cda-996c-110f404d5955
FLOWISE_API_KEY=8H-yZHfKn8UCHuGnXz2HIpAxNa6vowJzeViKVA1j7tg
```

## 4. Привяжи домен

**В Railway:**
- Settings → Domains → Custom Domain
- Введи: `твой-домен.ru`
- Скопируй CNAME: `твой-проект.up.railway.app`

**В reg.ru:**
- Управление DNS
- Добавь CNAME: `@` → `твой-проект.up.railway.app`
- Добавь CNAME: `www` → `твой-проект.up.railway.app`

## 5. Готово!

Через 5-30 минут сайт будет доступен на `https://твой-домен.ru` 🎉

---

Подробная инструкция: см. DEPLOY_RAILWAY.md
