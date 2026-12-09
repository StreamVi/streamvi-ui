import { AlertProps } from '@mui/material/Alert';
import { AutocompleteProps } from '@mui/material/Autocomplete';
import { AutocompleteRenderInputParams } from '@mui/material/Autocomplete';
import { AvatarProps } from '@mui/material/Avatar';
import { BoxProps } from '@mui/material/Box';
import { ButtonBaseProps } from '@mui/material/ButtonBase';
import { ButtonBaseTypeMap } from '@mui/material/ButtonBase';
import { ButtonProps } from '@mui/material/Button';
import { ButtonTypeMap } from '@mui/material/Button';
import { CheckboxProps } from '@mui/material/Checkbox';
import { ChipProps } from '@mui/material/Chip';
import { ChipTypeMap } from '@mui/material/Chip';
import { ComponentPropsWithoutRef } from 'react';
import { CSSProperties } from 'react';
import { DialogProps } from '@mui/material/Dialog';
import { ElementType } from 'react';
import { ExtendButtonBase } from '@mui/material/ButtonBase';
import { FormControlLabelProps } from '@mui/material/FormControlLabel';
import { FormControlProps } from '@mui/material/FormControl';
import { FormHelperTextProps } from '@mui/material/FormHelperText';
import { FormLabelProps } from '@mui/material/FormLabel';
import { ForwardRefExoticComponent } from 'react';
import { FunctionComponent } from 'react';
import { IconButtonProps } from '@mui/material/IconButton';
import { IconButtonTypeMap } from '@mui/material/IconButton';
import { JSX } from 'react';
import { Key } from 'react';
import { MenuItemProps } from '@mui/material/MenuItem';
import { MenuProps } from '@mui/material/Menu';
import { MouseEvent as MouseEvent_2 } from 'react';
import { MouseEventHandler } from 'react';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import { PaletteColor } from '@mui/material/styles';
import { PaletteMode } from '@mui/material/styles';
import { PaletteOptions } from '@mui/material/styles';
import { PaperProps } from '@mui/material/Paper';
import { RadioGroupProps } from '@mui/material/RadioGroup';
import { RadioProps } from '@mui/material/Radio';
import { ReactElement } from 'react';
import { ReactNode } from 'react';
import { Ref } from 'react';
import { RefAttributes } from 'react';
import { SelectProps } from '@mui/material/Select';
import { SliderProps } from '@mui/material/Slider';
import { SliderTypeMap } from '@mui/material/Slider';
import { SVGProps } from 'react';
import { SwitchProps } from '@mui/material/Switch';
import { SxProps } from '@mui/material/styles';
import { SyntheticEvent } from 'react';
import { TabProps } from '@mui/material/Tab';
import { TabsProps } from '@mui/material/Tabs';
import { TextFieldClasses } from '@mui/material/TextField';
import { TextFieldOwnerState } from '@mui/material/TextField';
import { TextFieldProps } from '@mui/material/TextField';
import { Theme } from '@mui/material/styles';
import { ThemeOptions } from '@mui/material/styles';
import { ThemeProviderProps } from '@mui/material/styles';
import { ThemeVars } from '@mui/material/styles';
import { TooltipProps } from '@mui/material/Tooltip';
import { useColorScheme as useSvColorScheme } from '@mui/material/styles';
import { useTheme as useSvTheme } from '@mui/material/styles';

declare type BaseProps = AutocompleteProps<string, true, boolean, true>;

export declare function createSvTheme(options?: ThemeOptions): SvTheme;

declare type FlowContent<Screen extends string> = ReactNode | ((controls: SvDialogFlowControls<Screen>) => ReactNode);

export declare function getSvPalette(mode: PaletteMode): PaletteOptions;

declare interface ListItemBaseProps extends Omit<BoxProps<'li'>, 'children' | 'component' | 'ref' | 'onClick' | 'title' | 'type'> {
    /** Main row label. Use non-interactive inline content. */
    label: ReactNode;
    /** Optional secondary line below the label. */
    description?: ReactNode;
    /** Leading 24 px icon. Defaults to Settings; pass null to omit it. */
    icon?: ReactNode;
    /** Visual state. Error hides the arrow/switch; independent issue actions remain available. @default 'default' */
    status?: SvListItemStatus | undefined;
    /** Disables the main action, switch and built-in retry controls. @default false */
    disabled?: boolean | undefined;
    /** Optional supporting content aligned with the main text, outside the main action. */
    details?: ReactNode;
    /** Optional issue rows below details. Each reuses SvIconButton for retry. */
    issues?: readonly SvListItemIssue[] | undefined;
    /** Shows a 0.5 px bottom separator. @default true */
    divider?: boolean | undefined;
}

declare type MarkBaseProps = Omit<SvChipProps, 'label' | 'icon' | 'avatar' | 'onDelete' | 'deleteIcon' | 'selected' | 'size' | 'variant' | 'color' | 'clickable' | 'component' | 'children'> & {
    /** Visible text or count. Zero is rendered as a valid label. */
    label: string | number;
    /** Optional action. Its presence makes the mark keyboard accessible and colors the text and icon with primary.main. */
    onClick?: SvChipProps['onClick'];
};

declare type MuiFieldProps = TextFieldProps<'outlined'>;

