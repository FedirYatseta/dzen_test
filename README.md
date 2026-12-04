# Dzen

Стартовий проєкт на React з Vite, Redux Toolkit та Bootstrap.

## Запуск

```bash
npm install
npm run dev
```

Для production-збірки виконайте `npm run build`, для перевірки стилю коду —
`npm run lint`.

## Структура

- `src/app/store.js` — конфігурація Redux store.
- `src/features/` — Redux slices та функціональні модулі.
- `src/App.jsx` і `src/App.css` — стартовий екран та BEM-стилі.
- `src/index.css` — глобальні стилі.

Bootstrap підключений глобально у `src/main.jsx`. Власні класи компонента
використовують BEM-іменування з блоком `app`.
"# dzen_test" 
