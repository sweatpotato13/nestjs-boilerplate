# Replace Nestia with the @nestjs/swagger CLI plugin and Scalar

Nestia generated `public/swagger.json` and the SDK, but it needs `ts-patch` to patch the TypeScript compiler, which breaks on TypeScript major upgrades and is inherited by every project cloned from this boilerplate. We generate the OpenAPI document at runtime with the `@nestjs/swagger` CLI plugin (`introspectComments`) and render it with Scalar at `/api-doc`, keeping the raw document at `/api-doc-json`.

## Considered Options

- **Keep Nestia for generation, swap only the UI to Scalar**: smallest change, and Nestia reads more JSDoc (`@tag`, `@security`, `@returns`), but keeps the compiler patch.
- **Hand-written `@nestjs/swagger` decorators everywhere**: no build plugin, but duplicates what JSDoc already says.

## Consequences

- JSDoc covers the summary, `@remarks`, `@param` (path and query only), `@throws {status}`, `@deprecated`, and DTO property descriptions and `@example`. Tags and auth use `@ApiTags` and `@ApiBearerAuth`; `@returns` is not read.
- The build moved from SWC to the tsc builder: in SWC mode (`typeCheck` plus generated `metadata.ts`), `@nestjs/swagger` 12.1.3 drops `@param` descriptions. Revisit SWC if the plugin fixes this.
- `public/swagger.json`, `pnpm swagger`, `pnpm sdk`, and the CI staleness check are removed; clients are generated from `/api-doc-json` with generic OpenAPI tools.
- Scalar loads its bundle from a pinned jsDelivr URL, so `/api-doc` gets its own nonce-based CSP while the rest of the app keeps Helmet's defaults.
- `API_DOCS_ENABLED` gates both routes; unset means enabled outside production.