declare const networks: {
    readonly vk: {
        readonly label: "VK";
        readonly normal: FunctionComponent<SVGProps<SVGSVGElement>>;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
    readonly telegram: {
        readonly label: "Telegram";
        readonly normal: FunctionComponent<SVGProps<SVGSVGElement>>;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
    readonly discord: {
        readonly label: "Discord";
        readonly normal: null;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
    readonly youtube: {
        readonly label: "YouTube";
        readonly normal: FunctionComponent<SVGProps<SVGSVGElement>>;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
    readonly facebook: {
        readonly label: "Facebook";
        readonly normal: FunctionComponent<SVGProps<SVGSVGElement>>;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
    readonly x: {
        readonly label: "X";
        readonly normal: FunctionComponent<SVGProps<SVGSVGElement>>;
        readonly hover: FunctionComponent<SVGProps<SVGSVGElement>>;
    };
};

declare type OmitEach<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

declare type OptionRadioProps = Omit<SvRadioProps, 'value' | 'name' | 'checked' | 'defaultChecked'>;

declare type OwnedProps = 'open' | 'onClose' | 'onBack' | 'headerStart' | 'showCloseButton' | 'hideBackdrop' | 'keepMounted' | 'children' | 'actions' | 'footerStart' | 'footerNote';

declare interface SidebarItemOwnProps {
    /** Native destination; LinkComponent can adapt it to a router. */
    href?: string | undefined;
    /** Optional leading 24 px icon. Omit for a text-only main section. */
    icon?: ReactNode;
    /** Marks the current destination with a filled surface and accent icon. */
    selected?: boolean | undefined;
}

declare type SingleSelectProps<Props> = Props extends unknown ? Omit<Props, 'multiple'> & {
    multiple?: never;
} : never;

declare type StepSlotProps = SvIconButtonProps | ((state: SvNumberFieldOwnerState) => SvIconButtonProps);

/** An inline message; visibility and placement are controlled by the application. */
export declare const SvAlert: ForwardRefExoticComponent<Omit<SvAlertProps, "ref"> & RefAttributes<HTMLDivElement>>;

export declare interface SvAlertProps extends Omit<AlertProps, 'variant' | 'severity' | 'color'> {
    /** Figma message state. @default 'info' */
    severity?: SvAlertSeverity;
}

export declare type SvAlertSeverity = 'warning' | 'error' | 'info';

export declare const SvButton: ExtendButtonBase<ButtonTypeMap<SvButtonOwnProps>>;

export declare type SvButtonAppearance = 'ai' | 'default' | 'secondary' | 'success' | 'tooltip' | 'server' | 'serverSecondary' | 'nerf' | 'nerfSecondary';

declare interface SvButtonOwnProps {
    /** Supported button heights: 28 and 36 px. */
    size?: 'small' | 'medium' | undefined;
    /** Filled or text-only button. */
    variant?: 'contained' | 'text' | undefined;
    /** StreamVi appearance. Success defaults to the success palette; a resolved color overrides it. Supports contained/text variants and small/medium sizes. AI uses the Figma surface, a fixed small height and an overridable default sparkle icon. Automatic loading uses matching stripes; explicit loadingIndicator/loadingPosition retains MUI behavior. */
    appearance?: SvButtonAppearance | undefined;
}

export declare type SvButtonProps<C extends ElementType = 'button'> = ButtonProps<C, SvButtonOwnProps>;

export declare const SvCheckbox: ForwardRefExoticComponent<Omit<SvCheckboxProps, "ref"> & RefAttributes<HTMLSpanElement>>;

export declare interface SvCheckboxProps extends CheckboxProps {
    /** Replaces the default check mark when the checkbox is selected. */
    selectionNumber?: number | string | undefined;
}

export declare const SvChip: OverridableComponent<ChipTypeMap<SvChipOwnProps>>;

declare interface SvChipOwnProps {
    /** Chips use the filled appearance only. */
    variant?: 'filled' | undefined;
    /** Controlled selection; adds a check unless icon or avatar is supplied. */
    selected?: boolean | undefined;
}

export declare type SvChipProps<C extends ElementType = 'div'> = ChipProps<C, SvChipOwnProps>;

export declare type SvColorMode = NonNullable<ThemeProviderProps<Theme>['defaultMode']>;

/** Цветовые роли Figma; одинаковые оттенки не вычисляются повторно через lighten/darken. */
export declare const svColors: {
    readonly dark: {
        readonly background: "#141414";
        readonly surface: "#222222";
        readonly backgroundHover: "#1F1F1F";
        readonly textPrimary: "#FFFFFF";
        readonly textSecondary: "#828282";
        readonly iconPrimary: "#828282";
        readonly iconSecondary: "#525252";
        readonly stroke: "#333333";
        readonly alphaBack: "rgba(247, 247, 247, 0.06)";
        readonly alphaBackHover: "rgba(247, 247, 247, 0.1)";
        readonly alphaBackblur: "rgba(34, 34, 34, 0.48)";
        readonly alphaBackblurHover: "rgba(43, 43, 43, 0.64)";
        readonly alphaAccentHover: "rgba(162, 136, 227, 0.1)";
        readonly accent: "#A288E3";
        readonly accentHover: "#B5A0E9";
        readonly accentGradientEnd: "#6235D4";
        readonly red: "#D64933";
        readonly redHover: "#DE6D5C";
        readonly orange: "#FF9F2D";
        readonly orangeHover: "#FFB257";
        readonly green: "#13B240";
        readonly greenHover: "#1FBF4C";
        readonly alphaGreen: "rgba(19, 178, 64, 0.6)";
        readonly alphaRed: "rgba(214, 73, 51, 0.17)";
        readonly alphaOrange: "rgba(255, 159, 45, 0.06)";
        readonly white: "#FFFFFF";
        readonly black: "#000000";
    };
    readonly light: {
        readonly background: "#F7F7F7";
        readonly surface: "#FFFFFF";
        readonly backgroundHover: "#ECECEC";
        readonly textPrimary: "#1C1C1C";
        readonly textSecondary: "#8E8E8E";
        readonly iconPrimary: "#8E8E8E";
        readonly iconSecondary: "#C2C2C2";
        readonly stroke: "#CCCCCC";
        readonly alphaBack: "rgba(20, 20, 20, 0.06)";
        readonly alphaBackHover: "rgba(20, 20, 20, 0.1)";
        readonly alphaBackblur: "rgba(247, 247, 247, 0.48)";
        readonly alphaBackblurHover: "rgba(219, 219, 219, 0.64)";
        readonly alphaAccentHover: "rgba(161, 135, 227, 0.3)";
        readonly accent: "#A288E3";
        readonly accentHover: "#B5A0E9";
        readonly accentGradientEnd: "#6235D4";
        readonly red: "#D64933";
        readonly redHover: "#DE6D5C";
        readonly orange: "#FF9F2D";
        readonly orangeHover: "#FFB257";
        readonly green: "#13B240";
        readonly greenHover: "#1FBF4C";
        readonly alphaGreen: "rgba(19, 178, 64, 0.6)";
        readonly alphaRed: "rgba(214, 73, 51, 0.17)";
        readonly alphaOrange: "rgba(255, 159, 45, 0.06)";
        readonly white: "#FFFFFF";
        readonly black: "#000000";
    };
};

export declare type SvColorTokens = {
    [Key in keyof (typeof svColors)['dark']]: string;
};

/** Compact 16 px ID-copy control composed with SvButton. */
export declare const SvCopyId: ForwardRefExoticComponent<Omit<SvCopyIdProps, "ref"> & RefAttributes<HTMLButtonElement>>;

export declare interface SvCopyIdProps extends Omit<SvButtonProps, 'value' | 'children' | 'startIcon' | 'endIcon' | 'onCopy' | 'size' | 'variant' | 'appearance' | 'color' | 'component' | 'href' | 'loading' | 'loadingIndicator' | 'loadingPosition'> {
    /** Full identifier to display and copy. An empty value disables the control. */
    value: string;
    /** Optional clipboard implementation. Resolving means success; rejecting reports a failure. Defaults to navigator.clipboard.writeText. */
    onCopy?: ((value: string) => void | Promise<void>) | undefined;
    /** Called only after copying succeeds. */
    onCopied?: ((value: string) => void) | undefined;
    /** Reports clipboard failures, including an unavailable Clipboard API. */
    onCopyError?: ((error: unknown) => void) | undefined;
    /** Accessible action prefix, followed by the full value. @default 'Copy ID' */
    copyLabel?: string | undefined;
    /** Screen reader confirmation after success. @default 'ID copied' */
    copiedLabel?: string | undefined;
    /** Screen reader feedback after a failure. @default 'Unable to copy ID' */
    copyErrorLabel?: string | undefined;
}

/** A controlled dialog composed with StreamVi controls and MUI modal behavior. */
export declare const SvDialog: ForwardRefExoticComponent<(Omit<Omit<DialogProps, "maxWidth" | "fullWidth" | "title" | "slotProps" | "onClose"> & {
    /** Visible and accessible dialog title. */
    title: ReactNode;
    /** Desktop width in pixels, constrained to the available viewport. @default 360 */
    width?: 360 | 900;
    /** Below theme.breakpoints.sm, fills the viewport below a 40 px top gap. Slides up by default or left with onBack; exits in reverse. Respects reduced motion. Tablet/desktop keep the ordinary layout. fullScreen takes precedence. @default false */
    mobileSheet?: boolean;
    /** One custom left control, replacing the built-in back/close control. */
    headerStart?: ReactNode;
    /** One custom right control, replacing the AI button. Hidden for destructive dialogs. */
    headerEnd?: ReactNode;
    /** Omits the AI action for destructive confirmations. @default false */
    destructive?: boolean;
    /** Navigates back instead of showing close and selects horizontal mobile sheet motion. The application updates open; this callback does not request dismissal. */
    onBack?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the back control. @default 'Back' */
    backButtonLabel?: string;
    /** Opens the application's AI assistant. Without a handler, the built-in AI button is disabled. The dialog does not close automatically. */
    onAskAi?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the AI control. @default 'Ask AI' */
    aiButtonLabel?: string;
    /** Ignores Escape dismissal requests. @default false */
    disableEscapeKeyDown?: boolean;
    /** Shows the built-in SvIconButton for closing. @default true */
    showCloseButton?: boolean;
    /** Accessible name of the built-in close control. @default 'Close dialog' */
    closeButtonLabel?: string;
    /** Footer controls. Direct SvButton children stretch at 360 px; SvIconButton never stretches. */
    actions?: ReactNode;
    /** Footer content pinned before the actions, such as a count or icon control. */
    footerStart?: ReactNode;
    /** Supporting content above the footer row, rendered on a neutral surface. */
    footerNote?: ReactNode;
    /** Requests dismissal; the parent controls open. */
    onClose?: (event: object, reason: SvDialogCloseReason) => void;
    /** Override copying for a custom clipboard implementation. Defaults to navigator.clipboard.writeText. */
    onCopyId?: (id: string) => void | Promise<void>;
    /** Reports clipboard failures; a live message is also displayed. */
    onCopyError?: (error: unknown) => void;
    /** Accessible copy action prefix. @default 'Copy ID' */
    copyIdLabel?: string;
    /** Live confirmation after copying. @default 'ID copied' */
    copiedLabel?: string;
    /** Live feedback when copying fails. @default 'Unable to copy ID' */
    copyErrorLabel?: string;
    /** MUI slots plus the dialog's layout regions. sx is merged with library defaults. */
    slotProps?: DialogProps["slotProps"] & {
        header?: BoxProps;
        content?: BoxProps;
        footer?: BoxProps;
        actions?: BoxProps;
    };
} & {
    /** Optional secondary title; cannot be combined with copyId. */ subtitle?: ReactNode;
    copyId?: never;
}, "ref"> | Omit<Omit<DialogProps, "maxWidth" | "fullWidth" | "title" | "slotProps" | "onClose"> & {
    /** Visible and accessible dialog title. */
    title: ReactNode;
    /** Desktop width in pixels, constrained to the available viewport. @default 360 */
    width?: 360 | 900;
    /** Below theme.breakpoints.sm, fills the viewport below a 40 px top gap. Slides up by default or left with onBack; exits in reverse. Respects reduced motion. Tablet/desktop keep the ordinary layout. fullScreen takes precedence. @default false */
    mobileSheet?: boolean;
    /** One custom left control, replacing the built-in back/close control. */
    headerStart?: ReactNode;
    /** One custom right control, replacing the AI button. Hidden for destructive dialogs. */
    headerEnd?: ReactNode;
    /** Omits the AI action for destructive confirmations. @default false */
    destructive?: boolean;
    /** Navigates back instead of showing close and selects horizontal mobile sheet motion. The application updates open; this callback does not request dismissal. */
    onBack?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the back control. @default 'Back' */
    backButtonLabel?: string;
    /** Opens the application's AI assistant. Without a handler, the built-in AI button is disabled. The dialog does not close automatically. */
    onAskAi?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the AI control. @default 'Ask AI' */
    aiButtonLabel?: string;
    /** Ignores Escape dismissal requests. @default false */
    disableEscapeKeyDown?: boolean;
    /** Shows the built-in SvIconButton for closing. @default true */
    showCloseButton?: boolean;
    /** Accessible name of the built-in close control. @default 'Close dialog' */
    closeButtonLabel?: string;
    /** Footer controls. Direct SvButton children stretch at 360 px; SvIconButton never stretches. */
    actions?: ReactNode;
    /** Footer content pinned before the actions, such as a count or icon control. */
    footerStart?: ReactNode;
    /** Supporting content above the footer row, rendered on a neutral surface. */
    footerNote?: ReactNode;
    /** Requests dismissal; the parent controls open. */
    onClose?: (event: object, reason: SvDialogCloseReason) => void;
    /** Override copying for a custom clipboard implementation. Defaults to navigator.clipboard.writeText. */
    onCopyId?: (id: string) => void | Promise<void>;
    /** Reports clipboard failures; a live message is also displayed. */
    onCopyError?: (error: unknown) => void;
    /** Accessible copy action prefix. @default 'Copy ID' */
    copyIdLabel?: string;
    /** Live confirmation after copying. @default 'ID copied' */
    copiedLabel?: string;
    /** Live feedback when copying fails. @default 'Unable to copy ID' */
    copyErrorLabel?: string;
    /** MUI slots plus the dialog's layout regions. sx is merged with library defaults. */
    slotProps?: DialogProps["slotProps"] & {
        header?: BoxProps;
        content?: BoxProps;
        footer?: BoxProps;
        actions?: BoxProps;
    };
} & {
    subtitle?: never;
    /** Copyable identifier shown instead of a subtitle. */ copyId: string;
}, "ref">) & RefAttributes<HTMLDivElement>>;

export declare type SvDialogCloseReason = 'escapeKeyDown' | 'backdropClick' | 'closeButtonClick';

/** A dialog navigation stack: one backdrop per independent dialog, never per navigation screen. */
export declare function SvDialogFlow<Screen extends string>(inProps: SvDialogFlowProps<Screen>): JSX.Element[];

export declare type SvDialogFlowCloseReason = SvDialogCloseReason | 'programmatic';

/** Commands belong to the opening and screen that rendered them. Stale or inactive commands cannot change the stack. */
export declare interface SvDialogFlowControls<Screen extends string = string> {
    /** Current screen identifier. */
    screenId: Screen;
    /** Whether Back can return within this dialog. */
    canGoBack: boolean;
    /** Opens a screen with a back arrow, retaining the current backdrop and form state. */
    navigate: (screen: Screen) => void;
    /** Opens an independent dialog with a close control and an additional backdrop. */
    openDialog: (screen: Screen) => void;
    /** Returns one screen within the current dialog. Does nothing at its root. */
    back: () => void;
    /** Closes the current independent dialog, including all its navigation screens. */
    close: () => void;
}

export declare interface SvDialogFlowProps<Screen extends string = string> {
    /** Controls the entire flow. Each new opening starts at initialScreen. */
    open: boolean;
    /** Screen to show when the flow opens. */
    initialScreen: Screen;
    /** Reusable screen definitions. Each screen reuses the SvDialog API. */
    screens: Record<Screen, SvDialogFlowScreen<Screen>>;
    /** Requests closure of the root flow. Update open in response. */
    onClose: (reason: SvDialogFlowCloseReason) => void;
    /** Shared dialog defaults; individual screen properties take precedence. */
    dialogProps?: Partial<Omit<SvDialogProps, OwnedProps | 'title' | 'subtitle' | 'copyId'>>;
    /** Allows backdrop clicks to close the current dialog with all its screens. @default true */
    closeOnBackdropClick?: boolean;
}

/** Existing SvDialog appearance and content, with navigation managed by SvDialogFlow. */
export declare type SvDialogFlowScreen<Screen extends string = string> = OmitEach<SvDialogProps, OwnedProps> & {
    /** Screen content. A render function receives navigation commands. */
    children?: FlowContent<Screen>;
    /** Footer actions using existing SvButton/SvIconButton components. */
    actions?: FlowContent<Screen>;
    /** Content before footer actions. */
    footerStart?: FlowContent<Screen>;
    /** Supporting content above the footer row. */
    footerNote?: FlowContent<Screen>;
};

export declare type SvDialogProps = Omit<DialogProps, 'title' | 'maxWidth' | 'fullWidth' | 'onClose' | 'slotProps'> & {
    /** Visible and accessible dialog title. */
    title: ReactNode;
    /** Desktop width in pixels, constrained to the available viewport. @default 360 */
    width?: 360 | 900;
    /** Below theme.breakpoints.sm, fills the viewport below a 40 px top gap. Slides up by default or left with onBack; exits in reverse. Respects reduced motion. Tablet/desktop keep the ordinary layout. fullScreen takes precedence. @default false */
    mobileSheet?: boolean;
    /** One custom left control, replacing the built-in back/close control. */
    headerStart?: ReactNode;
    /** One custom right control, replacing the AI button. Hidden for destructive dialogs. */
    headerEnd?: ReactNode;
    /** Omits the AI action for destructive confirmations. @default false */
    destructive?: boolean;
    /** Navigates back instead of showing close and selects horizontal mobile sheet motion. The application updates open; this callback does not request dismissal. */
    onBack?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the back control. @default 'Back' */
    backButtonLabel?: string;
    /** Opens the application's AI assistant. Without a handler, the built-in AI button is disabled. The dialog does not close automatically. */
    onAskAi?: MouseEventHandler<HTMLButtonElement> | undefined;
    /** Accessible name of the AI control. @default 'Ask AI' */
    aiButtonLabel?: string;
    /** Ignores Escape dismissal requests. @default false */
    disableEscapeKeyDown?: boolean;
    /** Shows the built-in SvIconButton for closing. @default true */
    showCloseButton?: boolean;
    /** Accessible name of the built-in close control. @default 'Close dialog' */
    closeButtonLabel?: string;
    /** Footer controls. Direct SvButton children stretch at 360 px; SvIconButton never stretches. */
    actions?: ReactNode;
    /** Footer content pinned before the actions, such as a count or icon control. */
    footerStart?: ReactNode;
    /** Supporting content above the footer row, rendered on a neutral surface. */
    footerNote?: ReactNode;
    /** Requests dismissal; the parent controls open. */
    onClose?: (event: object, reason: SvDialogCloseReason) => void;
    /** Override copying for a custom clipboard implementation. Defaults to navigator.clipboard.writeText. */
    onCopyId?: (id: string) => void | Promise<void>;
    /** Reports clipboard failures; a live message is also displayed. */
    onCopyError?: (error: unknown) => void;
    /** Accessible copy action prefix. @default 'Copy ID' */
    copyIdLabel?: string;
    /** Live confirmation after copying. @default 'ID copied' */
    copiedLabel?: string;
    /** Live feedback when copying fails. @default 'Unable to copy ID' */
    copyErrorLabel?: string;
    /** MUI slots plus the dialog's layout regions. sx is merged with library defaults. */
    slotProps?: DialogProps['slotProps'] & {
        header?: BoxProps;
        content?: BoxProps;
        footer?: BoxProps;
        actions?: BoxProps;
    };
} & ({
    /** Optional secondary title; cannot be combined with copyId. */ subtitle?: ReactNode;
    copyId?: never;
} | {
    subtitle?: never;
    /** Copyable identifier shown instead of a subtitle. */ copyId: string;
});

export declare const SvField: ForwardRefExoticComponent<Omit<SvFieldProps, "ref"> & RefAttributes<HTMLDivElement>>;

export declare type SvFieldClasses = TextFieldClasses;

export declare interface SvFieldOwnerState extends TextFieldOwnerState {
    disabled: boolean;
    error: boolean;
    required: boolean;
    fullWidth: boolean;
    multiline: boolean;
    variant: 'outlined';
}

export declare interface SvFieldProps extends Omit<MuiFieldProps, 'variant' | 'select' | 'children' | 'slots' | 'slotProps'> {
    variant?: 'outlined';
    slots?: Omit<NonNullable<MuiFieldProps['slots']>, 'select'>;
    slotProps?: Omit<NonNullable<MuiFieldProps['slotProps']>, 'select'>;
    labelAdornment?: ReactNode | ((ownerState: SvFieldOwnerState) => ReactNode);
    headerAction?: ReactNode | ((ownerState: SvFieldOwnerState) => ReactNode);
}

/** A navigation bar or page heading composed with application-owned controls. */
export declare const SvHeader: ForwardRefExoticComponent<SvHeaderProps & RefAttributes<HTMLElement>>;

export declare interface SvHeaderProps extends Omit<BoxProps<'header'>, 'children' | 'component' | 'ref' | 'title'> {
    /** Navigation is a 56 px top bar; page is a section heading with room for a subtitle. @default 'navigation' */
    variant?: 'navigation' | 'page' | undefined;
    /** Heading text. Omit it in a logo-only navigation bar. */
    title?: ReactNode;
    /** Semantic element for the title. Defaults to h1 for page headers and div for navigation. */
    titleComponent?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | undefined;
    /** Second line below the page title. Used only in the page variant. */
    subtitle?: ReactNode;
    /** Optional product logo or home link, before the title. */
    brand?: ReactNode;
    /** Control at the start, typically a menu, back or close SvIconButton. */
    leading?: ReactNode;
    /** Controls at the end, rendered in their supplied order. */
    actions?: ReactNode;
    /** Horizontal padding: compact is 16 px, regular is 24 px, auto switches at the theme sm breakpoint. @default 'auto' */
    inset?: 'auto' | 'compact' | 'regular' | undefined;
}

export declare const SvIconButton: ExtendButtonBase<IconButtonTypeMap<SvIconButtonOwnProps>>;

export declare type SvIconButtonAppearance = 'default' | 'webinar' | 'ai';

declare interface SvIconButtonOwnProps {
    /** Diameter: small is 28 px; medium is 36 px. */
    size?: 'small' | 'medium' | undefined;
    /** AI is a fixed 36 px circular button with a default sparkle icon and Aurora hover effects. */
    appearance?: SvIconButtonAppearance | undefined;
}

export declare type SvIconButtonProps<C extends ElementType = 'button'> = IconButtonProps<C, SvIconButtonOwnProps>;

/** A list row composed with SvSwitch and SvIconButton. Render inside a ul/List. */
export declare const SvListItem: ForwardRefExoticComponent<SvListItemProps & RefAttributes<HTMLLIElement>>;

export declare interface SvListItemIssue {
    /** Unique issue ID within the item. */
    id: string;
    /** Issue or token name. */
    label: ReactNode;
    /** Leading 16 px icon. Defaults to the kit's refresh symbol. */
    icon?: ReactNode;
    /** Called by the independent 16 px retry control; never activates the main row. */
    onRetry?: (() => void) | undefined;
    /** Accessible retry label. Defaults to 'Retry: <label>' for string labels. */
    retryLabel?: string | undefined;
    /** Retry request is in progress. Managed by the application. */
    loading?: boolean | undefined;
    /** Disables this retry control. */
    disabled?: boolean | undefined;
}

export declare type SvListItemProps = ListItemBaseProps & ({
    /** Transition shows a trailing arrow; action is an otherwise identical clickable row. @default 'transition' */
    type?: 'transition' | 'action' | undefined;
    /** Native or router link destination. */
    href?: string | undefined;
    /** Native link target. */
    target?: string | undefined;
    /** Native link relationship. */
    rel?: string | undefined;
    /** Router adapter receiving href, accessible attributes and the click handler. */
    LinkComponent?: ElementType | undefined;
    /** Called by the main row; keyboard Enter/Space use native button behavior. */
    onClick?: MouseEventHandler<HTMLElement> | undefined;
    switchProps?: never;
} | {
    type: 'switch';
    /** Existing SvSwitch props, including checked/defaultChecked/onChange and native input slots. Clicking the label toggles it once. */
    switchProps?: SvSwitchProps | undefined;
    href?: never;
    target?: never;
    rel?: never;
    LinkComponent?: never;
    onClick?: never;
});

export declare type SvListItemStatus = 'default' | 'error' | 'warning';

/** A compact 24 px outlined mark composed with SvChip. onClick enables the action appearance. */
export declare const SvMark: ForwardRefExoticComponent<(Omit<Omit<SvChipProps, "children" | "color" | "size" | "icon" | "variant" | "label" | "component" | "avatar" | "clickable" | "deleteIcon" | "onDelete" | "selected"> & {
    /** Visible text or count. Zero is rendered as a valid label. */
    label: string | number;
    /** Optional action. Its presence makes the mark keyboard accessible and colors the text and icon with primary.main. */
    onClick?: SvChipProps["onClick"];
} & {
    /** Monochrome 16 px icon using currentColor; defaults to VideoLibraryIcon. */
    icon?: ReactElement | undefined;
    platform?: never;
}, "ref"> | Omit<Omit<SvChipProps, "children" | "color" | "size" | "icon" | "variant" | "label" | "component" | "avatar" | "clickable" | "deleteIcon" | "onDelete" | "selected"> & {
    /** Visible text or count. Zero is rendered as a valid label. */
    label: string | number;
    /** Optional action. Its presence makes the mark keyboard accessible and colors the text and icon with primary.main. */
    onClick?: SvChipProps["onClick"];
} & {
    icon?: never;
    /** Platform logo, normally an img or SVG with intrinsic dimensions 16×16. Never recolored by the action state. */
    platform: ReactElement;
}, "ref">) & RefAttributes<HTMLDivElement>>;

/** Pass an icon or a platform logo; platform artwork keeps its original colors. */
export declare type SvMarkProps = MarkBaseProps & ({
    /** Monochrome 16 px icon using currentColor; defaults to VideoLibraryIcon. */
    icon?: ReactElement | undefined;
    platform?: never;
} | {
    icon?: never;
    /** Platform logo, normally an img or SVG with intrinsic dimensions 16×16. Never recolored by the action state. */
    platform: ReactElement;
});

export declare const SvMenu: ForwardRefExoticComponent<(Omit<Omit<MenuProps, "children"> & {
    /** Optional fixed content above the scrollable item list. */
    header?: ReactNode;
    /** Data items become radio choices or checkbox choices; omitted means action items. */
    selectionMode?: SvMenuSelectionMode;
    /** Controlled selected leaf IDs. Single mode uses at most the first ID. */
    selectedIds?: readonly string[];
    /** Initial selected leaf IDs for uncontrolled selection. */
    defaultSelectedIds?: readonly string[];
    /** Reports the next selected leaf IDs. Disabled descendants are not changed by group selection. */
    onSelectionChange?: (event: SyntheticEvent, selectedIds: readonly string[]) => void;
    /** Controlled IDs of expanded groups. */
    expandedIds?: readonly string[];
    /** Initially expanded groups in uncontrolled mode. */
    defaultExpandedIds?: readonly string[];
    /** Reports expanded group IDs; opening a group never changes selection. */
    onExpandedChange?: (event: SyntheticEvent, expandedIds: readonly string[]) => void;
} & {
    children?: ReactNode;
    items?: never;
}, "ref"> | Omit<Omit<MenuProps, "children"> & {
    /** Optional fixed content above the scrollable item list. */
    header?: ReactNode;
    /** Data items become radio choices or checkbox choices; omitted means action items. */
    selectionMode?: SvMenuSelectionMode;
    /** Controlled selected leaf IDs. Single mode uses at most the first ID. */
    selectedIds?: readonly string[];
    /** Initial selected leaf IDs for uncontrolled selection. */
    defaultSelectedIds?: readonly string[];
    /** Reports the next selected leaf IDs. Disabled descendants are not changed by group selection. */
    onSelectionChange?: (event: SyntheticEvent, selectedIds: readonly string[]) => void;
    /** Controlled IDs of expanded groups. */
    expandedIds?: readonly string[];
    /** Initially expanded groups in uncontrolled mode. */
    defaultExpandedIds?: readonly string[];
    /** Reports expanded group IDs; opening a group never changes selection. */
    onExpandedChange?: (event: SyntheticEvent, expandedIds: readonly string[]) => void;
} & {
    children?: never;
    items: readonly SvMenuItem[];
}, "ref">) & RefAttributes<HTMLDivElement>>;

export declare type SvMenuCloseReason = Parameters<NonNullable<MenuProps['onClose']>>[1];

/** Data-driven action, selectable option, or expandable group. IDs must be unique throughout the tree. */
export declare interface SvMenuItem {
    /** Stable identifier, also used by selection and expansion state. */
    id: string;
    /** Primary item content. */
    label: ReactNode;
    /** Optional second line, including an optional leading icon. */
    description?: ReactNode;
    /** Optional 16 px icon or platform logo. */
    icon?: ReactNode;
    /** Optional avatar, normally an MUI Avatar. Sized to 28 px. */
    avatar?: ReactNode;
    /** Shows the live badge over the avatar. */
    live?: boolean;
    /** Localized live badge text. Defaults to «Эфир». */
    liveLabel?: ReactNode;
    /** Set false for an action row inside a selectable menu, such as Create project. */
    selectable?: boolean;
    /** Disables the item and all its descendants. */
    disabled?: boolean;
    /** Nested items. Group labels expand; the checkbox selects enabled descendants. */
    items?: readonly SvMenuItem[];
    /** Runs on row activation, after selection or expansion. The menu does not close automatically. */
    onClick?: (event: MouseEvent_2<HTMLLIElement>) => void;
    /** Native item customization. Selection and expansion ARIA state are managed by SvMenu. */
    slotProps?: {
        item?: Omit<MenuItemProps, 'onClick' | 'disabled'>;
    };
}

export declare type SvMenuProps = Omit<MenuProps, 'children'> & {
    /** Optional fixed content above the scrollable item list. */
    header?: ReactNode;
    /** Data items become radio choices or checkbox choices; omitted means action items. */
    selectionMode?: SvMenuSelectionMode;
    /** Controlled selected leaf IDs. Single mode uses at most the first ID. */
    selectedIds?: readonly string[];
    /** Initial selected leaf IDs for uncontrolled selection. */
    defaultSelectedIds?: readonly string[];
    /** Reports the next selected leaf IDs. Disabled descendants are not changed by group selection. */
    onSelectionChange?: (event: SyntheticEvent, selectedIds: readonly string[]) => void;
    /** Controlled IDs of expanded groups. */
    expandedIds?: readonly string[];
    /** Initially expanded groups in uncontrolled mode. */
    defaultExpandedIds?: readonly string[];
    /** Reports expanded group IDs; opening a group never changes selection. */
    onExpandedChange?: (event: SyntheticEvent, expandedIds: readonly string[]) => void;
} & ({
    children?: ReactNode;
    items?: never;
} | {
    children?: never;
    items: readonly SvMenuItem[];
});

export declare type SvMenuSelectionMode = 'single' | 'multiple';

export declare const SvNumberField: ForwardRefExoticComponent<Omit<SvNumberFieldProps, "ref"> & RefAttributes<HTMLDivElement>>;

export declare interface SvNumberFieldOwnerState extends SvFieldOwnerState {
    value: number | null;
    readOnly: boolean;
    min?: number | undefined;
    max?: number | undefined;
    step: number;
}

export declare interface SvNumberFieldProps extends Omit<SvFieldProps, 'value' | 'defaultValue' | 'onChange' | 'type' | 'multiline' | 'rows' | 'minRows' | 'maxRows' | 'slots' | 'slotProps'> {
    value?: number | null;
    defaultValue?: number | null;
    onChange?: (event: SyntheticEvent, value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    readOnly?: boolean;
    slots?: SvFieldProps['slots'] & {
        increment?: ElementType;
        decrement?: ElementType;
    };
    slotProps?: SvFieldProps['slotProps'] & {
        increment?: StepSlotProps;
        decrement?: StepSlotProps;
    };
}

/** Complete palette roles supplied by createSvTheme. */
declare interface SvPaletteRoles {
    figma: SvColorTokens;
    purple: PaletteColor;
    green: PaletteColor;
    orange: PaletteColor;
    field: PaletteColor;
    broadcastEmptyBackground: string;
}

/** Quota summary with an interactive, hoverable details panel 4 px below its trigger. */
export declare const SvPlanUsage: ForwardRefExoticComponent<SvPlanUsageProps & RefAttributes<HTMLDivElement>>;

export declare interface SvPlanUsageItem {
    /** Unique feature ID. */
    id: string;
    /** Localized feature name. */
    label: string;
    /** Optional current plan name. */
    plan?: string | undefined;
    /** 12 px feature icon, also used at 16 px in details. */
    icon: ReactNode;
    /** Remaining amount; finite values are clamped into 0…total. */
    remaining: number;
    /** Full quota in the same units. Nonpositive/invalid totals render an empty ring. */
    total: number;
    /** Short label below the ring, e.g. 120d. */
    summary: string;
    /** Right-hand detail, such as an expiry date. */
    detail: string;
    /** Ring color role. Default: accent; zero quota uses the track color. */
    tone?: 'accent' | 'warning' | 'error' | 'success' | 'neutral' | undefined;
    /** Optional expiry-warning color, independent from the remaining-quota ring. */
    detailTone?: 'warning' | 'error' | undefined;
}

export declare interface SvPlanUsageProps extends Omit<BoxProps, 'children' | 'component' | 'ref'> {
    /** Feature quotas in display order. */
    items: readonly SvPlanUsageItem[];
    /** Required action for the application's plans page. The details panel always includes its button. */
    onManage: () => void;
    /** Accessible trigger and details region name. @default 'Plan details' */
    detailsLabel?: string | undefined;
    /** Manage action text. @default 'Manage plans' */
    manageLabel?: string | undefined;
    /** Text shown when a feature has no plan. @default 'No plan' */
    noPlanLabel?: string | undefined;
    /** Format each progress ring's accessible name. Default: "label: summary". */
    getProgressLabel?: ((item: SvPlanUsageItem) => string) | undefined;
    /** Format the feature/plan label in details. Default: "label - plan/noPlanLabel". */
    getDetailLabel?: ((item: SvPlanUsageItem) => ReactNode) | undefined;
    /** Popup surface customization. */
    slotProps?: {
        paper?: Omit<PaperProps, 'children' | 'ref'>;
    } | undefined;
}

export declare interface SvProjectOption {
    /** Unique project ID, also copied by SvCopyId. */
    id: string;
    /** Visible project name. */
    name: string;
    /** Localized type, e.g. Personal or Team. */
    kindLabel: string;
    /** Optional type icon; defaults to PersonIcon. */
    kindIcon?: ReactNode;
    /** Avatar node; the first complete Unicode grapheme is used when absent. */
    avatar?: ReactNode;
    /** Shows the live badge in the trigger and menu. */
    live?: boolean | undefined;
    /** Localized live badge. @default 'Эфир' */
    liveLabel?: string | undefined;
}

/** Custom project trigger with an independent ID-copy row, composed with SvMenu's single-choice items. */
export declare const SvProjectSelect: ForwardRefExoticComponent<SvProjectSelectProps & RefAttributes<HTMLDivElement>>;

export declare interface SvProjectSelectProps extends Omit<BoxProps, 'children' | 'onChange' | 'defaultValue' | 'component' | 'ref'> {
    /** Available projects, in menu order. */
    projects: readonly SvProjectOption[];
    /** Controlled project ID. Unknown IDs show the chooseLabel without selecting another project. */
    value?: string | undefined;
    /** Initial project ID for uncontrolled selection. */
    defaultValue?: string | undefined;
    /** Reports the selected project ID. */
    onChange?: ((id: string) => void) | undefined;
    /** Optional create action at the bottom of the menu. */
    onCreateProject?: (() => void) | undefined;
    /** Accessible trigger prefix. @default 'Choose project' */
    chooseLabel?: string | undefined;
    /** ID row label. @default 'Project ID' */
    idLabel?: string | undefined;
    /** Create action text. @default 'Create project' */
    createLabel?: string | undefined;
    /** Copy callbacks and localized feedback. The value is always the selected ID. */
    copyIdProps?: Omit<SvCopyIdProps, 'value'> | undefined;
    /** Trigger and popup customization. Opening, items, selection and the 4 px gap are managed internally. */
    slotProps?: {
        trigger?: Omit<ButtonBaseProps, 'children' | 'onClick' | 'ref' | 'disabled'>;
        menu?: Omit<SvMenuProps, 'children' | 'items' | 'open' | 'anchorEl' | 'onClose' | 'selectionMode' | 'selectedIds' | 'onSelectionChange'>;
    };
}

export declare const SvRadio: ForwardRefExoticComponent<Omit<SvRadioProps, "ref"> & RefAttributes<HTMLSpanElement>>;

export declare const SvRadioGroup: ForwardRefExoticComponent<(Omit<Omit<RadioGroupProps, "children"> & {
    label?: ReactNode;
    helperText?: ReactNode;
    error?: boolean | undefined;
    disabled?: boolean | undefined;
    required?: boolean | undefined;
    slotProps?: {
        formControl?: FormControlProps;
        label?: FormLabelProps;
        radio?: OptionRadioProps;
        helperText?: FormHelperTextProps;
    };
} & {
    options: readonly SvRadioOption[];
    children?: never;
}, "ref"> | Omit<Omit<RadioGroupProps, "children"> & {
    label?: ReactNode;
    helperText?: ReactNode;
    error?: boolean | undefined;
    disabled?: boolean | undefined;
    required?: boolean | undefined;
    slotProps?: {
        formControl?: FormControlProps;
        label?: FormLabelProps;
        radio?: OptionRadioProps;
        helperText?: FormHelperTextProps;
    };
} & {
    options?: never;
    children?: ReactNode;
}, "ref">) & RefAttributes<HTMLDivElement>>;

export declare type SvRadioGroupProps = Omit<RadioGroupProps, 'children'> & {
    label?: ReactNode;
    helperText?: ReactNode;
    error?: boolean | undefined;
    disabled?: boolean | undefined;
    required?: boolean | undefined;
    slotProps?: {
        formControl?: FormControlProps;
        label?: FormLabelProps;
        radio?: OptionRadioProps;
        helperText?: FormHelperTextProps;
    };
} & ({
    options: readonly SvRadioOption[];
    children?: never;
} | {
    options?: never;
    children?: ReactNode;
});

export declare interface SvRadioOption {
    value: string;
    label: ReactNode;
    disabled?: boolean;
    slotProps?: {
        radio?: OptionRadioProps;
        label?: Omit<FormControlLabelProps, 'control' | 'label' | 'value' | 'checked' | 'name'>;
    };
}

export declare interface SvRadioProps extends Omit<RadioProps, 'ref'> {
    ref?: Ref<HTMLSpanElement> | undefined;
}

export declare const SvSegmentedControl: <Value extends string | number = string | number>(props: SvSegmentedControlProps<Value> & RefAttributes<HTMLDivElement>) => ReactElement;

export declare interface SvSegmentedControlProps<Value extends string | number = string | number> extends Omit<BoxProps, 'children' | 'onChange' | 'defaultValue' | 'ref'>, RefAttributes<HTMLDivElement> {
    /** Ordered single-selection segments. */
    options: readonly SvSegmentOption<Value>[];
    /** Controlled value. Clicking the selected segment does not clear it. */
    value?: Value;
    /** Initial value; defaults to the first enabled option. */
    defaultValue?: Value;
    /** Called on a changed selection by pointer or keyboard. */
    onChange?: (event: SyntheticEvent, value: Value) => void;
    /** Stretches equally sized segments across the container. @default false */
    fullWidth?: boolean;
    /** Disables every segment. @default false */
    disabled?: boolean;
}

export declare interface SvSegmentOption<Value extends string | number = string | number> {
    value: Value;
    label: ReactNode;
    disabled?: boolean;
    slotProps?: {
        button?: Omit<ButtonBaseProps, 'children' | 'role' | 'value' | 'disabled' | 'tabIndex' | 'aria-checked' | 'href' | 'component'>;
    };
}

export declare function SvSelect<Value = unknown>(inProps: SvSelectProps<Value>): JSX.Element;

export declare namespace SvSelect {
    var muiName: string;
}

export declare interface SvSelectOption<Value = unknown> {
    /** Supply a stable key for object values or dynamic option lists. */
    key?: Key;
    value: Value;
    label: ReactNode;
    disabled?: boolean;
    avatar?: AvatarProps;
    slotProps?: {
        item?: Omit<MenuItemProps, 'value' | 'children' | 'disabled'>;
    };
}

export declare type SvSelectProps<Value = unknown> = SingleSelectProps<SelectProps<Value>> & Pick<SvFieldProps, 'helperText' | 'labelAdornment' | 'headerAction'> & ({
    children?: ReactNode;
    options?: never;
} | {
    children?: never;
    options: readonly SvSelectOption<Value>[];
    native?: false | undefined;
});

/** A composable 267 px navigation column. Content scrolls as one column in constrained viewports. */
export declare const SvSidebar: ForwardRefExoticComponent<SvSidebarProps & RefAttributes<HTMLElement>>;

export declare interface SvSidebarDestination {
    /** Stable destination identifier. */
    id: string;
    /** Visible destination text. */
    label: string;
    /** Optional leading icon. Typically used in Primary. */
    icon?: ReactNode;
    /** Native/router link destination. */
    href?: string | undefined;
    /** Called when activated. Routing remains the application's responsibility. */
    onClick?: MouseEventHandler | undefined;
    /** Unavailable destination. */
    disabled?: boolean | undefined;
}

/** Shared footer layout. Internal links share one style; social links are reusable public controls. */
export declare const SvSidebarFooter: ForwardRefExoticComponent<SvSidebarFooterProps & RefAttributes<HTMLDivElement>>;

export declare interface SvSidebarFooterItem {
    /** Stable row identity. Recommended when labels or destinations can change; falls back to href/label. */
    id?: Key | undefined;
    /** Localized visible text. */
    label: string;
    /** Optional leading 16 px icon. */
    icon?: ReactNode;
    /** Link destination; omitted for an action such as language selection. */
    href?: string | undefined;
    /** Optional action. */
    onClick?: MouseEventHandler | undefined;
    /** Secondary link text, e.g. terms of service. */
    secondary?: boolean | undefined;
    /** Optional native link target. */
    target?: string | undefined;
    /** Optional native relationship. */
    rel?: string | undefined;
}

export declare interface SvSidebarFooterProps extends Omit<BoxProps, 'children' | 'component' | 'ref'> {
    /** Ordered links and actions. No URLs are hardcoded in the kit. */
    items: readonly SvSidebarFooterItem[];
    /** Social links with theme-aware hover artwork. */
    socials?: readonly SvSocialLinkProps[] | undefined;
    /** Optional legal text below the social row. */
    legalNote?: ReactNode;
    /** Application version; omitted to hide the version row. */
    version?: string | undefined;
    /** Version prefix. @default 'Current version' */
    versionLabel?: string | undefined;
}

export declare interface SvSidebarGroup {
    /** Unique group identifier. */
    id: string;
    /** Optional section caption; this is not a collapsible subsection. */
    label?: string | undefined;
    /** Main navigation items; nested subsections are not supported. */
    items: readonly SvSidebarDestination[];
}

/** Main navigation destination. Supports native links and router LinkComponent. No subsection variant. */
export declare const SvSidebarItem: ExtendButtonBase<ButtonBaseTypeMap<SidebarItemOwnProps>>;

export declare type SvSidebarItemProps<C extends ElementType = 'button'> = ButtonBaseProps<C, SidebarItemOwnProps>;

export declare interface SvSidebarProps extends Omit<BoxProps, 'children' | 'component' | 'ref' | 'onSelect'> {
    /** Layout preset: Primary has 24 px group gaps; Secondary has 12 px gaps. */
    variant?: 'primary' | 'secondary' | undefined;
    /** Main destinations grouped by optional captions. */
    groups: readonly SvSidebarGroup[];
    /** Current destination, controlled by the application/router. */
    selectedId?: string | undefined;
    /** Optional notification after destination activation. */
    onSelect?: ((id: string) => void) | undefined;
    /** Header controls, usually SvProjectSelect and SvPlanUsage. */
    header?: ReactNode;
    /** Footer, normally SvSidebarFooter. */
    footer?: ReactNode;
    /** Optional lower navigation such as Settings, separated by a divider. */
    bottomItems?: readonly SvSidebarDestination[] | undefined;
    /** Router link component forwarded to every destination. */
    LinkComponent?: ElementType | undefined;
}

export declare const SvSlider: SvSliderType;

declare type SvSliderComponent<Value extends number | readonly number[]> = OverridableComponent<SliderTypeMap<'span', SvSliderOwnProps, Value>>;

declare interface SvSliderOwnProps {
    /** Only the medium track and thumb geometry is supported. */
    size?: 'medium' | undefined;
    /** The slider is always horizontal. */
    orientation?: 'horizontal' | undefined;
}

export declare type SvSliderProps<RootComponent extends ElementType = 'span', AdditionalProps = Record<never, never>, Value extends number | readonly number[] = number | number[]> = SliderProps<RootComponent, AdditionalProps & SvSliderOwnProps, Value>;

declare type SvSliderType = SvSliderComponent<number> & SvSliderComponent<number[]> & SvSliderComponent<readonly number[]> & SvSliderComponent<number | number[]>;

/** Accessible social link with original Figma artwork and theme-aware X hover. */
export declare const SvSocialLink: ForwardRefExoticComponent<SvSocialLinkProps & RefAttributes<HTMLAnchorElement>>;

export declare interface SvSocialLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'> {
    /** Brand to render. Default is monochrome; hover and keyboard focus show the brand artwork. */
    network: SvSocialNetwork;
    /** Destination supplied by the application. */
    href: string;
    /** Root styling. The icon is always 24×24 px. */
    sx?: SxProps<Theme> | undefined;
}

export declare type SvSocialNetwork = keyof typeof networks;

export declare type SvStorageManager = NonNullable<ThemeProviderProps<Theme>['storageManager']>;

export declare const SvSwitch: ForwardRefExoticComponent<Omit<SvSwitchProps, "ref"> & RefAttributes<HTMLSpanElement>>;

export declare interface SvSwitchProps extends Omit<SwitchProps, 'ref' | 'size' | 'icon' | 'checkedIcon'> {
    ref?: Ref<HTMLSpanElement> | undefined;
    icon?: never;
    checkedIcon?: never;
    /** The compact 36 × 20 px switch is the only supported size. */
    size?: 'small' | undefined;
}

export declare interface SvTabOption<Value extends string | number = string | number> {
    value: Value;
    label: ReactNode;
    disabled?: boolean;
    /** Stable tab ID for linking a separately rendered tabpanel. */
    id?: string;
    /** ID of the corresponding panel, when one is rendered by the application. */
    panelId?: string;
    slotProps?: {
        tab?: Omit<TabProps, 'value' | 'label' | 'disabled' | 'id'>;
    };
}

export declare const SvTabs: <Value extends string | number = string | number>(props: SvTabsProps<Value> & RefAttributes<HTMLDivElement>) => ReactElement;

export declare interface SvTabsProps<Value extends string | number = string | number> extends Omit<TabsProps, 'children' | 'value' | 'defaultValue' | 'onChange' | 'orientation' | 'textColor' | 'indicatorColor'> {
    /** Ordered tabs. Labels may contain custom content. */
    options: readonly SvTabOption<Value>[];
    /** Controlled selection. false leaves all tabs unselected. */
    value?: Value | false;
    /** Initial selection; defaults to the first enabled option. */
    defaultValue?: Value | false;
    /** Receives the selected option value. */
    onChange?: (event: SyntheticEvent, value: Value) => void;
    /** Disables all tabs. @default false */
    disabled?: boolean;
}

export declare const SvTagInput: ForwardRefExoticComponent<Omit<SvTagInputProps, "ref"> & RefAttributes<HTMLDivElement>>;

/** State for the extra textField slot. Native slots receive MUI's ownerState. */
export declare interface SvTagInputFieldOwnerState extends Omit<AutocompleteRenderInputParams, 'slotProps' | 'size'> {
    size: NonNullable<BaseProps['size']>;
    readOnly: boolean;
    error: boolean;
}

export declare interface SvTagInputProps extends Omit<BaseProps, 'renderInput' | 'multiple' | 'freeSolo' | 'options' | 'slotProps' | 'ref'> {
    ref?: Ref<HTMLDivElement> | undefined;
    label?: ReactNode;
    helperText?: ReactNode;
    error?: boolean;
    placeholder?: string;
    labelAdornment?: SvFieldProps['labelAdornment'];
    options?: readonly string[];
    renderInput?: BaseProps['renderInput'];
    slotProps?: BaseProps['slotProps'] & {
        textField?: SvFieldProps | ((ownerState: SvTagInputFieldOwnerState) => SvFieldProps);
    };
}

/** Complete StreamVi theme returned by createSvTheme; ordinary MUI themes may omit kit tokens. */
export declare type SvTheme = Theme & {
    palette: Theme['palette'] & SvPaletteRoles;
    typography: Theme['typography'] & Record<SvTypographyVariant, CSSProperties>;
    sv: SvTokens;
    vars?: ThemeVars & {
        palette: ThemeVars['palette'] & SvPaletteRoles;
    };
};

export declare type SvThemeOptions = ThemeOptions;

export declare function SvThemeProvider({ children, theme, injectFirst, defaultMode, modeStorageKey, colorSchemeStorageKey, ...props }: SvThemeProviderProps): JSX.Element;

export declare interface SvThemeProviderProps extends Omit<ThemeProviderProps<Theme>, 'theme' | 'children'> {
    children: ReactNode;
    theme?: Theme;
    /** Set false to use the application's existing Emotion insertion order. */
    injectFirst?: boolean;
    /** Create an independent mode context instead of inheriting the outer one. */
    disableNestedContext?: boolean | undefined;
    /** Skip variables already emitted by a parent using the same theme. */
    disableStyleSheetGeneration?: boolean | undefined;
    /** Recalculate raw theme values when the mode changes. CSS variables do not need this. */
    forceThemeRerender?: boolean | undefined;
    /** Element receiving the color-scheme selector; defaults to the document root. */
    colorSchemeNode?: Element | null | undefined;
}

export declare interface SvTokens {
    accent: string;
    accentHover: string;
    surface: string;
    surfaceHover: string;
    stroke: string;
    green: string;
    greenHover?: string;
    focus: string;
}

export declare const SvTooltip: ForwardRefExoticComponent<Omit<TooltipProps, "ref"> & RefAttributes<HTMLElement>>;

export declare type SvTooltipProps = TooltipProps;

/** Resolves a theme variant with kit defaults, including for ordinary MUI themes. */
export declare function svTypography(theme: Theme, variant: SvTypographyVariant): CSSProperties;

export declare type SvTypographyVariant = 'svHeader1' | 'svHeader2' | 'svHeader3' | 'svHeader3Medium' | 'svBody1' | 'svBody1Medium' | 'svBody2' | 'svBody2Medium' | 'svButtonText';

/** Figma metrics shared by the theme, kit components and Storybook reference. */
export declare const svTypographyVariants: {
    readonly svHeader1: {
        readonly fontSize: "20px";
        readonly lineHeight: "32px";
        readonly fontWeight: 500;
        readonly letterSpacing: "-0.017em";
    };
    readonly svHeader2: {
        readonly fontSize: "18px";
        readonly lineHeight: "24px";
        readonly fontWeight: 500;
        readonly letterSpacing: "-0.014em";
    };
    readonly svHeader3: {
        readonly fontSize: "15px";
        readonly lineHeight: "24px";
        readonly fontWeight: 400;
        readonly letterSpacing: "-0.009em";
    };
    readonly svHeader3Medium: {
        readonly fontSize: "15px";
        readonly lineHeight: "24px";
        readonly fontWeight: 500;
        readonly letterSpacing: "-0.009em";
    };
    readonly svBody1: {
        readonly fontSize: "13px";
        readonly lineHeight: "24px";
        readonly fontWeight: 400;
        readonly letterSpacing: "-0.0025em";
    };
    readonly svBody1Medium: {
        readonly fontSize: "13px";
        readonly lineHeight: "24px";
        readonly fontWeight: 500;
        readonly letterSpacing: "-0.0025em";
    };
    readonly svBody2: {
        readonly fontSize: "12px";
        readonly lineHeight: "16px";
        readonly fontWeight: 400;
        readonly letterSpacing: "0em";
    };
    readonly svBody2Medium: {
        readonly fontSize: "12px";
        readonly lineHeight: "16px";
        readonly fontWeight: 500;
        readonly letterSpacing: "0em";
    };
    readonly svButtonText: {
        readonly fontSize: "13px";
        readonly lineHeight: "16px";
        readonly fontWeight: 500;
        readonly letterSpacing: "0em";
    };
};

export { useSvColorScheme }

export { useSvTheme }

export { }


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvCheckbox: SvCheckboxProps;
    }
    interface Components {
        SvCheckbox?: {
            defaultProps?: Partial<SvCheckboxProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvIconButton: SvIconButtonProps;
    }
    interface Components {
        SvIconButton?: {
            defaultProps?: Partial<SvIconButtonProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvButton: SvButtonProps;
    }
    interface Components {
        SvButton?: {
            defaultProps?: Partial<SvButtonProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvMenu: SvMenuProps;
    }
    interface Components {
        SvMenu?: {
            defaultProps?: Partial<SvMenuProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvChip: SvChipProps;
    }
    interface Components {
        SvChip?: {
            defaultProps?: Partial<SvChipProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvTagInput: SvTagInputProps;
    }
    interface Components {
        SvTagInput?: {
            defaultProps?: Partial<SvTagInputProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvDialog: SvDialogProps;
    }
    interface Components {
        SvDialog?: {
            defaultProps?: Partial<SvDialogProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSidebarFooter: SvSidebarFooterProps;
    }
    interface Components {
        SvSidebarFooter?: {
            defaultProps?: Partial<SvSidebarFooterProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvPlanUsage: SvPlanUsageProps;
    }
    interface Components {
        SvPlanUsage?: {
            defaultProps?: Partial<SvPlanUsageProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSidebarItem: SvSidebarItemProps;
    }
    interface Components {
        SvSidebarItem?: {
            defaultProps?: Partial<SvSidebarItemProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSegmentedControl: SvSegmentedControlProps;
    }
    interface Components {
        SvSegmentedControl?: {
            defaultProps?: Partial<SvSegmentedControlProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSidebar: SvSidebarProps;
    }
    interface Components {
        SvSidebar?: {
            defaultProps?: Partial<SvSidebarProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSocialLink: SvSocialLinkProps;
    }
    interface Components {
        SvSocialLink?: {
            defaultProps?: Partial<SvSocialLinkProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvCopyId: SvCopyIdProps;
    }
    interface Components {
        SvCopyId?: {
            defaultProps?: Partial<SvCopyIdProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvProjectSelect: SvProjectSelectProps;
    }
    interface Components {
        SvProjectSelect?: {
            defaultProps?: Partial<SvProjectSelectProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface PaletteOptions {
        figma?: SvColorTokens;
        purple?: import('@mui/material/styles').PaletteColorOptions;
        green?: import('@mui/material/styles').PaletteColorOptions;
        orange?: import('@mui/material/styles').PaletteColorOptions;
        field?: import('@mui/material/styles').PaletteColorOptions;
        broadcastEmptyBackground?: string;
    }
}


declare module '@mui/material/Switch' {
    interface SwitchPropsColorOverrides {
        green: true;
        purple: true;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvMark: SvMarkProps;
    }
    interface Components {
        SvMark?: {
            defaultProps?: Partial<SvMarkProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvTabs: SvTabsProps;
    }
    interface Components {
        SvTabs?: {
            defaultProps?: Partial<SvTabsProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvDialogFlow: SvDialogFlowProps;
    }
    interface Components {
        SvDialogFlow?: {
            defaultProps?: Partial<SvDialogFlowProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvHeader: SvHeaderProps;
    }
    interface Components {
        SvHeader?: {
            defaultProps?: Partial<SvHeaderProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvRadioGroup: SvRadioGroupProps;
    }
    interface Components {
        SvRadioGroup?: {
            defaultProps?: Partial<SvRadioGroupProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvRadio: SvRadioProps;
    }
    interface Components {
        SvRadio?: {
            defaultProps?: Partial<SvRadioProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSlider: SvSliderProps;
    }
    interface Components {
        SvSlider?: {
            defaultProps?: Partial<SvSliderProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSwitch: SvSwitchProps;
    }
    interface Components {
        SvSwitch?: {
            defaultProps?: Partial<SvSwitchProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvAlert: SvAlertProps;
    }
    interface Components {
        SvAlert?: {
            defaultProps?: Partial<SvAlertProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvSelect: SvSelectProps;
    }
    interface Components {
        SvSelect?: {
            defaultProps?: Partial<SvSelectProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvListItem: SvListItemProps;
    }
    interface Components {
        SvListItem?: {
            defaultProps?: Partial<SvListItemProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvField: SvFieldProps;
    }
    interface Components {
        SvField?: {
            defaultProps?: Partial<SvFieldProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface ComponentsPropsList {
        SvNumberField: SvNumberFieldProps;
    }
    interface Components {
        SvNumberField?: {
            defaultProps?: Partial<SvNumberFieldProps> | undefined;
        } | undefined;
    }
}


declare module '@mui/material/styles' {
    interface TypographyVariantsOptions {
        svHeader1?: CSSProperties;
        svHeader2?: CSSProperties;
        svHeader3?: CSSProperties;
        svHeader3Medium?: CSSProperties;
        svBody1?: CSSProperties;
        svBody1Medium?: CSSProperties;
        svBody2?: CSSProperties;
        svBody2Medium?: CSSProperties;
        svButtonText?: CSSProperties;
    }
}


declare module '@mui/material/Typography' {
    interface TypographyPropsVariantOverrides {
        svHeader1: true;
        svHeader2: true;
        svHeader3: true;
        svHeader3Medium: true;
        svBody1: true;
        svBody1Medium: true;
        svBody2: true;
        svBody2Medium: true;
        svButtonText: true;
    }
}


declare module '@mui/material/styles' {
    interface ThemeOptions {
        sv?: Partial<SvTokens>;
    }
    interface ThemeVars {
        sv?: SvTokens;
    }
}
