# React Fiber Shop

Учебный прототип интернет-магазина для домашнего задания по теме «Продвинутый React: алгоритм Fiber, перерисовки интерфейса».

## Функционал

- каталог товаров с фильтрацией, поиском и сортировкой;
- страница `/favourites` со списком избранных товаров;
- отображение названия, количества и метаинформации избранного товара;
- удаление товара из избранного;
- сохранение избранного в `localStorage`;
- корзина с изменением количества товаров;
- состояние приложения вынесено в Context API;
- страницы загружаются лениво через `React.lazy` и `Suspense`;
- компоненты и обработчики оптимизированы через `React.memo`, `useMemo`, `useCallback`.

## Структура

```text
src/
  components/       Переиспользуемые UI-компоненты
  context/          ShopContext: избранное, корзина, localStorage
  data/             Моковые данные товаров
  pages/            Лениво загружаемые страницы
  App.jsx           Роутинг и каркас приложения
  App.test.jsx      Тесты маршрутов, избранного и корзины
  styles.css        Стили интерфейса
```

## Команды

```bash
npm install
npm run dev
npm test
npm run test:coverage
npm run build
npm run preview
```

## Lighthouse

После сборки запустите preview-сервер и аудит:

```bash
npm run build
npm run preview
npx lighthouse http://localhost:4173 --only-categories=performance,accessibility --output=html --output-path=./lighthouse-report.html
```

Целевые значения по заданию:

- Performance больше 80;
- Accessibility больше 90.

Локальная проверка от 27.06.2026:

- Performance: 99;
- Accessibility: 96.

JSON-отчёт сохранён в `lighthouse-report.json`.

## Деплой

Подходит Vercel, Netlify или GitHub Pages. Для Vercel:

1. Загрузите репозиторий на GitHub.
2. Импортируйте репозиторий в Vercel.
3. Проверьте настройки:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Добавьте публичную ссылку на приложение в LMS.

## Самопроверка

- [x] Используется Context API.
- [x] Избранное сохраняется в `localStorage`.
- [x] Есть маршрут `/favourites`.
- [x] Реализованы `React.memo`, `useMemo`, `useCallback`.
- [x] Страницы подключены через `React.lazy` и `Suspense`.
- [x] Добавлены тесты на отображение, маршруты, избранное и корзину.
- [x] Проведена проверка через Lighthouse.
- [ ] Приложение опубликовано по публичной ссылке.
