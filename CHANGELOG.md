# Changelog

All notable changes to the public `@streamvi.io/streamvi-ui-kit` package are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this package follows [Semantic Versioning](https://semver.org/).
History starts with the first stable public npm release, 2.0.1. Dates use UTC.

## [Unreleased]

## [3.0.0] - 2026-12-09

### Added

- Add optional PlanUsage label formatters and stable IDs for SidebarFooter rows.
- Add `SvDialog` and `SvDialogFlow` for reusable dialogs, mobile sheets, screen navigation and nested dialogs.
- Add `SvTabs`, `SvSegmentedControl` and `SvAlert` for navigation, exclusive selection and inline notifications.
- Add `SvCopyId`, `SvMark` and `SvListItem` for ID copying, compact marks and reusable list rows.
- Add `SvHeader`, `SvSidebar`, `SvSidebarItem`, `SvProjectSelect`, `SvPlanUsage`, `SvSidebarFooter` and `SvSocialLink` for application-owned navigation and account controls.
- Add AI appearances to `SvButton` and `SvIconButton`.
- Add typed light/dark palette tokens and shared typography variants.
- Add an optional MUI declaration compatibility entry point.

### Changed

- Make `@mui/icons-material` optional for consumers; it is only needed when the application imports its own Material icons.
- Use matching animated loading stripes across all `SvButton` appearances, including AI, success and text buttons, on flat surfaces without bottom glow, while retaining content and dimensions. Explicit loading indicators/positions keep MUI behavior.
- **Breaking:** StreamVi palette and typography guarantees now belong to `SvTheme` returned by `createSvTheme`, rather than ordinary MUI themes. Use the factory result for kit tokens; use standard MUI roles with arbitrary themes. `useSvTheme()` returns the general MUI theme unless explicitly typed by the application.
- **Breaking:** Align the default theme with the Figma palette and shared typography. Existing screens using `primary.contrastText`, `secondary` or `grey` may render differently; review both color schemes when updating.
- Use the shared field layout for `SvSelect`, keep field borders primary-colored on hover/focus, wrap tag input content, and align compact control and tooltip geometry with the kit.
- Use outlined Material Symbols Rounded for interface icons while preserving platform logos.

### Removed

- **Breaking:** Remove `outlined` from `SvButton` and `SvChip`, and `large` from `SvButton` and `SvIconButton`. Use supported variants and `small`/`medium` button sizes.
- **Breaking:** Remove `SvSelect` multiple selection, vertical and small `SvSlider`, and medium size and custom `icon`/`checkedIcon` props from `SvSwitch`. Use single selection, a horizontal medium slider and the small switch; retain MUI components where the removed behavior is required.

### Fixed

- Include padding and borders in footer and popup widths even when the application does not use a global box-sizing reset.
- Keep open project/plan popups aligned with their anchors when containers resize, without requiring a window resize. Preserve correct RTL alignment for plan panels with a custom width.
- Preserve complete Unicode graphemes in project initials, including composed emoji and flags.
- Render a closed project selector during server rendering without accessing the document.
- Preserve footer row identity and focus across insertion or translation when stable item IDs are provided.
- Render built-in AI and social artwork without data URLs so icons remain visible under `img-src 'self'`, including disabled AI states and social backgrounds.
- Ignore `SvDialogFlow` commands and transition callbacks retained from a previous opening, while preserving current navigation, nested dialogs, and focus restoration.
- Exclude non-selectable actions from `SvMenu` group selection and checkbox calculations while keeping their own actions available.
- Show an empty selection for missing explicit `SvProjectSelect` IDs instead of choosing another project; retain project creation when the list is empty.
- Respect the application's MUI link adapter in `SvSidebarFooter` so internal links can navigate without reloading.
- Match default AI text/icon button artwork to Figma: use the same cyan icon in default and hover states.
- Match disabled AI text/icon button artwork to Figma with neutral theme colors and no glow; disable the built-in dialog AI action when no handler is provided.
- Make the documented opt-in MUI declaration repair importable from `compat/mui-exact-optional`, with TypeScript declarations. Installation does not apply the repair automatically; the strict compiler configuration and its limitation are documented separately from ordinary installation.

## [2.0.3] - 2026-11-15

### Added

- A public changelog covering notable package changes, included in npm installations and the GitHub repository.

## [2.0.2] - 2026-11-14

No notable consumer-facing changes.

## [2.0.1] - 2026-11-14

### Added

- First stable public npm release of `@streamvi.io/streamvi-ui-kit`, with 14 React components, TypeScript declarations, light and dark themes, and an optional bundled Inter font.

### Changed

- **Breaking:** The Material UI implementation replaces the previous Base UI library. Migrate theme setup, component props, events, and customization using the [migration guide](https://github.com/StreamVi/streamvi-ui/blob/v2.0.1/README.md#upgrading-from-the-previous-version).
- **Breaking:** Replace imports and dependencies on `@streamvi/streamvi-ui-kit` with `@streamvi.io/streamvi-ui-kit`. Applications require React and React DOM 19.3+, Material UI 9.5+, and compatible Emotion 11 peers listed in the [installation guide](https://github.com/StreamVi/streamvi-ui/blob/v2.0.1/README.md#installation).

[Unreleased]: https://github.com/StreamVi/streamvi-ui/compare/v3.0.0...HEAD
[3.0.0]: https://github.com/StreamVi/streamvi-ui/compare/v2.0.3...v3.0.0
[2.0.3]: https://github.com/StreamVi/streamvi-ui/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/StreamVi/streamvi-ui/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/StreamVi/streamvi-ui/tree/v2.0.1
