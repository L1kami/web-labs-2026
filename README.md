# Лабораторна робота №10. Кошик на Redux

[Відкрити сайт](https://ymatviiv-web-2026-lab-10.vercel.app) · [Усі роботи](https://github.com/L1kami/web-labs-2026)

## Локальний запуск

Виконайте npm ci, npm run build і npm run serve. Відкрийте http://127.0.0.1:4000.

## Перевірка

Виконайте npm test -- --watch=false --runInBand для запуску тестів React. Команда npm run build створює оптимізовану версію.

## Як знайти потрібний файл

```text
Smart_Sensors/
├── public/                   Шаблон Create React App та статичні файли
├── server/
│   ├── index.cjs             Запуск Express, підключення API, роздача збірки
│   ├── routes/sensors.cjs    Два маршрути GET, перевірка параметрів і фільтрація
│   └── data/sensors.json     Дані п’яти датчиків
├── src/
│   ├── index.js              Запуск React і підключення Redux Provider
│   ├── app/                  Каркас застосунку та маршрути React Router
│   ├── pages/
│   │   ├── home/             Головна, банер і добірка датчиків
│   │   ├── catalog/          Каталог, форма фільтрів і текстовий пошук
│   │   ├── item/             Сторінка датчика, характеристики й галерея
│   │   ├── cart/             Сторінка кошика й окрема позиція
│   │   └── NotFoundPage.jsx  Сторінка для невідомої адреси
│   ├── components/
│   │   ├── layout/           Шапка, меню й підвал
│   │   ├── sensors/          Спільна сітка, картка та зображення датчика
│   │   └── ui/               Кнопка, поля, індикатор запиту й повідомлення
│   ├── api/                  Налаштування Axios та запити до API
│   ├── hooks/                Завантаження, скасування та повтор запитів
│   ├── store/
│   │   ├── store.js          Створення Redux store
│   │   └── cart/             Дії, редюсер і селектори кошика
│   ├── assets/               Зображення
│   ├── styles/               Загальні кольори, типографіка й розміри
│   └── tests/                Інтеграційні тести React
├── package.json              Команди запуску та залежності
└── package-lock.json         Точні версії залежностей
```

Якщо компонент використовує одна сторінка, його файл і стилі лежать поруч із нею. Наприклад, галерея належить сторінці датчика. Сітку карток використовують і головна, і каталог, тому обидві сторінки імпортують [SensorGrid](src/components/sensors/SensorGrid.jsx) з `components/sensors`. Кожен React-компонент має окремий файл.

| Що потрібно змінити | Звідки почати |
| --- | --- |
| Адреса сторінки або новий пункт меню | [AppRoutes.jsx](src/app/AppRoutes.jsx) і [SiteHeader.jsx](src/components/layout/SiteHeader.jsx) |
| Скільки датчиків видно до натискання **View more** | [Featured.jsx](src/pages/home/Featured.jsx), значення `previewCount` |
| Назва, ціна або характеристики датчика | [sensors.json](server/data/sensors.json). Після редагування перезапустіть Express. |
| Поля пошуку і фільтри | [CatalogFilters.jsx](src/pages/catalog/CatalogFilters.jsx) та [sensorFilters.js](src/pages/catalog/sensorFilters.js) |
| Кнопка **Add to cart** | [SensorDetails.jsx](src/pages/item/SensorDetails.jsx) |
| Кнопки **+**, **−** і **×** | [CartItem.jsx](src/pages/cart/CartItem.jsx) |
| Сума й кількість у кошику | [selectors.js](src/store/cart/selectors.js) |
| Кольори всього сайту та оформлення кошика | [global.css](src/styles/global.css) і [cart.css](src/pages/cart/cart.css) |

## Як працюють сторінки

**№6–7.** [App.jsx](src/app/App.jsx) підключає React Router, шапку і підвал. [AppRoutes.jsx](src/app/AppRoutes.jsx) обирає сторінку за URL. Посилання `Link` та `NavLink` перемикають сторінки, а `SensorGrid` створює картки через `map()` з ключем `sensor.id`.

**№8.** [HomePage](src/pages/home/HomePage.jsx) показує добірку. У [CatalogPage](src/pages/catalog/CatalogPage.jsx) текстовий пошук працює одразу через `matchesText()`. Форма зберігає введені параметри в `draft` і передає їх каталогу після **Apply filters**. [ItemPage](src/pages/item/ItemPage.jsx) отримує ID з адреси через `useParams()`. На етапі `lab-8` масив датчиків зберігається локально в стані React.

**№9.** Після зміни фільтрів [useSensorList](src/hooks/useSensorList.js) передає функцію запиту в [useApiRequest](src/hooks/useApiRequest.js). У [sensorApi.js](src/api/sensorApi.js) Axios кодує заповнені фільтри в URL. [Маршрути Express](server/routes/sensors.cjs) перевіряють параметри й повертають JSON. Поки запит триває, видно `Loader`. Коли користувач змінює фільтр, `AbortController` скасовує попередній запит. **Try again** повторює запит після помилки.

**№10.** [store.js](src/store/store.js) створює спільне сховище через `configureStore`. [index.js](src/index.js) передає його в `Provider`. Кнопка товару викликає `dispatch(addItem(sensor))`. [actions.js](src/store/cart/actions.js) формує дію, а [reducer.js](src/store/cart/reducer.js) додає позицію або змінює її кількість за ID. [CartPage](src/pages/cart/CartPage.jsx) і шапка читають стан через `useSelector`. Суми обчислюються в цілих центах. Переходи між сторінками зберігають кошик, а повне перезавантаження створює новий порожній store.

Макет адаптовано до датчиків. Сторінка товару показує призначення, споживання енергії та колір корпусу. У №10 реалізовано перший крок кошика. Кнопка **Continue** вимкнена, бо форму доставки та підтвердження замовлення методичка відносить до бонусної №11.

## Перевірка функцій

| Вимога | Як перевірити |
| --- | --- |
| №6–7. Головна сторінка й каталог | Перевірте шапку, добірку з трьох карток та підвал. Перейдіть через **Browse catalog** і поверніться через **Home**. |
| №8. Home показує більше елементів на тій самій сторінці | Натисніть **View more** під добіркою. Карток стане п’ять, адреса залишиться `/`. **Show less** повертає три картки. |
| №8. Пошук за текстовими властивостями | У Catalog введіть `PUDDLES`. Відобразиться **Water Leak Detector**, бо цей текст є в його описі. Можна також шукати за назвою, брендом, призначенням або кольором корпусу. |
| №8. Кілька фільтрів одночасно | Натисніть **Reset**, введіть ціну від `30` до `50`, виберіть мінімальну оцінку `4.5` й застосуйте. Залишаться **Water Leak Detector** і **Motion & Light Sensor**. Додатковий фільтр **Aqara** залишить один результат. |
| №8. Сторінка конкретного датчика | Відкрийте **View more** для **Water Leak Detector**. Адреса `/catalog/3`, ціна `$34.99`, потужність `0.8 W`. Кнопки галереї перемикають загальний та збільшений вигляди. Перезавантажте сторінку й перевірте `/catalog/999`. |
| №9. Каталог завантажується через Axios | У Chrome відкрийте DevTools → **Network** → **Fetch/XHR** і перезавантажте каталог. Відкрийте `GET /api/sensors` та перегляньте п’ять записів на вкладці **Response**. |
| №9. Фільтри передаються в GET | У DevTools після **Apply filters** знайдіть параметри `brand`, `minPrice`, `maxPrice` та `minRating` в URL запиту. Відповідь сервера вже містить відфільтровані записи. |
| №9. Індикатор показується під час очікування | У **Network** оберіть обмеження швидкості (наприклад, **Slow 4G**), оновіть каталог або застосуйте фільтри. До відповіді видно **Loading sensors…**. |
| №10. Додавання та зміна кількості через Redux | Відкрийте **Water Leak Detector** і двічі натисніть **Add to cart**. У **Cart** має бути один рядок із кількістю 2 та сумою $69.98. Кнопка **+** змінить суму на $104.97, **−** поверне $69.98. |
| №10. Видалення з кошика | **×** прибирає весь рядок. **−** при кількості 1 прибирає останню одиницю. Порожній кошик показує $0.00 і посилання **Back to catalog**. |
| Поведінка при помилці | У режимі розробки зупиніть Express і відкрийте каталог. Після появи повідомлення запустіть `npm run api` ще раз та натисніть **Try again**. |

## REST API

| Запит | Результат |
| --- | --- |
| `GET /api/sensors` | Усі датчики в `items`, доступні `brands` і загальна кількість `total`. |
| `GET /api/sensors?brand=Aqara&minPrice=30&maxPrice=50&minRating=4.5` | Комбінація чотирьох фільтрів. Межі ціни включні. |
| `GET /api/sensors/3` | Один датчик. Невідомий ID дає HTTP 404. |

Помилкові параметри фільтрів, наприклад ціна від 50 до 30, дають HTTP 400. Валідні фільтри без збігів повертають HTTP 200 і порожній `items`.

