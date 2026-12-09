# StreamVi UI Kit

[![npm](https://img.shields.io/npm/v/@streamvi.io/streamvi-ui-kit?style=flat)](https://www.npmjs.com/package/@streamvi.io/streamvi-ui-kit)
[![Publish](https://img.shields.io/github/actions/workflow/status/StreamVi/streamvi-ui/publish.yml?event=push&label=Publish&logo=github&style=flat)](https://github.com/StreamVi/streamvi-ui/actions/workflows/publish.yml)
[![TypeScript types included](https://img.shields.io/badge/TypeScript-types%20included-3178c6?logo=typescript&style=flat)](https://www.npmjs.com/package/@streamvi.io/streamvi-ui-kit)
[![License](https://img.shields.io/npm/l/@streamvi.io/streamvi-ui-kit?style=flat)](https://github.com/StreamVi/streamvi-ui/blob/main/LICENSE)
[![Storybook docs](https://img.shields.io/badge/Storybook-docs-ff4785?logo=storybook&style=flat)](https://ui.streamvi.io)

[English version](./README.md)

StreamVi UI Kit — библиотека React-компонентов на Material UI для создания интерфейсов StreamVi и плагинов в едином визуальном стиле, со светлой и тёмной темами и поддержкой TypeScript.

> **BREAKING CHANGE — существенная переработка.** В этой версии прежняя реализация на Base UI заменена на Material UI. Изменились подключение темы, свойства компонентов, события и способы настройки оформления. Перед обновлением существующих приложений потребуется миграция; см. [Переход с предыдущей версии](#переход-с-предыдущей-версии).

## Типографика

`createSvTheme` содержит типизированные варианты MUI `svHeader1`, `svHeader2`, `svHeader3`, `svHeader3Medium`, `svBody1`, `svBody1Medium`, `svBody2`, `svBody2Medium`. Компоненты кита используют эти варианты; настраивайте их через `typography` в `createSvTheme`. Локальный `sx` сохраняет приоритет. Заголовки: 20/32, 18/24 и 15/24 px; основной текст: 13/24 и 12/16 px. Regular — 400, Medium — 500. Стандартные варианты MUI сохраняются.

```tsx
import Typography from '@mui/material/Typography';
import { createSvTheme } from '@streamvi.io/streamvi-ui-kit';

const theme = createSvTheme({ typography: { svBody1: { fontSize: '14px' } } });
// Передайте theme в SvThemeProvider или MUI ThemeProvider.
<Typography variant="svHeader3Medium" component="h2">
    Настройки
</Typography>;
```

`svTypography(theme, variant)` поддерживает резервные настройки в обычных темах MUI, `svTypographyVariants` предоставляет метрики Figma, `SvTypographyVariant` — тип имени варианта. Подключите CSS-файл Inter либо свой шрифт. Дополнительный вариант темы `svButtonText` (13/16 px, 500) сохраняет размеры компактных text buttons. Инициалы селекта сохраняют исходный локальный размер шрифта 10 px внутри аватара 16 px.

## Установка

```sh
npm install @streamvi.io/streamvi-ui-kit
```

В приложении должны быть доступны совместимые peer-зависимости:

| Пакет                | Поддерживаемый диапазон |
| -------------------- | ----------------------- |
| `react`, `react-dom` | `^19.3.0`               |
| `@mui/material`      | `^9.5.0`                |
| `@emotion/react`     | `^11.14.0`              |
| `@emotion/styled`    | `^11.14.1`              |

npm 7+ автоматически устанавливает обязательные peer-зависимости, если это поведение не отключено. Для явной установки:

```sh
npm install react@^19.3.0 react-dom@^19.3.0 @mui/material@^9.5.0 @emotion/react@^11.14.0 @emotion/styled@^11.14.1
```

`@mui/icons-material` необязателен. Для примеров, которые импортируют иконки из него, установите его отдельно: `npm install @mui/icons-material@^9.5.0`.

Минимальная поддерживаемая версия React и React DOM — 19.3.0. При переходе с React 19.2 обновите оба пакета вместе.

Декларации TypeScript поддерживают `moduleResolution: Bundler` и `NodeNext`. Чистая установка проверяется без изменения peers: использование API — с `strict: true`, `exactOptionalPropertyTypes: true` и `skipLibCheck: true`; декларации зависимостей — также с `skipLibCheck: false` и `exactOptionalPropertyTypes: false`.

Для сочетания **`exactOptionalPropertyTypes: true` и `skipLibCheck: false`** в MUI 9.5/9.6 есть ошибка optional-типа `easing` в Collapse/Fade. Только этому строгому режиму нужно явное идемпотентное исправление после установки зависимостей (повторяйте после переустановки MUI):

```sh
node --input-type=module -e "import('@streamvi.io/streamvi-ui-kit/compat/mui-exact-optional').then(m => m.patchMuiEasing()).then(console.log)"
```

Исправление добавляет недостающий `undefined` только в декларации EasingProps обоих модульных форматов. Исполняемый код не меняется; неизвестный формат отклоняется без записи. Ни импорт точки входа, ни установка пакета не применяют исправление. Проверки устанавливают тот же архив и версии peers во второе приложение, явно запускают патч и отдельно проверяют строгие декларации. Отчёт указывает версию MUI, режимы компилятора и изменённые файлы; production build и браузерные проверки работают в первом непатченном приложении.

Если приложение уже использует MUI и Emotion, сохраните его прямые зависимости и согласуйте их версии с этими диапазонами, чтобы приложение и UI Kit использовали совместимые экземпляры библиотек.

Если пакет недоступен в npm, установите версию из GitHub, содержащую собранный пакет:

```sh
npm install github:StreamVi/streamvi-ui
```

## Быстрый старт

Оберните интерфейс в `SvThemeProvider`. При необходимости один раз импортируйте `fonts.css` в точке входа приложения для подключения поставляемого с библиотекой шрифта Inter.

```tsx
import { SvButton, SvThemeProvider } from '@streamvi.io/streamvi-ui-kit';

import '@streamvi.io/streamvi-ui-kit/fonts.css'; // Необязательно: локальный Inter

export function App() {
    return (
        <SvThemeProvider defaultMode="light">
            <SvButton>Создать трансляцию</SvButton>
        </SvThemeProvider>
    );
}
```

Стили компонентов подключаются через MUI и Emotion. Отдельный импорт `style.css` больше не используется. Библиотека не загружает шрифты автоматически и не добавляет MUI `CssBaseline`; фон страницы, расположение элементов и глобальные стили задаёт приложение.

Провайдер по умолчанию использует тему StreamVi с CSS-переменными и светлой/тёмной схемами. Начальный режим — светлый, но ранее сохранённый выбор пользователя имеет приоритет.

## Компоненты

Импортируйте компоненты и их публичные типы из `@streamvi.io/streamvi-ui-kit`.

| Компонент       | Основные свойства                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| `SvButton`      | `children`, `appearance`, `variant`, `color`, `size`, `startIcon`, `endIcon`, `loading`, `disabled`      |
| `SvIconButton`  | `children`, `appearance`, `color`, `size`, `loading`, `disabled`, `aria-label`                           |
| `SvCheckbox`    | `checked/defaultChecked`, `indeterminate`, `selectionNumber`, `onChange`                                 |
| `SvChip`        | `label`, `selected`, `icon`, `avatar`, `onClick`, `onDelete`, `disabled`                                 |
| `SvField`       | `label`, `value/defaultValue`, `onChange`, `error`, `helperText`, `multiline`, `inputRef`                |
| `SvNumberField` | `value/defaultValue: number \| null`, `onChange(event, value)`, `min`, `max`, `step`, `readOnly`         |
| `SvRadio`       | `checked/defaultChecked`, `onChange(event, checked)`, `disabled`, `color`, `size`                        |
| `SvRadioGroup`  | `options` или `children`, `value/defaultValue`, `onChange`, `row`, `label`, `helperText`                 |
| `SvSelect`      | `options` или `children`, `value/defaultValue`, `onChange`, `renderValue`                                |
| `SvSlider`      | `value/defaultValue: number \| number[]`, `min`, `max`, `step`, `marks`, `onChange`, `onChangeCommitted` |
| `SvSwitch`      | `checked/defaultChecked`, `onChange(event, checked)`, `disabled`, `readOnly`, `color`, `size`            |
| `SvMenu`        | `items` или `children`, `anchorEl`, `open`, `onClose`, `header`                                          |
| `SvTagInput`    | `value/defaultValue: string[]`, `onChange`, `inputValue`, `onInputChange`, `options`, `clearText`        |
| `SvTooltip`     | `title`, триггер в `children`, `placement`, `open`, `onOpen`, `onClose`, `arrow`                         |

`SvIconButton` поддерживает только `small` (28 × 28 px) и `medium` (36 × 36 px); AI всегда 36 × 36 px. У `SvSwitch` нет состояния с пользовательскими иконками. `SvSlider` — только горизонтальный, размера `medium`.

`SvButton` использует варианты MUI: `contained` (по умолчанию) и `text`. Фирменное оформление выбирается через `appearance`: `default`, `secondary`, `success`, `tooltip`, `server`, `serverSecondary`, `nerf`, `nerfSecondary`, `ai`. Для опасных действий используйте `color="error"`, для зелёных кнопок — `color="success"`. Кнопки с одной иконкой представлены отдельным компонентом `SvIconButton` с `appearance="default"`, `"webinar"` или `"ai"`.

Для управляемых компонентов обновляйте `value` или `checked` в обработчике изменения; для неуправляемого состояния используйте `defaultValue` или `defaultChecked`. Сохраняйте выбранный режим на протяжении жизни компонента. Для стандартных событий сохраняются соответствующие сигнатуры MUI.

## Примеры использования

Размещайте каждый пример внутри `SvThemeProvider`, как в быстром старте. Примеры знакомят с базовыми элементами форм; полный каталог доступен в Storybook. Базовое оформление стандартных подписей, иконок, пунктов списков и тегов задают сами компоненты.

### Кнопки, чип и подсказка

Текст кнопки передаётся через `children`, иконки рядом с текстом — через `startIcon/endIcon`, содержимое чипа — через `label`, подсказки — через `title`. Выбор чипа управляется состоянием приложения.

```tsx
import AddRounded from '@mui/icons-material/AddRounded';
import HelpOutlineRounded from '@mui/icons-material/HelpOutlineRounded';
import { SvButton, SvChip, SvIconButton, SvTooltip } from '@streamvi.io/streamvi-ui-kit';
import { useState } from 'react';

export function ActionsExample() {
    const [selected, setSelected] = useState(false);

    return (
        <>
            <SvButton startIcon={<AddRounded />}>Создать трансляцию</SvButton>
            <SvTooltip title="Настройте каналы перед началом трансляции">
                <SvIconButton aria-label="Подсказка о трансляции">
                    <HelpOutlineRounded />
                </SvIconButton>
            </SvTooltip>
            <SvChip label="Избранное" selected={selected} onClick={() => setSelected((current) => !current)} />
        </>
    );
}
```

### Текстовое и числовое поля

Подписи, пояснения и кнопки изменения числа оформлены внутри компонентов. `SvField.onChange` получает событие; текст доступен через `target.value`. `SvNumberField.onChange(event, value)` получает `number | null` при фиксации значения: потере фокуса, Enter, стрелках вверх/вниз или нажатии кнопок изменения. Пустой ввод даёт `null`; неправильный ввод откатывается, число ограничивается `min/max`.

```tsx
import { SvField, SvNumberField } from '@streamvi.io/streamvi-ui-kit';

export function FieldsExample() {
    return (
        <>
            <SvField label="Название трансляции" defaultValue="Вечерний эфир" helperText="Название увидят зрители" />
            <SvNumberField label="Количество повторов" defaultValue={2} min={0} max={10} step={1} />
        </>
    );
}
```

### Чекбоксы, переключатели, радиогруппы и слайдер

`SvRadioGroup.options` создаёт радиокнопки с готовыми подписями. Для подписей отдельных Checkbox/Switch и композиции радиогруппы используйте MUI `FormControlLabel`, как в примере. Допустима и обычная HTML-подпись: `<label><SvCheckbox /> Уведомлять подписчиков</label>`. Задавайте доступные имена кнопкам с одной иконкой и слайдерам.

```tsx
import FormControlLabel from '@mui/material/FormControlLabel';
import { SvCheckbox, SvRadio, SvRadioGroup, SvSlider, SvSwitch } from '@streamvi.io/streamvi-ui-kit';

export function SettingsExample() {
    return (
        <>
            <FormControlLabel label="Уведомлять подписчиков" control={<SvCheckbox defaultChecked />} />
            <FormControlLabel label="Записывать эфир" control={<SvSwitch defaultChecked />} />
            <SvRadioGroup
                name="quality"
                label="Качество"
                defaultValue="hd"
                options={[
                    { value: 'hd', label: 'HD' },
                    { value: 'sd', label: 'SD' },
                ]}
            />
            <SvRadioGroup name="format" aria-label="Формат трансляции" defaultValue="video">
                <FormControlLabel value="video" label="Видео" control={<SvRadio />} />
                <FormControlLabel value="audio" label="Аудио" control={<SvRadio />} />
            </SvRadioGroup>
            <SvSlider
                aria-label="Громкость"
                defaultValue={50}
                valueLabelDisplay="auto"
                marks={[
                    { value: 0, label: '0%' },
                    { value: 100, label: '100%' },
                ]}
            />
        </>
    );
}
```

### Меню, список выбора и теги

`SvMenu.items`, `SvSelect.options` и `SvTagInput.options` принимают данные. Описания меню, аватары вариантов и теги оформляются автоматически. При необходимости закрывайте меню из обработчика пункта: нажатие пункта само по себе не меняет `open` и не вызывает `onClose`. Список выбора и теги ниже используют неуправляемое состояние.

```tsx
import CloseRounded from '@mui/icons-material/CloseRounded';
import { SvButton, SvMenu, SvSelect, SvTagInput } from '@streamvi.io/streamvi-ui-kit';
import { useId, useState } from 'react';

export function ListsExample() {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const triggerId = useId();
    const menuId = useId();
    const open = Boolean(anchorEl);
    const closeMenu = () => setAnchorEl(null);

    return (
        <>
            <SvButton
                id={triggerId}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={open ? menuId : undefined}
                onClick={(event) => setAnchorEl(event.currentTarget)}
            >
                Действия
            </SvButton>
            <SvMenu
                open={open}
                anchorEl={anchorEl}
                onClose={closeMenu}
                slotProps={{ list: { id: menuId, 'aria-labelledby': triggerId } }}
                items={[
                    {
                        id: 'close',
                        label: 'Закрыть меню',
                        description: 'Вернуться к настройкам',
                        icon: <CloseRounded />,
                        onClick: closeMenu,
                    },
                    { id: 'delete', label: 'Удалить трансляцию', disabled: true },
                ]}
            />
            <SvSelect<number>
                defaultValue={0}
                inputProps={{ 'aria-label': 'Канал трансляции' }}
                options={[
                    { value: 0, label: 'Основной канал', avatar: { children: 'S' } },
                    { value: 1, label: 'Резервный канал' },
                    { value: 2, label: 'Недоступный канал', disabled: true },
                ]}
            />
            <SvTagInput
                label="Теги"
                defaultValue={['Эфир']}
                options={['Эфир', 'Видео', 'Новости']}
                helperText="Выберите подсказку или введите тег и нажмите Enter"
                clearText="Очистить"
            />
        </>
    );
}
```

`SvSelect` принимает либо `options`, либо `children` с MUI `MenuItem`. Для нативного режима используйте `native` и `children` с HTML `option`. Поддерживается только одиночный выбор. Для встроенных подписи и пояснения SvField используйте `label` и `helperText`. Внешние подписи и пояснения MUI связывайте через `labelId` и `aria-describedby`. Для placeholder используйте `displayEmpty` и `renderValue`.

`SvTagInput` принимает массивы строк и поддерживает подсказки и свободный ввод. Добавление тега — Enter или выбор подсказки; удаление — кнопка тега, Backspace/Delete или действие очистки. Теги (`value/onChange`) и текст ввода (`inputValue/onInputChange`) управляются независимо. Обрезку пробелов и удаление дубликатов без учёта регистра выполняет приложение.

## Темы

### Переключение светлой, тёмной и системной схем

Вызывайте `useSvColorScheme()` внутри провайдера. На первом рендере `mode` может быть `undefined`; учитывайте это при выводе переключателя. `systemMode` возвращает текущую системную схему, когда активен системный режим.

```tsx
import { SvButton, SvThemeProvider, useSvColorScheme } from '@streamvi.io/streamvi-ui-kit';

function ThemeControls() {
    const { mode, setMode } = useSvColorScheme();
    if (!mode) return null;

    return (
        <>
            <SvButton aria-pressed={mode === 'light'} onClick={() => setMode('light')}>
                Светлая
            </SvButton>
            <SvButton aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}>
                Тёмная
            </SvButton>
            <SvButton aria-pressed={mode === 'system'} onClick={() => setMode('system')}>
                Системная
            </SvButton>
        </>
    );
}

export function ThemeExample() {
    return (
        <SvThemeProvider defaultMode="system" disableTransitionOnChange>
            <ThemeControls />
        </SvThemeProvider>
    );
}
```

| Настройка провайдера        | Значение по умолчанию / назначение                                           |
| --------------------------- | ---------------------------------------------------------------------------- |
| `defaultMode`               | `light`; также принимает `dark` и `system`                                   |
| `modeStorageKey`            | `sv-mode`                                                                    |
| `colorSchemeStorageKey`     | `sv-color-scheme`                                                            |
| `storageManager`            | Хранение в localStorage через MUI; `null` отключает сохранение               |
| `injectFirst`               | `true`; передайте `false`, чтобы сохранить порядок вставки стилей приложения |
| `disableTransitionOnChange` | Отключает переходы при смене режима                                          |

Встроенная тема использует префикс CSS-переменных `sv` и селектор `data-mui-color-scheme`. Например, фон поверхности доступен как `--sv-palette-background-paper`. Тема с CSS-переменными также задаёт браузерный `color-scheme`.

### Собственная тема

Передавайте настройки непосредственно в `createSvTheme`, а результат — в провайдер. Фабрика принимает стандартные опции темы MUI и токены StreamVi в `sv`: `accent`, `accentHover`, `surface`, `surfaceHover`, `stroke`, `green`, `greenHover`, `focus`.

```tsx
import { createSvTheme, SvButton, SvThemeProvider, type SvThemeOptions } from '@streamvi.io/streamvi-ui-kit';

const options: SvThemeOptions = {
    cssVariables: {
        cssVarPrefix: 'sv',
        colorSchemeSelector: 'data-mui-color-scheme',
    },
    colorSchemes: {
        light: true,
        dark: { palette: { background: { paper: '#202020' } } },
    },
    sv: { accent: '#7653c1', accentHover: '#6845b3' },
};

const theme = createSvTheme(options);

export function CustomThemeExample() {
    return (
        <SvThemeProvider theme={theme} defaultMode="dark">
            <SvButton>Сохранить</SvButton>
        </SvThemeProvider>
    );
}
```

`createSvTheme()` без параметров создаёт обычную светлую тему. Для переключения схем в собственной теме настройте `cssVariables` и обе `colorSchemes`, как в примере. Разные цвета палитры задавайте в `colorSchemes.light/dark.palette`; верхнеуровневый `palette` имеет приоритет для основной схемы. Общие переопределения токенов `sv` действуют в обеих схемах.

`createSvTheme()` возвращает `SvTheme`, гарантирующий роли палитры, типографику и токены `sv` кита. CSS-переменные появляются только при их включении; `vars` остаётся необязательным. Импорт кита не добавляет эти гарантии результату MUI `createTheme()`. Собственные расширения палитры приложения сохраняют поддержку.

`useSvTheme()` возвращает активную общую MUI `Theme`: провайдер может использовать произвольную тему. Применяйте `useSvTheme<SvTheme>()` только внутри провайдера, где приложение гарантирует тему `createSvTheme()`; generic не проверяет её во время исполнения. Для произвольной темы используйте стандартные роли MUI либо `svTypography(theme, variant)` для fallback типографики.

`useSvTheme()` возвращает активную тему. Доступны публичные типы `SvTheme`, `SvThemeOptions`, `SvTokens`, `SvColorMode`, `SvStorageManager`, `SvThemeProviderProps`. Компоненты также работают с обычным MUI `ThemeProvider`; стандартная тема MUI может не содержать токены StreamVi, тогда компоненты используют палитру MUI. Фирменное оформление применяется к компонентам `Sv*`; обычные MUI-компоненты сохраняют собственные стили.

Вложенный провайдер наследует контекст режима внешнего провайдера. Начальный режим и сохранение выбора задавайте у владельца этого контекста. `disableNestedContext` нужен только для независимого режима. Если две темы создают отдельные CSS-переменные, используйте разные `cssVarPrefix`, общий селектор и одного владельца режима.

Для серверного рендеринга настройте начальный атрибут схемы и Emotion cache в приложении по [руководству MUI по SSR](https://mui.com/material-ui/guides/server-rendering/) и [инициализации цветовой схемы](https://mui.com/material-ui/react-init-color-scheme-script/). `noSsr` предназначен для клиентского рендеринга и не устраняет расхождения при гидратации.

Для Next.js App Router импортируйте компоненты кита из модуля с `'use client'`. Оберните содержимое layout в `AppRouterCacheProvider` MUI и задайте `injectFirst={false}` для `SvThemeProvider`, чтобы сохранить его Emotion cache. Настройте `InitColorSchemeScript` с теми же селектором и ключами хранения, что и провайдер (`data-mui-color-scheme`, `sv-mode`, `sv-color-scheme` по умолчанию). Проверки выпуска включают production-потребитель Next.js 16 App Router, серверные HTML/стили и гидратацию в Chromium, Firefox и WebKit. Отдельного React Server Components API кит не предоставляет.

## Настройка оформления и доступность

Для локальных стилей используйте `sx`, для внутренних элементов — поддерживаемые `slotProps`. `sx` принимает объекты, массивы и функции от темы. Поля с типом `ReactNode`, например подписи и описания меню, могут принимать JSX. При полной замене через `slots` или `render*` сохраняйте необходимые props, refs и доступность элемента.

```tsx
import { SvField, SvSelect, SvTagInput } from '@streamvi.io/streamvi-ui-kit';

export function CustomizedExample() {
    return (
        <>
            <SvField
                label="Название"
                sx={{ width: 320, maxWidth: '100%' }}
                slotProps={{
                    input: { readOnly: true, sx: { borderRadius: '12px' } },
                    htmlInput: { maxLength: 120 },
                }}
            />
            <SvTagInput
                label="Теги"
                defaultValue={['Эфир']}
                clearText="Очистить"
                slotProps={{ chip: { sx: { borderRadius: '12px' } } }}
            />
            <SvSelect
                defaultValue="main"
                inputProps={{ 'aria-label': 'Канал' }}
                options={[{ value: 'main', label: 'Основной канал' }]}
                MenuProps={{ slotProps: { paper: { sx: { borderRadius: '12px' } } } }}
            />
        </>
    );
}
```

`SvField` использует `slotProps.input` для `readOnly` и adornments, `slotProps.htmlInput` для атрибутов нативного поля, `inputRef` для ссылки на input/textarea. `SvNumberField` также поддерживает верхнеуровневый `readOnly` и `slotProps.increment/decrement` для кнопок. У поля тегов текстовое поле настраивается через `slotProps.textField`, теги — через `slotProps.chip`.

Всплывающие меню и подсказки рендерятся через порталы. Стилизуйте их непосредственно: `SvMenu.slotProps.paper/list`, `SvSelect.MenuProps.slotProps` и поддерживаемые слоты Tooltip. Селектор на контейнере триггера не достигает всплывающего элемента. `SvTooltip.sx/className` оформляют саму подсказку; триггер оформляется через `children`.

Задавайте доступные подписи элементов управления, связывайте пояснения полей и сохраняйте видимый клавиатурный фокус. Стандартные цвета StreamVi включают сочетания ниже порога WCAG AA 4.5:1 для обычного текста, в том числе белый текст на акцентных/красных кнопках и часть вторичного текста и текста ошибок. Переопределяйте цвета темы или стили компонентов под требования вашего приложения к контрастности.

Пакет предоставляет ES-модули и декларации TypeScript. Используйте именованные импорты из корня пакета; отдельные пути компонентов не входят в публичный API. Сборщики могут удалять неиспользуемые компоненты через tree shaking. Для поставляемого шрифта явно импортируйте `fonts.css`.

## Переход с предыдущей версии

Требуются React и React DOM 19.3.0 или новее в пределах React 19. Перед установкой выпуска согласованно обновите React-пакеты приложения и их типы.

**Обновление содержит несовместимые изменения.** Переход с Base UI на Material UI меняет API компонентов и способы настройки оформления. Перед обновлением пересмотрите существующие использования и CSS-селекторы; прежняя DOM-структура и типы Base UI не являются поддерживаемыми контрактами этой версии.

| Прежнее использование                                                                    | Актуальный API / необходимое изменение                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Импорт `@streamvi.io/streamvi-ui-kit/style.css`                                          | Удалите его; стили подключаются через MUI/Emotion. Необязательный импорт `fonts.css` сохраняется.                                                                                                                         |
| Подключение без провайдера темы                                                          | Используйте `SvThemeProvider` для темы StreamVi либо совместимый MUI `ThemeProvider`.                                                                                                                                     |
| Button `styleType`, фирменные значения `variant`, размер `default`                       | Используйте MUI `variant="contained"` или `"text"`, `color`, фирменный `appearance` и размер `medium`. Прежний `variant="primary"` заменяется на `variant="contained" color="primary"`, `important` — на `color="error"`. |
| Button `leftIcon/rightIcon`, `isPending`                                                 | Используйте `startIcon/endIcon`, `loading`.                                                                                                                                                                               |
| Оформление icon/webinar у `SvButton`                                                     | Используйте `SvIconButton` или `SvIconButton appearance="webinar"` с доступным именем.                                                                                                                                    |
| Checkbox/Switch `labelContent`                                                           | Используйте внешний `FormControlLabel` либо HTML `label`.                                                                                                                                                                 |
| Select `itemList`, встроенные подпись/пояснение                                          | Используйте `options` либо дочерние MUI `MenuItem`; подписи/пояснения разместите во внешних компонентах формы, связанных через `labelId` и `aria-describedby`.                                                            |
| `innerProps` и прежние внутренние CSS-селекторы                                          | Используйте поддерживаемые `sx`, `slotProps`, классы MUI и `MenuProps` для всплывающего списка Select.                                                                                                                    |
| Текстовый `error` или `isInvalid`                                                        | Используйте булевый `error` и `helperText`.                                                                                                                                                                               |
| Верхнеуровневые `readOnly`, `startAdornment/endAdornment` у поля                         | Используйте `slotProps.input`; атрибуты нативного поля передавайте в `slotProps.htmlInput`. У `SvNumberField` сохраняется верхнеуровневый `readOnly`.                                                                     |
| TagInput `defaultState/onChangeValue` и встроенная нормализация                          | Используйте `defaultValue/onChange(event, tags, reason, details)`; обрезку пробелов и удаление дубликатов реализуйте в приложении.                                                                                        |
| Tooltip `trigger/children`                                                               | Передавайте триггер через `children`, содержимое подсказки — через `title`.                                                                                                                                               |
| Menu `triggerButton`, автоматическое закрытие после выбора, причина закрытия `itemClick` | Создайте отдельный триггер; управляйте `anchorEl/open/onClose` и закрывайте меню из `onClick` пункта. Удалите обработку `itemClick`.                                                                                      |

Проверяйте обработчики событий вместе с названиями свойств: `SvField` получает событие, `SvNumberField` — `(event, numberOrNull)`, а `SvTagInput` использует колбэки MUI Autocomplete. Примеры выше и [Storybook](https://ui.streamvi.io) показывают актуальное использование компонентов.

## Лицензия

Библиотека распространяется под MIT; текст находится в `LICENSE` внутри пакета. Поставляемый шрифт Inter сохраняет SIL Open Font License 1.1; оригинальный текст включён в `dist/fonts/OFL.txt`. Авторство и уведомления о сторонних компонентах приведены в `THIRD-PARTY-NOTICES.md`.

## Полезные ссылки

- [Storybook: примеры и API компонентов](https://ui.streamvi.io)
- [Документация API StreamVi](https://dev.streamvi.io)
- [Руководство по созданию плагинов StreamVi](https://streamvi.io/ru/docs/dev)
- [Сообщество разработчиков StreamVi в Telegram](https://t.me/streamvi_plugins)
- [Репозиторий GitHub](https://github.com/StreamVi/streamvi-ui)

[История изменений](CHANGELOG.md) — значимые изменения и инструкции миграции публичного пакета (на английском).

## Выбор, команды диалогов и роутинг

- Команды `SvDialogFlow` принадлежат одному открытию. Команды и callbacks переходов прежнего открытия не могут изменить новый flow.
- Групповой выбор `SvMenu` включает только enabled/selectable дочерние пункты. `selectable: false` сохраняет самостоятельное действие и исключает его из выборки и расчёта чекбокса группы.
- `SvProjectSelect` показывает `chooseLabel` без чужого ID, если явно заданный `value`/`defaultValue` отсутствует в `projects`. При пустом списке `onCreateProject` доступен через меню. Автономный компонент без начального ID сохраняет первый доступный проект по умолчанию.
- Ссылки `SvSidebarFooter` учитывают `components.MuiButtonBase.defaultProps.LinkComponent`: роутер приложения может переходить без перезагрузки. Без адаптера сохраняются native `href`, `target`, `rel`; строки без `href` остаются кнопками.
- Встроенное AI-действие `SvDialog` disabled без `onAskAi`. Переданный `headerEnd` сохраняет собственное поведение, `destructive` скрывает AI. Обе AI-кнопки имеют нейтральное disabled-оформление без свечения; их размеры сохранены. Default и hover используют одну голубую иконку из Figma.

## Загрузка кнопок

AI-кнопки и `SvSocialLink` поставляют готовую SVG-разметку, включая disabled-иконки и подложки социальных значков. Они работают при `img-src 'self'` без разрешения `data:` и установки SVG-loader в приложении. Публичные props, рисунки и размеры сохранены. Политику для собственных изображений и аватаров настраивает приложение.

Все оформления `SvButton` по умолчанию используют анимированные полосы соответствующего цвета, включая AI, success и вариант text. При загрузке нижняя подсветка отключена, у градиентных оформлений остаётся однотонная основа с полосами. Содержимое и размеры сохраняются при загрузке; кнопка disabled и предоставляет `aria-busy` и именованный `progressbar`. Явные `loadingIndicator`/`loadingPosition`, в том числе из темы, сохраняют загрузку MUI. Цвет полос можно локально изменить через `--SvButton-loadingStripe` в `sx`. Reduced motion останавливает движение; индикатор `SvIconButton` сохраняется.

## Переиспользование навигации

Открытые панели ProjectSelect/PlanUsage следуют изменениям размеров контейнера, сохраняя отступ 4 px и настройки paper. Необязательные `getProgressLabel(item)` и `getDetailLabel(item)` у PlanUsage позволяют полностью локализовать формулировки; прежние шаблоны остаются по умолчанию.

У строк Footer есть необязательный стабильный `id`: он сохраняет DOM и фокус при вставке, перестановке и переводе. Без ID используется `href` или `label`; передавайте ID для повторяющихся строк и изменяемых подписей действий. Инициалы проекта сохраняют целую Unicode-графему, включая составные emoji; собственный avatar имеет приоритет.

Пресет `width` диалога управляет футером и при изменении ширины через `slotProps.paper.sx.width`. Иное расположение можно задать через `slotProps.actions.sx`; иконочные кнопки сохраняют размер.

`@mui/icons-material` необязателен. Установите его только если приложение использует этот пакет, в том числе для примеров иконок из README: `npm install @mui/icons-material@^9.5.0`. Собственные иконки кита не требуют отдельного пакета.
