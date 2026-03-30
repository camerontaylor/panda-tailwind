/**
 * TypeScript shim for local imports and editor navigation.
 * The executable source of truth lives in `runtime.mjs` because package exports
 * point at that file directly. Keep logic changes in `runtime.mjs` and update
 * this shim only if the runtime export surface changes.
 */
export { COLOR_PROPERTIES, FULL_CLASS_MAP, PREFIX_MAP, PROPERTY_ALIASES, toTailwindClassName, toTailwindRuntimeClassName } from "./runtime.mjs";
