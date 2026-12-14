# Ресурсы opsmon

Пути даны от корня репозитория. Брендбук использует файлы проекта напрямую. При передаче другому агенту сохраните структуру каталогов. Внешняя публикация чужих логотипов или фотографий требует соответствующих прав.

| Материал | Путь | Применение |
|---|---|---|
| Месяц и звезда | [src/components/BrandMark.svelte](../src/components/BrandMark.svelte) | Исходная геометрия SVG 32 × 32, цвет наследуется. Для отдельного SVG перенесите весь элемент svg c пространством имён xmlns и задайте цвет родителя |
| Знак и имя | [brand/Wordmark.svelte](Wordmark.svelte), [шапка сайта](../src/components/Header.svelte) | Веб, слайды, карточки. Сохраняйте регистр opsmon и единый масштаб |
| Знак вкладки | [public/assets/favicon.svg](../public/assets/favicon.svg) | Готовая иконка с тёмной подложкой |
| Плашка README | [docs/profile/opsmon.svg](../docs/profile/opsmon.svg) | Компактный вариант 320 × 76 на собственной подложке, с системным Arial. Для README и GitHub |
| Контактные кнопки и GIF | [docs/profile/](../docs/profile/), [README](../README.md) | website.svg, linkedin.svg, habr.svg, email.svg. Монохромная typing.gif шириной 320 идёт под кнопками. В статике используйте текст из alt |
| Аватар | [public/assets/avatar.jpg](../public/assets/avatar.jpg) | 460 × 460. Персонаж, ноутбук, луна. На сайте — grayscale, маска краёв и свечение в [motion.css](../src/styles/motion.css). Для больших проекций выбирайте векторную графику, исходника большего размера в комплекте нет |
| Небо и волны | [src/assets/sky.svg](../src/assets/sky.svg), [TalkArt.svelte](../src/components/TalkArt.svelte) | Небо за обложкой. Параметр migration=true даёт траекторию, false — волну. Это декор без числового смысла |
| Пиктограммы | [Icon.svelte](../src/components/Icon.svelte) | Например, network для маршрута, metrics для наблюдения, mail для контакта. Подписи обязательны для действий |
| Шрифт | [Inter Latin](../src/assets/fonts/inter-latin-wght-normal.woff2), [Inter Cyrillic](../src/assets/fonts/inter-cyrillic-wght-normal.woff2), [OFL 1.1](../src/assets/fonts/LICENSE) | Передавайте обе части с лицензией. Подключение через [tokens.css](../src/styles/tokens.css). Для настольного редактора нужен установленный Inter с кириллицей |
| Профиль | [RU](../public/assets/Sergey-Frolov-RU.pdf), [EN](../public/assets/Sergey-Frolov-EN.pdf), [социальное превью](../public/assets/social-preview.png) | Одностраничное A4 или изображение 1200 × 630. Обновление описано в [технической памятке](../docs/redesign.md) |
| Содержание | [словарь](../src/i18n/index.js), [контакты](../src/data/profile.js), [работы](../src/data/projects.js), [выступления](../src/data/talks.js) | Берите формулировки роли, адрес и ссылки отсюда. Проверьте доступность перед публикацией |

### Факты для примеров

[Программа DevOops 2026](https://devoops.ru/archive/2026/talks/20010666-infrastructure-nomads-making-migrations-boring/) и [профиль спикера](https://devoops.ru/archive/2026/persons/cb16fdf5ba6d4cdf92714ba20c82fc5b/) подтверждают атрибуцию доклада. В ссылках ниже указаны физические страницы PDF из архива конференции. Внутренняя нумерация на слайдах отличается.

- [С. 41–42](https://squidex.jugru.team/api/assets/srm/ede7ff08-82de-4363-965e-278bc7602d5b/nomads-progressive.pdf#page=41) — пять завершённых миграций и причины.
- [С. 91](https://squidex.jugru.team/api/assets/srm/ede7ff08-82de-4363-965e-278bc7602d5b/nomads-progressive.pdf#page=91) — паспорт стенда, зависимости и проверки. Интерактивная памятка в комплекте — редакторская адаптация примера для тестового стенда.
- [С. 106](https://squidex.jugru.team/api/assets/srm/ede7ff08-82de-4363-965e-278bc7602d5b/nomads-progressive.pdf#page=106) — вывод учебного селектора. Вручную посчитаны две строки API (api-01, api-02) и одна Worker (worker-01). Из этого нельзя вывести долю запросов или потери трафика.
- [С. 108–110](https://squidex.jugru.team/api/assets/srm/ede7ff08-82de-4363-965e-278bc7602d5b/nomads-progressive.pdf#page=108) — на стенде разработки через 3–4 часа остановились процессы. Внешний cron раньше маскировал дефект. Разработчики исправили его в тот же вечер. Это время до проявления проблемы, а не длительность простоя.

[Запись об IncidentGPT](https://www.youtube.com/watch?v=ujaSxmIdkZk) относится к другому выступлению. Для доклада о переездах используйте ссылки DevOops. В [sources.js](sources.js) собраны адреса для шаблонов.
