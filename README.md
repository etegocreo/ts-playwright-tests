# ts-playwright-tests

[![Tests](https://github.com/etegocreo/ts-playwright-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/etegocreo/ts-playwright-tests/actions/workflows/tests.yml)

Навчальний проєкт автоматизованого тестування «під ключ»: UI-тести (перевірка сайту в браузері) та API-тести (перевірка сервера напряму) на TypeScript + Playwright, зі звітами Allure та автоматичним запуском у GitHub Actions.

## Що використано

| Інструмент | Навіщо |
|---|---|
| **TypeScript** | Мова, якою написані тести. |
| **Playwright** | Запускає браузер і «клікає» сайт замість людини; вміє і надсилати запити на сервер. |
| **Allure** | Робить із результатів наочний звіт із графіками та кроками. |
| **GitHub Actions** | Робот, який сам запускає тести після кожного завантаження коду. |

## Структура

```
ts-playwright-tests/
├── tests/
│   ├── ui/            ← UI-тести (перевірка сайту очима користувача)
│   └── api/           ← API-тести (перевірка сервера без браузера)
├── pages/             ← Page Objects: опис сторінок сайту
├── .github/workflows/
│   └── tests.yml      ← інструкція для автозапуску (CI)
├── playwright.config.ts ← головні налаштування тестів
└── package.json       ← «паспорт» проєкту і короткі команди
```

## Як встановити

Потрібні **Node.js** (версія 20 або новіша), **git** і **Java** (її вимагає програма-збирач звітів Allure).

```bash
npm ci                    # встановити всі залежності точно за списком
npx playwright install    # завантажити браузери
```

## Як запустити тести

```bash
npm test          # усі тести (UI + API)
npm run test:ui   # лише UI-тести
npm run test:api  # лише API-тести
```

Запустити один конкретний файл:

```bash
npx playwright test tests/ui/homepage.spec.ts
```

## Як подивитися звіт

```bash
npm run report        # зібрати звіт Allure і одразу відкрити його у браузері
npm run report:build  # лише зібрати звіт у папку allure-report, без відкриття
```

Вбудований звіт Playwright:

```bash
npx playwright show-report
```

## Браузери

Тести виконуються у **Chrome (Chromium)** і **Firefox**.

Safari (WebKit) вимкнено в `playwright.config.ts`: на macOS 14 Playwright більше не оновлює цей браузер, і його стара версія несумісна з поточним Playwright. На Linux (у CI) його можна увімкнути, розкоментувавши відповідний блок у налаштуваннях.

## Автозапуск (CI)

Після кожного `git push` у гілку `main` та при кожному Pull Request GitHub автоматично запускає всі тести. Результат видно на вкладці **Actions** у репозиторії: ✅ зелена галочка або ❌ червоний хрестик. Звіти зберігаються там же як артефакти, які можна завантажити.

## Безпека

Секрети (паролі, токени, ключі, файли `.env`) **ніколи** не потрапляють у код і в git — вони перелічені в `.gitignore`.
