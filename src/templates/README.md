# Route and template extension guide

This project keeps reusable route behavior in:

- `src/lib/routing/route-catalog.tsx`
- `src/app/[locale]/[[...slug]]/page.tsx`

To add a new route:

1. Pick a new route key in `LocalizedRouteKey` (for example `hello`).
2. Add a matching entry to `ROUTE_CATALOG` with:
   - `keys[locale]` arrays for each locale slug.
   - `handlers[locale]` for locale-specific page implementations (or rely on fallback).
3. (Optional) add a locale-aware page implementation under `src/app/<locale>/...` and mount it from the route handlers.
4. Update `src/app/sitemap.ts` to include the new key automatically (already iterates route catalog).

For locale-only pages or templates:

- Add a localized path in the route catalog for the target locale (`keys` array can be `["new-path"]`).
- Add a matching component for that locale if the content differs, otherwise point to a shared handler.

Example:

- English: `/hello`
- French: `/bonjour`
- Russian: `/privet`

All three can resolve through the same `LocalizedRouteKey`, while rendering a shared handler by default.
