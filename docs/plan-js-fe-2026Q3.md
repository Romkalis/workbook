# План: уроки по автотестам курса js-fe-2026Q3

Источник: страница автотестов RS App (`/course/student/auto-test?course=js-fe-2026Q3`), вкладка «Available», 17 заданий, снято 20.11.2026. Вкладку «Done» (36 заданий) не разбирали.

Правило: одно задание — один урок. Название урока — как в задачнике, через тире перевод на русский. У каждого урока есть теория по материалам модуля (README задания на GitHub и ссылки из него), задачи с решениями (формат `article.task`) и тест `quiz.json`.

## Сопоставление с учебником

| Задание | Открыто | Срок | Урок | Название в учебнике | Что сделать |
|---|---|---|---|---|---|
| [St2] Design Patterns | 27.10 | 24.11 | `design-patterns` | Design Patterns — паттерны проектирования | переименовать, добавить задачи |
| [St2] TS Advanced | 27.10 | 24.11 | `typescript-advanced` | TS Advanced — продвинутый TypeScript | переименовать (задачи есть) |
| [St2] TypeScript Basics | 27.10 | 24.11 | `typescript-basic` | TypeScript Basics — основы TypeScript | переименовать (задачи есть) |
| core-js-promises | 10.11 | 01.12 | `core-js-promises` | core-js-promises — промисы | переименовать, добавить задачи |
| [St2] RESTful API Style | 10.11 | 01.12 | `restful-api` | RESTful API Style — стиль RESTful API | переименовать (задачи есть) |
| [St2] Error handling | 10.11 | 01.12 | `error-handling` | Error handling — обработка ошибок | переименовать, добавить задачи |
| [St2] Functional Programming | 03.11 | 01.12 | `fp-basics` | Functional Programming — функциональное программирование | переименовать, добавить задачи |
| [St1] Client - Server interaction | 10.11 | 01.12 | `client-server` | Client-Server interaction — клиент-серверное взаимодействие | переименовать, добавить задачи |
| [St2] Async JS Test | 10.11 | 01.12 | `async-js` | Async JS — асинхронный JavaScript | **новый урок** |
| [St2] Event Loop & Animation | 10.11 | 01.12 | `eventloop-animation` | Event Loop & Animation — цикл событий и анимация | **новый урок** |
| core-js-functions | 10.11 | 01.12 | `core-js-functions` | core-js-functions — функции | **новый урок** (разбор задач репозитория) |
| core-js-dates | 10.11 | 01.12 | `core-js-dates` | core-js-dates — даты | **новый урок** (разбор задач репозитория) |
| [St2] Web Storage | 17.11 | 01.12 | `web-storage` | Web Storage — веб-хранилища | **новый урок** |
| [St2] Web Security | 17.11 | 01.12 | `web-security` | Web Security — веб-безопасность | **новый урок** |
| [St2] Single Page Application | 17.11 | 01.12 | `single-page-application` | Single Page Application — одностраничное приложение | **новый урок** |
| [St2] CI/CD | 17.11 | 01.12 | `ci-cd` | CI/CD — непрерывная интеграция и доставка | **новый урок** |
| [St2] Scrum. Kanban | 17.11 | 01.12 | `scrum-kanban` | Scrum. Kanban — Scrum и Kanban | **новый урок** |

Итого: 8 уроков уже есть, 9 новых.

## График

Порядок — по сроку сдачи, внутри одного срока — по дате открытия: что открыли раньше, то и проверяют раньше.

| Даты | Работа | К сроку |
|---|---|---|
| 20–21.11 | Переименовать 8 существующих уроков. Задачи для Design Patterns | 24.11 |
| 21–22.11 | Новые: Async JS, Event Loop & Animation | 01.12 |
| 23.11 | Новые: core-js-functions, core-js-dates. Задачи для core-js-promises | 01.12 |
| 24–25.11 | Новые: Web Storage, Web Security | 01.12 |
| 26–27.11 | Новые: Single Page Application, CI/CD | 01.12 |
| 28.11 | Новый: Scrum. Kanban | 01.12 |
| 29–30.11 | Задачи для Error handling, Functional Programming, Client-Server. Запас на правки | 01.12 |
| после 01.12 | Разбить крупные уроки (TypeScript Basics, тестирование) на короткие | — |

Каждый день — отдельная ветка, проверка (`typecheck`, `build`, тесты задач, ссылки) и слияние в `main`.

## Риски и допущения

