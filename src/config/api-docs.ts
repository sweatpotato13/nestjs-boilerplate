/** Unset defaults to enabled outside production; anything but true/false fails fast so a typo cannot expose or hide the docs silently. */
export function parseApiDocsEnabled(
    value: string | undefined,
    isProduction: boolean
): boolean {
    const normalized = value?.trim().toLowerCase();
    if (!normalized) return !isProduction;
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    throw new Error(
        `API_DOCS_ENABLED must be "true" or "false", received "${value}"`
    );
}
