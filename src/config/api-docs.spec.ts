import { parseApiDocsEnabled } from "./api-docs";

it.each([
    [undefined, false, true],
    [undefined, true, false],
    ["", true, false],
    ["true", true, true],
    ["TRUE", false, true],
    [" false ", false, false],
    ["False", true, false]
])(
    "API_DOCS_ENABLED=%p with isProduction=%p enables docs: %p",
    (value, isProduction, expected) => {
        expect(parseApiDocsEnabled(value, isProduction)).toBe(expected);
    }
);

it.each(["ture", "1", "yes"])("rejects API_DOCS_ENABLED=%p", value => {
    expect(() => parseApiDocsEnabled(value, false)).toThrow(
        'API_DOCS_ENABLED must be "true" or "false"'
    );
});