- Тексты заданий брать из README модулей на GitHub (ссылки на странице автотестов). Сами вопросы автотестов закрыты, их не копируем. Учебник готовит к теме, а не к конкретным вопросам.
- Слаги новых уроков взяты из имён папок модулей в репозитории `rolling-scopes-school/tasks`.
- Если материал модуля (видео, закрытые статьи) не удастся открыть, урок пишется по доступным источникам, и это помечается в разделе «Источники».
- Скорость — 2 урока в день с задачами. Если урок окажется объёмнее, Scrum. Kanban и задачи для старых уроков сдвигаются на запасные дни.

## Статус на 20.11.2026

Выполнено всё из таблицы:

- 8 уроков переименованы.
- 9 новых уроков опубликованы с задачами:
  - Async JS — 21 задача;
  - Event Loop & Animation — 13;
  - core-js-functions, core-js-dates — полный разбор заданий;
  - Web Storage — 11;
  - Web Security — 13;
  - Single Page Application — 11;
  - CI/CD — 9;
  - Scrum. Kanban — 9.
- Задачи добавлены в старые уроки:
  - Design Patterns — 19;
  - Error handling — 13;
  - Functional Programming — 12;
  - core-js-promises — 5;
  - Client-Server — 9.

Осталось из прежних планов:

- разбить крупные уроки на короткие;
- добавить задачи в уроки, где их нет, включая core-js-arrays и BasicJS.

## Этап 2: вкладка «Done» (снято 29.11.2026)

На странице 53 задания: 14 в «Available» (все закрыты уроками выше) и 39 в «Done». Полностью готовы (теория, задачи, тест) из «Done» только Design Patterns, TS Advanced, TypeScript Basics и Testing.

### А. Добавить задачи в существующие уроки (14)

Порядок — от JS-основ к процессам. По 6–10 задач `article.task` с решением и разбором, код решений запускается перед вставкой.

| Задание | Урок | Статус |
|---|---|---|
| core-js-arrays | `core-js-arrays` | готово, 8 задач |
| core-js-conditions-n-loops | `core-js-conditions-n-loops` | готово, 7 задач |
| Basic JS | `basic-js` | готово, 8 задач |
| Basic JS Data Structures | `basic-js-ds` | готово, 6 задач |
| [St1] Test Algorithms & Data structures | `data-structures-and-algorithms` | готово, 5 задач |
| [St1] OOP Test | `oop-basics` | готово, 4 задачи |
| [St1] Classes & Prototypes | `classes-prototypes` | готово, 5 задач |
| [St1] Modules in JavaScript | `modules-in-js` | готово, 6 задач |
| [St2] How Browsers Work | `how-browsers-work` | готово, 6 задач |
| [St1] Chrome DevTools | `devtools-basics` | готово, 6 задач |
| [St1] Clean-code (сейчас 3 задачи) | `clean-code` | готово, 8 задач |
| [St1] Linters, Formatters and Husky | `linters-formatters` | готово, 6 задач |
| [St1] Test Git & GitHub #2 | `git-recap` | готово, 6 задач |
| [St2] Code-Review | `code-review` | готово, 5 задач |

Сверить с README задания: DOM Events → `dom-events`, DOM Api → `dom-basics` (задачи есть, проверить охват темы).

### Б. Новые уроки (18)

| Задание | Слаг | Статус |
|---|---|---|
| core-js-strings | `core-js-strings` | готово |
| core-js-numbers | `core-js-numbers` | готово |
| core-js-objects | `core-js-objects` | готово |
| [St1] JS Basics | `js-basics` | готово |
| [St1] JS Types | `js-types` | готово |
| [St1] JS Evolution | `js-evolution` | готово |
| [St1] JS Scope & Functions | `js-scope-functions` | готово |
| [St1] HTML Form | `html-form` | готово |
| Test HTML Basics | `html-basics` | готово |
| [St1] Test CSS Basics | `css-basics` | готово |
| [St1] CSS Positioning & Flexbox | `positioning-flex` | готово |
| [St1] CSS Grid | `css-grid` | готово |
| [St1] Media Queries & Responsive | `media-queries` | готово |
| [St1] Preprocessors. SASS | `css-sass` | готово |
| [St1] Fundamentals of the Internet | `internet-fundamentals` | готово |
| [St1] Git test | `git-github` | готово |
| CV Project (Markdown & Git, HTML/CSS) | `cv-project` | готово |
| [St1] RSS Test | `rs-school-intro` | готово |

Сроки этих заданий прошли, поэтому порядок — по пользе для учёбы: сначала задачи А, затем JS-уроки, HTML/CSS, вводные.

### Статус на 30.11.2026

Все 18 новых уроков этапа 2 опубликованы. Уроки Stage 0/1 стоят в начале первого этапа (order 0.05–0.85). Осталось: сверить охват `dom-events` и `dom-basics` с README, разбить крупные уроки, проверить новые уроки в браузере на ширине 430px (в сессии 30.11 браузер был недоступен).
