# Вычислитель отличий (JS)

[![CI](https://github.com/Vladi11/fullstack-javascript-project-46/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Vladi11/fullstack-javascript-project-46/actions/workflows/ci.yml)
[![hexlet-check](https://github.com/Vladi11/fullstack-javascript-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Vladi11/fullstack-javascript-project-46/actions)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-javascript
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Минимальные системные требования

- **Node.js** — версия 24.x или выше. В CI используется Node.js 26.x.
- **npm** — версия, поставляемая с выбранной версией Node.js.
- **Git** — для клонирования репозитория.
- **GNU Make** — для команд `make install` и `make link` из инструкции ниже.

## Установка

1. Клонируйте репозиторий на локальный компьютер:

   ```shell
   git clone https://github.com/Vladi11/fullstack-javascript-project-46.git
   ```

2. Перейдите в директорию проекта:

   ```shell
   cd fullstack-javascript-project-46
   ```

3. Установите зависимости проекта:

   ```shell
   make install
   ```

4. Выполните глобальную линковку пакета, чтобы запускать `gendiff` из любой директории:

   ```shell
   make link
   ```

## Использование

### Сравнение плоских JSON-файлов

[![Демонстрация работы gendiff JSON](./docs/assets/gendiff-json-demo.svg)](https://asciinema.org/a/1276171)

### Сравнение плоских YAML-файлов

[![Демонстрация работы gendiff YAML](./docs/assets/gendiff-yaml-demo.svg)](https://asciinema.org/a/1276172)

### Сравнение вложенных JSON- и YAML-файлов

[![Демонстрация работы gendiff JSON и YAML (nested)](./docs/assets/gendiff-nested-demo.svg)](https://asciinema.org/a/1276178)

### Вывод различий в формате plain

[![Демонстрация работы gendiff в формате plain](./docs/assets/gendiff-format-demo.svg)](https://asciinema.org/a/1276179)

### Вывод различий в формате JSON

[![Демонстрация работы gendiff в формате JSON](./docs/assets/gendiff-format-json-demo.svg)](https://asciinema.org/a/1276181)

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
