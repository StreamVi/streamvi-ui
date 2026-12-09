/** Explicit, type-only repair for supported MUI easing declarations. Never runs on import. */
export declare function patchMuiEasing(options?: { projectRoot?: string }): Promise<{
  version: string;
  changed: string[];
}>;
