# Crucible на русском языке

Неофициальное дополнение к модулю [Russian Translation (ru-ru)](https://foundryvtt.com/packages/ru-ru) для [Crucible](https://foundryvtt.com/packages/crucible). Сохраняет его словарь и терминологию, добавляя отсутствующие строки интерфейса.

## Установка

Целевая конфигурация версии 0.3.0 — Foundry VTT 14 (сборка 371 или новее), Crucible 0.12.0 и ru-ru 14.371.1 или новее в ветке V14.

1. Установите и включите модуль Russian Translation (ru-ru).
2. В меню настройки Foundry откройте **Add-on Modules → Install Module**.
3. Вставьте в **Manifest URL** этот адрес и нажмите **Install**.

   `https://github.com/ARgits/crucible-ru/releases/latest/download/module.json`

4. Запустите мир Crucible, включите оба модуля и выберите русский язык. Для страниц правил также установите и включите [Babele](https://foundryvtt.com/packages/babele/) (2.9.1 или новее) и включите перевод компендиумов в настройках ru-ru.
5. Перезагрузите страницу. Для обновлений используйте **Update** в списке модулей Foundry.

## Покрытие

В проверенной версии ru-ru присутствуют 2 120 из 2 309 ключей английского словаря Crucible 0.12.0 (включая 10 намеренно пустых подсказок). Этот модуль содержит только 189 остальных ключей. Пересечений с исходным русским словарём и словарём ru-ru нет.

Терминология соответствует ru-ru: Presence — Харизма, Morale — Мораль, Engagement — Связка, Proficiency — Мастерство, Affix — Свойство, Taxonomy — Таксономия, Inflection — Метамагическое преобразование. В 0.3.0 добавлены две отсутствующие страницы справочника правил через Babele: «Рост благосостояния» и «Торг». Все остальные страницы продолжают использовать перевод ru-ru. [Список изменений оригинала для дальнейшей сверки](docs/rules-status.md).

Материалы игровой системы Crucible использованы в соответствии с [Crucible Game System License версии 0.12.0](https://github.com/foundryvtt/crucible/blob/32ef3c3656926bd547534786eb99bc5d262ca569/LICENSE.md). Includes material from the Crucible game system, used under the Crucible Game System License version 0.12.0. Проект неофициальный и не связан с Foundry Gaming LLC.

## Исходные версии

- [Английский словарь Crucible](https://github.com/foundryvtt/crucible/blob/32ef3c3656926bd547534786eb99bc5d262ca569/lang/en.json)
- [Встроенный русский словарь Crucible](https://github.com/foundryvtt/crucible/blob/32ef3c3656926bd547534786eb99bc5d262ca569/lang/ru.json)
- [Словарь ru-ru](https://github.com/phenomen/foundry-vtt-ru/blob/526fbaaa9c58d26749e98c27045fee3e12dd0793/public/i18n/systems/crucible.json)

## Внесение изменений

Сверяйте новые строки с актуальными словарями обеих систем перевода. Добавляйте в lang/ru.json только ключи, отсутствующие в обоих русских словарях. Сохраняйте параметры, ссылки @Rule, @Condition, @UUID и разметку.

Перед релизом можно проверить исходные JSON-файлы командой:

```sh
node scripts/check-localization.mjs en.json system-ru.json ru-ru-crucible.json
```

Передайте три файла соответствующих версий (английский словарь системы, встроенный русский словарь системы и словарь Crucible из ru-ru). Скрипт проверит полноту, отсутствие пересечений, лишних ключей и сохранение служебных элементов.

## Выпуск версии

Повышайте version в module.json и меняйте номер тега в download на соответствующий vX.Y.Z. Поле manifest оставьте прежним. GitHub Actions соберёт и опубликует архив и манифест. Существующие выпуски не перезаписываются.
