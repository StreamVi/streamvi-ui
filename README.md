# StreamVi UI Kit

[![npm](https://img.shields.io/npm/v/@streamvi.io/streamvi-ui-kit?style=flat)](https://www.npmjs.com/package/@streamvi.io/streamvi-ui-kit)
[![Publish](https://img.shields.io/github/actions/workflow/status/StreamVi/streamvi-ui/publish.yml?event=push&label=Publish&logo=github&style=flat)](https://github.com/StreamVi/streamvi-ui/actions/workflows/publish.yml)
[![TypeScript types included](https://img.shields.io/badge/TypeScript-types%20included-3178c6?logo=typescript&style=flat)](https://www.npmjs.com/package/@streamvi.io/streamvi-ui-kit)
[![License](https://img.shields.io/npm/l/@streamvi.io/streamvi-ui-kit?style=flat)](https://github.com/StreamVi/streamvi-ui/blob/main/LICENSE)
[![Storybook docs](https://img.shields.io/badge/Storybook-docs-ff4785?logo=storybook&style=flat)](https://ui.streamvi.io)

[Русская версия](README.ru.md)

StreamVi UI Kit is a library of React components built on Material UI for creating StreamVi interfaces and plugins with a consistent visual style, light and dark themes, and TypeScript support.

> **BREAKING CHANGE — major redesign.** This version replaces the previous Base UI implementation with Material UI. Theme setup, component props, events, and customization have changed. Existing applications need migration before upgrading; see [Upgrading from the previous version](#upgrading-from-the-previous-version).

## Typography

`createSvTheme` includes the typed MUI variants `svHeader1`, `svHeader2`, `svHeader3`, `svHeader3Medium`, `svBody1`, `svBody1Medium`, `svBody2`, and `svBody2Medium`. Kit components use these variants; override them through `typography` in `createSvTheme`. Local component `sx` retains precedence. Header sizes are 20/32, 18/24 and 15/24 px; body sizes are 13/24 and 12/16 px. Regular is 400 and Medium is 500. Standard MUI variants remain available.

```tsx
import Typography from '@mui/material/Typography';
import { createSvTheme } from '@streamvi.io/streamvi-ui-kit';

const theme = createSvTheme({ typography: { svBody1: { fontSize: '14px' } } });
// Supply theme to SvThemeProvider or MUI ThemeProvider.
<Typography variant="svHeader3Medium" component="h2">
    Settings
</Typography>;
```

`svTypography(theme, variant)` resolves kit defaults under ordinary MUI themes, and `svTypographyVariants` exposes the Figma metrics. `SvTypographyVariant` is the exported variant name type. Load the bundled font stylesheet or provide your own font. The additional theme variant `svButtonText` (13/16 px, 500) keeps compact text buttons at their existing size. Decorative select initials retain their original local 10 px font size inside a 16 px avatar.

## Installation

```sh
npm install @streamvi.io/streamvi-ui-kit
```

The application must provide compatible peer dependencies:

| Package              | Supported range |
| -------------------- | --------------- |
| `react`, `react-dom` | `^19.3.0`       |
| `@mui/material`      | `^9.5.0`        |
| `@emotion/react`     | `^11.14.0`      |
| `@emotion/styled`    | `^11.14.1`      |

npm 7+ installs required peer dependencies automatically unless this behavior is disabled. To install them explicitly:

```sh
npm install react@^19.3.0 react-dom@^19.3.0 @mui/material@^9.5.0 @emotion/react@^11.14.0 @emotion/styled@^11.14.1
```

`@mui/icons-material` is optional. For examples that import icons from it, install it separately: `npm install @mui/icons-material@^9.5.0`.

In an application that already uses MUI and Emotion, keep its direct dependencies and align their versions with these ranges so the application and UI Kit share compatible instances.

The minimum supported React and React DOM version is 19.3.0. Upgrade both packages together when migrating from React 19.2.

TypeScript declarations support `moduleResolution: Bundler` and `NodeNext`. A clean installation is checked without modifying peers: application usage uses `strict: true`, `exactOptionalPropertyTypes: true`, and `skipLibCheck: true`; dependency declarations are also checked with `skipLibCheck: false` and `exactOptionalPropertyTypes: false`.

For **`exactOptionalPropertyTypes: true` together with `skipLibCheck: false`**, MUI 9.5/9.6 has an upstream optional `easing` declaration mismatch in Collapse/Fade. Only this stricter setup needs the explicit, idempotent compatibility repair after installing dependencies (repeat after reinstalling MUI):

```sh
node --input-type=module -e "import('@streamvi.io/streamvi-ui-kit/compat/mui-exact-optional').then(m => m.patchMuiEasing()).then(console.log)"
```

The repair only adds the missing `undefined` to MUI's EasingProps declaration in both module formats. Runtime code is untouched; unknown declaration layouts fail without writes. Neither importing the entry point nor installing the package applies the repair. Package checks install the same archive and peer versions in a second application, explicitly invoke the repair, and check strict declarations separately. Their report identifies the MUI version, compiler modes, and changed files; production build and browser checks use the untouched first application.

If the package is not available on npm, install a version from GitHub that includes the built package:

```sh
npm install github:StreamVi/streamvi-ui
```

## Quick start

Wrap your interface in `SvThemeProvider`. Optionally import `fonts.css` once in the application entry point to load the bundled Inter font.

```tsx
import { SvButton, SvThemeProvider } from '@streamvi.io/streamvi-ui-kit';

import '@streamvi.io/streamvi-ui-kit/fonts.css'; // Optional: bundled Inter font

export function App() {
    return (
        <SvThemeProvider defaultMode="light">
            <SvButton>Create stream</SvButton>
        </SvThemeProvider>
    );
}
```

Component styles are provided through MUI and Emotion. A separate `style.css` import is no longer used. The library does not automatically load fonts or add MUI `CssBaseline`; the application controls page background, layout, and global styles.

The default provider includes the StreamVi theme with CSS variables and light/dark color schemes. It starts in light mode unless a previously saved user preference takes precedence.

## Components

Import components and their public types from `@streamvi.io/streamvi-ui-kit`.

| Component       | Main props                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| `SvButton`      | `children`, `appearance`, `variant`, `color`, `size`, `startIcon`, `endIcon`, `loading`, `disabled`      |
| `SvIconButton`  | `children`, `appearance`, `color`, `size`, `loading`, `disabled`, `aria-label`                           |
| `SvCheckbox`    | `checked/defaultChecked`, `indeterminate`, `selectionNumber`, `onChange`                                 |
| `SvChip`        | `label`, `selected`, `icon`, `avatar`, `onClick`, `onDelete`, `disabled`                                 |
| `SvField`       | `label`, `value/defaultValue`, `onChange`, `error`, `helperText`, `multiline`, `inputRef`                |
| `SvNumberField` | `value/defaultValue: number \| null`, `onChange(event, value)`, `min`, `max`, `step`, `readOnly`         |
| `SvRadio`       | `checked/defaultChecked`, `onChange(event, checked)`, `disabled`, `color`, `size`                        |
| `SvRadioGroup`  | `options` or `children`, `value/defaultValue`, `onChange`, `row`, `label`, `helperText`                  |
| `SvSelect`      | `options` or `children`, `value/defaultValue`, `onChange`, `renderValue`                                 |
| `SvSlider`      | `value/defaultValue: number \| number[]`, `min`, `max`, `step`, `marks`, `onChange`, `onChangeCommitted` |
| `SvSwitch`      | `checked/defaultChecked`, `onChange(event, checked)`, `disabled`, `readOnly`, `color`, `size`            |
| `SvMenu`        | `items` or `children`, `anchorEl`, `open`, `onClose`, `header`                                           |
| `SvTagInput`    | `value/defaultValue: string[]`, `onChange`, `inputValue`, `onInputChange`, `options`, `clearText`        |
| `SvTooltip`     | `title`, trigger in `children`, `placement`, `open`, `onOpen`, `onClose`, `arrow`                        |

`SvIconButton` supports only `small` (28 × 28 px) and `medium` (36 × 36 px); AI is always 36 × 36 px. `SvSwitch` has no custom icon state. `SvSlider` is horizontal and supports only `size="medium"`.

`SvButton` uses MUI variants `contained` (default) and `text`. StreamVi presets are selected through `appearance`: `default`, `secondary`, `success`, `tooltip`, `server`, `serverSecondary`, `nerf`, `nerfSecondary`, and `ai`. Use `color="error"` for destructive actions and `color="success"` for green buttons. Icon buttons use the separate `SvIconButton` component with `appearance="default"`, `"webinar"`, or `"ai"`.

For controlled components, update `value` or `checked` in the change handler; use `defaultValue` or `defaultChecked` for uncontrolled state. Keep the chosen mode consistent throughout the component's lifetime. Standard MUI event signatures are preserved where applicable.

## Usage examples

Render each example inside `SvThemeProvider`, as in the quick start. These examples introduce the basic form controls; the complete catalog is available in Storybook. Standard labels, icons, list items, and tags receive their base styling from the components.

### Buttons, chip, and tooltip

Pass button text through `children`, adjacent icons through `startIcon/endIcon`, chip content through `label`, and tooltip content through `title`. The selected chip is controlled by application state.

```tsx
import AddRounded from '@mui/icons-material/AddRounded';
import HelpOutlineRounded from '@mui/icons-material/HelpOutlineRounded';
import { SvButton, SvChip, SvIconButton, SvTooltip } from '@streamvi.io/streamvi-ui-kit';
import { useState } from 'react';

export function ActionsExample() {
    const [selected, setSelected] = useState(false);

    return (
        <>
            <SvButton startIcon={<AddRounded />}>Create stream</SvButton>
            <SvTooltip title="Configure channels before starting the stream">
                <SvIconButton aria-label="Stream help">
                    <HelpOutlineRounded />
                </SvIconButton>
            </SvTooltip>
            <SvChip label="Favorite" selected={selected} onClick={() => setSelected((current) => !current)} />
        </>
    );
}
```

### Text and number fields

Labels, helper text, and number adjustment buttons are styled by the components. `SvField.onChange` receives an event; read its `target.value`. `SvNumberField.onChange(event, value)` receives `number | null` when a value is committed on blur, Enter, arrow keys, or the adjustment buttons. Empty input produces `null`; invalid input is reverted, and numeric values are clamped to `min/max`.

```tsx
import { SvField, SvNumberField } from '@streamvi.io/streamvi-ui-kit';

export function FieldsExample() {
    return (
        <>
            <SvField label="Stream title" defaultValue="Evening stream" helperText="Viewers will see this title" />
            <SvNumberField label="Repeat count" defaultValue={2} min={0} max={10} step={1} />
        </>
    );
}
```

### Checkboxes, switches, radio groups, and slider

`SvRadioGroup.options` creates labeled radio buttons. Use MUI `FormControlLabel` for individual Checkbox/Switch labels and radio composition, as shown below. A native label such as `<label><SvCheckbox /> Notify subscribers</label>` is also supported. Give icon buttons and sliders accessible names.

```tsx
import FormControlLabel from '@mui/material/FormControlLabel';
import { SvCheckbox, SvRadio, SvRadioGroup, SvSlider, SvSwitch } from '@streamvi.io/streamvi-ui-kit';

export function SettingsExample() {
    return (
        <>
            <FormControlLabel label="Notify subscribers" control={<SvCheckbox defaultChecked />} />
            <FormControlLabel label="Record stream" control={<SvSwitch defaultChecked />} />
            <SvRadioGroup
                name="quality"
                label="Quality"
                defaultValue="hd"
                options={[
                    { value: 'hd', label: 'HD' },
                    { value: 'sd', label: 'SD' },
                ]}
            />
            <SvRadioGroup name="format" aria-label="Stream format" defaultValue="video">
                <FormControlLabel value="video" label="Video" control={<SvRadio />} />
                <FormControlLabel value="audio" label="Audio" control={<SvRadio />} />
            </SvRadioGroup>
            <SvSlider
                aria-label="Volume"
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

### Menu, select, and tags

`SvMenu.items`, `SvSelect.options`, and `SvTagInput.options` accept data. Menu descriptions, select avatars, and tags are styled automatically. Close a menu from the item handler when needed: clicking an item does not change `open` or call `onClose` automatically. The select and tags below use uncontrolled state.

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
                Actions
            </SvButton>
            <SvMenu
                open={open}
                anchorEl={anchorEl}
                onClose={closeMenu}
                slotProps={{ list: { id: menuId, 'aria-labelledby': triggerId } }}
                items={[
                    {
                        id: 'close',
                        label: 'Close menu',
                        description: 'Return to settings',
                        icon: <CloseRounded />,
                        onClick: closeMenu,
                    },
                    { id: 'delete', label: 'Delete stream', disabled: true },
                ]}
            />
            <SvSelect<number>
                defaultValue={0}
                inputProps={{ 'aria-label': 'Stream channel' }}
                options={[
                    { value: 0, label: 'Main channel', avatar: { children: 'S' } },
                    { value: 1, label: 'Backup channel' },
                    { value: 2, label: 'Unavailable channel', disabled: true },
                ]}
            />
            <SvTagInput
                label="Tags"
                defaultValue={['Stream']}
                options={['Stream', 'Video', 'News']}
                helperText="Choose a suggestion or type a tag and press Enter"
                clearText="Clear"
            />
        </>
    );
}
```

`SvSelect` accepts either `options` or `children` containing MUI `MenuItem`. For native mode, use `native` with `children` containing HTML `option`. Only single selection is supported. Use `label` and `helperText` for the built-in SvField label and description. For external MUI labels and helper text, connect them using `labelId` and `aria-describedby`. For a placeholder, use `displayEmpty` and `renderValue`.

`SvTagInput` accepts string arrays and supports suggestions and free text. Add a tag with Enter or by selecting a suggestion; remove it with its delete button, Backspace/Delete, or the clear action. Tags (`value/onChange`) and draft text (`inputValue/onInputChange`) can be controlled independently. Whitespace trimming and case-insensitive deduplication are application responsibilities.

## Themes

### Switching light, dark, and system modes

Call `useSvColorScheme()` inside the provider. `mode` can be `undefined` on the first render; account for that when rendering a switcher. `systemMode` reports the resolved system preference when system mode is active.

```tsx
import { SvButton, SvThemeProvider, useSvColorScheme } from '@streamvi.io/streamvi-ui-kit';

function ThemeControls() {
    const { mode, setMode } = useSvColorScheme();
    if (!mode) return null;

    return (
        <>
            <SvButton aria-pressed={mode === 'light'} onClick={() => setMode('light')}>
                Light
            </SvButton>
            <SvButton aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}>
                Dark
            </SvButton>
            <SvButton aria-pressed={mode === 'system'} onClick={() => setMode('system')}>
                System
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

| Provider option             | Default / purpose                                                     |
| --------------------------- | --------------------------------------------------------------------- |
| `defaultMode`               | `light`; also accepts `dark` and `system`                             |
| `modeStorageKey`            | `sv-mode`                                                             |
| `colorSchemeStorageKey`     | `sv-color-scheme`                                                     |
| `storageManager`            | MUI localStorage persistence; `null` disables persistence             |
| `injectFirst`               | `true`; use `false` to retain the application's style insertion order |
| `disableTransitionOnChange` | Disables transitions while switching modes                            |

The built-in theme uses the `sv` CSS variable prefix and `data-mui-color-scheme` selector. For example, its paper background is available as `--sv-palette-background-paper`. The CSS variable theme also sets the browser's `color-scheme`.

### Custom theme

Pass configuration directly to `createSvTheme`, then pass the result to the provider. It accepts standard MUI theme options plus StreamVi tokens in `sv`: `accent`, `accentHover`, `surface`, `surfaceHover`, `stroke`, `green`, `greenHover`, and `focus`.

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
            <SvButton>Save</SvButton>
        </SvThemeProvider>
    );
}
```

`createSvTheme()` without options creates an ordinary light theme. To switch schemes in a custom theme, configure `cssVariables` and both `colorSchemes`, as above. Set scheme-specific palette colors in `colorSchemes.light/dark.palette`; a top-level `palette` takes precedence for the primary scheme. Common `sv` token overrides apply to both schemes.

`createSvTheme()` returns `SvTheme`, which guarantees the kit's palette roles, typography, and `sv` tokens. CSS variables are available only when configured; `vars` remains optional. Importing the kit does not add these guarantees to MUI's `createTheme()` result. Existing application-owned palette augmentations remain supported.

`useSvTheme()` returns the active, general MUI `Theme`, since a provider may use any MUI theme. Use `useSvTheme<SvTheme>()` only inside a provider where your application guarantees a `createSvTheme()` theme; the generic is not a runtime check. Use standard MUI roles or `svTypography(theme, variant)` for fallback typography under an arbitrary theme.

`useSvTheme()` returns the active theme. Public types include `SvTheme`, `SvThemeOptions`, `SvTokens`, `SvColorMode`, `SvStorageManager`, and `SvThemeProviderProps`. Components also work under a standard MUI `ThemeProvider`; a plain MUI theme can omit StreamVi tokens, in which case components use the MUI palette. StreamVi component styling applies to `Sv*` components; ordinary MUI components retain their own styles.

A nested provider inherits the outer provider's mode context. Configure the initial mode and persistence at the provider that owns that context. Use `disableNestedContext` only when an independent mode is required. If two themes generate separate CSS variables, use different `cssVarPrefix` values, a shared selector, and a single mode owner.

For server rendering, configure the initial color-scheme attribute and Emotion cache in the application using the [MUI SSR guidance](https://mui.com/material-ui/guides/server-rendering/) and [color-scheme initialization](https://mui.com/material-ui/react-init-color-scheme-script/). `noSsr` is for client rendering; it does not fix hydration mismatches.

For Next.js App Router, import kit components from a module marked `'use client'`. Wrap the layout content in MUI's `AppRouterCacheProvider` and set `injectFirst={false}` on `SvThemeProvider` to preserve its Emotion cache. Configure `InitColorSchemeScript` with the provider's selector and storage keys (`data-mui-color-scheme`, `sv-mode`, `sv-color-scheme` by default). The release checks include a production Next.js 16 App Router consumer, server-rendered HTML/styles, and hydration in Chromium, Firefox, and WebKit. The kit does not expose a separate React Server Components API.

## Customization and accessibility

Use `sx` for local styles and supported `slotProps` for internal elements. `sx` accepts objects, arrays, and theme callbacks. Fields that accept `ReactNode`, such as labels and menu descriptions, can also receive JSX. Full replacements through `slots` or `render*` must preserve the required props, refs, and accessibility behavior.

```tsx
import { SvField, SvSelect, SvTagInput } from '@streamvi.io/streamvi-ui-kit';

export function CustomizedExample() {
    return (
        <>
            <SvField
                label="Title"
                sx={{ width: 320, maxWidth: '100%' }}
                slotProps={{
                    input: { readOnly: true, sx: { borderRadius: '12px' } },
                    htmlInput: { maxLength: 120 },
                }}
            />
            <SvTagInput
                label="Tags"
                defaultValue={['Stream']}
                clearText="Clear"
                slotProps={{ chip: { sx: { borderRadius: '12px' } } }}
            />
            <SvSelect
                defaultValue="main"
                inputProps={{ 'aria-label': 'Channel' }}
                options={[{ value: 'main', label: 'Main channel' }]}
                MenuProps={{ slotProps: { paper: { sx: { borderRadius: '12px' } } } }}
            />
        </>
    );
}
```

`SvField` uses `slotProps.input` for `readOnly` and adornments, `slotProps.htmlInput` for native input attributes, and `inputRef` for the native input/textarea. `SvNumberField` also supports top-level `readOnly` and `slotProps.increment/decrement` for its buttons. For tag fields, customize the field through `slotProps.textField` and tags through `slotProps.chip`.

Menu and tooltip popups are rendered through portals. Style them directly: `SvMenu.slotProps.paper/list`, `SvSelect.MenuProps.slotProps`, and the supported Tooltip slots. A selector on the trigger's container does not reach the popup. `SvTooltip.sx/className` style the tooltip itself; style the trigger through `children`.

Use accessible labels for controls, connect field descriptions, and preserve visible keyboard focus. The default StreamVi colors include combinations below WCAG AA's 4.5:1 normal-text threshold, including white text on accent/red buttons and some secondary/error text. Override theme colors or component styles to meet your application's contrast requirements.

The package provides ES modules and TypeScript declarations. Use named imports from the package root; separate component subpaths are not public API. Bundlers can remove unused components through tree shaking. Import `fonts.css` explicitly when you need the bundled font.

## Upgrading from the previous version

React and React DOM 19.3.0 or later within React 19 are required. Update the application's React packages and React type packages together before installing this release.

**This is a breaking update.** The move from Base UI to Material UI changes component APIs and the customization model. Review existing usages and CSS selectors before upgrading; the old Base UI DOM structure and types are not supported contracts of this version.

| Previous usage                                                                  | Current API / required change                                                                                                                                                                              |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Importing `@streamvi.io/streamvi-ui-kit/style.css`                              | Remove it; styles are provided by MUI/Emotion. The optional `fonts.css` import remains supported.                                                                                                          |
| Setup without a theme provider                                                  | Use `SvThemeProvider` for the StreamVi theme, or a compatible MUI `ThemeProvider`.                                                                                                                         |
| Button `styleType`, custom `variant` values, size `default`                     | Use MUI `variant="contained"`, `"text"`, `color`, StreamVi `appearance`, and size `medium`. Former `variant="primary"` becomes `variant="contained" color="primary"`; `important` becomes `color="error"`. |
| Button `leftIcon/rightIcon`, `isPending`                                        | Use `startIcon/endIcon`, `loading`.                                                                                                                                                                        |
| Icon/webinar appearances on `SvButton`                                          | Use `SvIconButton` or `SvIconButton appearance="webinar"` with an accessible name.                                                                                                                         |
| Checkbox/Switch `labelContent`                                                  | Use external `FormControlLabel` or an HTML `label`.                                                                                                                                                        |
| Select `itemList`, built-in label/helper text                                   | Use `options` or MUI `MenuItem` children; place labels/help in external form components connected by `labelId` and `aria-describedby`.                                                                     |
| `innerProps` and old internal CSS selectors                                     | Use supported `sx`, `slotProps`, MUI classes, and `MenuProps` for Select popups.                                                                                                                           |
| Text-valued `error` or `isInvalid`                                              | Use boolean `error` plus `helperText`.                                                                                                                                                                     |
| Field top-level `readOnly`, `startAdornment/endAdornment`                       | Use `slotProps.input`; native input attributes go in `slotProps.htmlInput`. `SvNumberField.readOnly` remains a top-level prop.                                                                             |
| TagInput `defaultState/onChangeValue` and built-in normalization                | Use `defaultValue/onChange(event, tags, reason, details)`; implement trimming and deduplication in the application.                                                                                        |
| Tooltip `trigger/children`                                                      | Pass the trigger through `children` and tooltip content through `title`.                                                                                                                                   |
| Menu `triggerButton`, automatic close after selection, `itemClick` close reason | Render a separate trigger; control `anchorEl/open/onClose` and close from item `onClick`. Remove handling of `itemClick`.                                                                                  |

Compare event handlers as well as prop names: `SvField` receives an event, `SvNumberField` receives `(event, numberOrNull)`, and `SvTagInput` follows MUI Autocomplete callbacks. See the examples above and [Storybook](https://ui.streamvi.io) for component usage.

## License

The library is distributed under the MIT license; see `LICENSE` in the package. The bundled Inter font remains under the SIL Open Font License 1.1, included at `dist/fonts/OFL.txt`. See `THIRD-PARTY-NOTICES.md` for attribution and third-party notices.

## Resources

- [Storybook: component examples and API](https://ui.streamvi.io)
- [StreamVi API documentation](https://dev.streamvi.io)
- [StreamVi plugin development guide](https://streamvi.io/ru/docs/dev)
- [StreamVi developer community on Telegram](https://t.me/streamvi_plugins)
- [GitHub repository](https://github.com/StreamVi/streamvi-ui)

[Changelog](CHANGELOG.md) — notable changes and migration notes for public package releases.

## Selection, dialog commands, and routing

- `SvDialogFlow` commands belong to one opening. Commands and transition callbacks retained from a previous opening cannot change the new flow.
- Group selection in `SvMenu` includes only enabled selectable descendants. Rows with `selectable: false` remain actions and are excluded from group selection and checkbox calculations.
- `SvProjectSelect` shows `chooseLabel` without an unrelated ID when an explicit `value` or `defaultValue` is missing from `projects`. With an empty list, `onCreateProject` remains available through the menu. Uncontrolled selection without an initial ID still defaults to the first available project.
- `SvSidebarFooter` links respect `components.MuiButtonBase.defaultProps.LinkComponent`, allowing application routers to navigate without reloading. Without an adapter, links retain native `href`, `target`, and `rel`; rows without `href` remain buttons.
- The built-in AI action of `SvDialog` is disabled without `onAskAi`. A supplied `headerEnd` retains its own behavior, and `destructive` omits the AI action. Both AI button appearances support neutral disabled artwork without glow; their sizes are unchanged. Default and hover use the same cyan Figma icon.

## Button loading

AI controls and `SvSocialLink` ship compiled inline SVG artwork, including disabled icons and social backgrounds. They work with `img-src 'self'` without allowing `data:` or installing an SVG loader in the application. Public props, artwork and sizes are unchanged. The application controls the policy for its own images and avatars.

All `SvButton` appearances use matching animated stripes by default, including AI, success, and the text variant. Loading removes bottom glow and uses a flat base for gradient appearances. Content and button dimensions stay stable while loading; the button is disabled and exposes `aria-busy` plus a named `progressbar`. Explicit `loadingIndicator` or `loadingPosition` (also from theme defaults) preserves MUI loading behavior. Use `--SvButton-loadingStripe` in `sx` to customize stripe color locally. Reduced motion stops the animation; `SvIconButton` keeps its existing indicator.

## Reusable navigation

Open ProjectSelect/PlanUsage panels follow container size changes, preserving the 4 px gap and paper overrides. PlanUsage accepts optional `getProgressLabel(item)` and `getDetailLabel(item)` callbacks for fully localized wording; existing templates remain the defaults.

Footer items accept an optional stable `id` to preserve DOM and focus across insertion, reordering and translation. Without an ID, `href` or `label` is used; supply IDs for duplicate rows or mutable action labels. Project initials preserve complete Unicode graphemes, including composed emoji; custom avatars take precedence.

A dialog's `width` preset controls footer layout even when `slotProps.paper.sx.width` changes its surface width. Use `slotProps.actions.sx` for a different action layout; icon buttons keep their size.

`@mui/icons-material` is optional. Only install it if your application uses it, including the icon examples in this README: `npm install @mui/icons-material@^9.5.0`. Built-in kit icons need no separate icon package.
