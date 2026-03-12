# Clicon eCommerce Frontend

Фронтенд маркетплейса на `React + Vite + TypeScript` с role-based доступом (`guest`, `customer`, `seller`, `admin`), интеграцией REST API и адаптивным интерфейсом.

## Технологии
- React 19 (совместимо с требованием 18+)
- Vite
- Redux Toolkit + React Redux
- React Router v6
- Axios (JWT + interceptors + обработка `401`)
- Sass + CSS Modules
- ESLint + Prettier
- Vitest + Testing Library

## Быстрый старт
1. Установите зависимости:
```bash
npm install
```
2. Создайте `.env` на основе `.env.example`:
```env
VITE_API_BASE_URL=http://localhost:8000
```
3. Запустите приложение:
```bash
npm run dev
```

## Скрипты
- `npm run dev` — запуск dev-сервера
- `npm run build` — production-сборка
- `npm run preview` — предпросмотр build
- `npm run lint` — проверка ESLint
- `npm run test` — запуск тестов (Vitest)
- `npm run test:watch` — тесты в watch-режиме
- `npm run format` — форматирование Prettier
- `npm run format:check` — проверка форматирования

## Основные маршруты
- Публичные: `/`, `/products/:id`, `/login`, `/register`
- Клиент: `/cart`, `/checkout`, `/account`, `/account/orders`
- Продавец: `/seller/products`, `/seller/orders`
- Админ: `/admin`, `/admin/users`, `/admin/categories`, `/admin/moderation`

## Структура `src`
- `components` — UI-компоненты
- `pages` — экранные компоненты
- `routes` — роутер и guard'ы
- `store` — Redux store и slices
- `services` — API-клиенты
- `utils` — утилиты
- `types` — доменные типы
- `styles` — глобальные стили/токены
- `test` — тестовая настройка
