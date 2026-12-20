# Состояние перевода справочника Crucible 0.12.0

Источник: [Crucible 0.12.0](https://github.com/foundryvtt/crucible/tree/32ef3c3656926bd547534786eb99bc5d262ca569/_source/rules).
Базовый перевод: [ru-ru, словарь правил](https://github.com/phenomen/foundry-vtt-ru/blob/526fbaaa9c58d26749e98c27045fee3e12dd0793/public/compendium/crucible/crucible.rules.json), обновлённый для Crucible 0.11.3.

## Добавлено

- Equipment → Wealth Progression (Рост благосостояния).
- Exploration → Bartering (Торг).

Две страницы отсутствовали в базовом переводе. Используются исходные имена как ключи Babele, сохраняя UUID, ссылки, HTML-разметку, формулы и табличные значения.

## Требуется сверка с новой редакцией оригинала

Следующие страницы уже переведены ru-ru, однако их блоки текста изменились между тегом release-0.11.3 и проверенным коммитом 0.12.0. Список включает различия форматирования — перед подготовкой обновления нужно отделить их от смысловых изменений.

- Character Mechanics → Resources
- Character Mechanics → Skills
- Combat → Movement
- Combat → Actions
- Conditions → Unaware
- Crafting → Fletching
- Crafting → Jewelcraft
- Crafting → Smithing
- Crafting → Repair
- Crafting → Trade Skills Overview
- Equipment → Weapons
- Equipment → Equipment Overview
- Equipment → Armor
- Equipment → Affixes
- Exploration → Environmental Hazards
- Spellcraft → Runes
- Spellcraft → Gestures
- Spellcraft → Inflections

## Замечание к источнику

В справочнике Bartering указано Расположение от −25 до +25, а строка интерфейса ACTOR.FIELDS.trade.disposition.hint описывает диапазон от −20 до +20. В переводе сохранены значения соответствующих источников. Требуется сверка с фактическими правилами реализации.
