import { createRequire } from "node:module";
import { resolve } from "node:path";

import { COLOR_PROPERTIES, FULL_CLASS_MAP, PREFIX_MAP } from "./mapping.mjs";

const require = createRequire(resolve(process.cwd(), "packages/panda-tailwind/package.json"));
const csstree = require("css-tree") as typeof import("css-tree");
const { properties: standard } = require("known-css-properties/data/all.json") as { properties: string[] };

const PROPERTY_ALIASES = {
    ac: "alignContent",
    ai: "alignItems",
    as: "alignSelf",
    bd: "border",
    bg: "background",
    "bg-c": "backgroundColor",
    d: "display",
    "flex-b": "flexBasis",
    "flex-d": "flexDirection",
    "flex-g": "flexGrow",
    "flex-sh": "flexShrink",
    "grid-af": "gridAutoFlow",
    "grid-c": "gridColumn",
    "grid-ce": "gridColumnEnd",
    "grid-cs": "gridColumnStart",
    "grid-r": "gridRow",
    "grid-tr": "gridTemplateRows",
    "grid-tc": "gridTemplateColumns",
    h: "height",
    jc: "justifyContent",
    m: "margin",
    maxH: "maxHeight",
    maxW: "maxWidth",
    mb: "marginBottom",
    minH: "minHeight",
    minW: "minWidth",
    ml: "marginLeft",
    mr: "marginRight",
    mt: "marginTop",
    mx: "marginX",
    my: "marginY",
    p: "padding",
    pb: "paddingBottom",
    pl: "paddingLeft",
    pos: "position",
    pr: "paddingRight",
    pt: "paddingTop",
    px: "paddingX",
    py: "paddingY",
    rounded: "borderRadius",
    shadow: "boxShadow",
    text: "color",
    w: "width",
    z: "zIndex",
} satisfies Record<string, string>;

const SAFE_CLASS_NAME_PATTERN = /^-?(?:[_a-zA-Z\u00A0-\uFFFF]|\\.)(?:[_a-zA-Z0-9\u00A0-\uFFFF-]|\\.)*$/;
const STANDARD_CSS_PROPERTIES = new Set(standard);
const PANDA_PASSTHROUGH_PROPERTIES = new Set([
    "animateIn",
    "animateOut",
    "backgroundAlpha",
    "borderAlpha",
    "fadeIn",
    "fadeOut",
    "focusRingColor",
    "focusRingInset",
    "focusRingOffset",
    "focusRingOffsetColor",
    "focusRingOffsetWidth",
    "focusRingStyle",
    "focusRingWidth",
    "focusVisibleRing",
    "slideInFromBottom",
    "slideInFromLeft",
    "slideInFromRight",
    "slideInFromTop",
    "slideOutToBottom",
    "slideOutToLeft",
    "slideOutToRight",
    "slideOutToTop",
    "textAlpha",
    "textStyle",
    "truncate",
    "zoomIn",
    "zoomOut",
]);
const TOKEN_VALUE_PROPERTIES = new Set(["background", "backgroundColor", "border", "borderBottom", "borderLeft", "borderRight", "borderTop", "color", "fill", "outline", "stroke"]);

function normalizeProperty(property: string): string {
    return (PROPERTY_ALIASES as Record<string, string>)[property] ?? property;
}

function toKebabCase(property: string): string {
    const normalized = property.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

    if (normalized.startsWith("webkit-") || normalized.startsWith("moz-") || normalized.startsWith("ms-")) {
        return `-${normalized}`;
    }

    return normalized;
}

function normalizeValue(property: string, value: string): string {
    const stripped = value.replace(/\.DEFAULT$/, "");

    if (stripped === "min-content") {
        return "min";
    }
    if (stripped === "max-content") {
        return "max";
    }
    if (stripped === "fit-content") {
        return "fit";
    }

    let normalized = stripped;

    if (COLOR_PROPERTIES.has(property)) {
        const reverseColorToken = stripped.match(/^var\(--colors-(.+)\)$/);
        const colorValue = reverseColorToken?.[1] ?? stripped;
        normalized = colorValue.replace(/\./g, "-");
    }

    return normalized.replace(/\s+/g, "_");
}

function toMappableValue(value: unknown): string | undefined {
    if (typeof value === "number") {
        return String(value);
    }

    if (typeof value === "string") {
        return value;
    }

    return undefined;
}

function toValidationValue(value: unknown): string | undefined {
    if (typeof value === "boolean" || typeof value === "number") {
        return String(value);
    }

    if (typeof value === "string") {
        return value;
    }

    return undefined;
}

function shouldUseTailwindMapping(value: string): boolean {
    if (/^var\(--colors-.+\)$/.test(value)) {
        return true;
    }

    return !/[\s_[(,]/.test(value);
}

function isSafeClassName(className: string): boolean {
    return SAFE_CLASS_NAME_PATTERN.test(className);
}

function shouldValidateFallbackValue(value: string): boolean {
    return !(value.includes("[") || value.includes("/") || value.includes(".DEFAULT") || /^[A-Za-z][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)+$/.test(value));
}

function normalizeValidationValue(value: string): string {
    return value.replace(/_/g, " ");
}

function isUnsupportedMatcherError(message: string | undefined): boolean {
    return typeof message === "string" && message.includes("var() is not supported");
}

/**
 * Properties that are known false positives — these come from theme/page config objects
 * spread into css() calls but are not actual CSS declarations.
 */
function logInvalidCssDeclaration(property: string, value: unknown, reason: string): void {
    // eslint-disable-next-line no-console
    console.error(`[panda-tailwind] Dropping invalid CSS declaration "${property}: ${String(value)}"`, reason);
}

function validateFallbackDeclaration(property: string, value: unknown): false | undefined {
    const normalizedProperty = normalizeProperty(property);

    if (PANDA_PASSTHROUGH_PROPERTIES.has(normalizedProperty)) {
        return undefined;
    }

    const cssProperty = toKebabCase(normalizedProperty);
    if (cssProperty.startsWith("--")) {
        return undefined;
    }

    if (!STANDARD_CSS_PROPERTIES.has(cssProperty)) {
        logInvalidCssDeclaration(cssProperty, value, `Unknown property "${normalizedProperty}"`);
        return false;
    }

    const validationValue = toValidationValue(value);
    if (validationValue === undefined || !shouldValidateFallbackValue(validationValue)) {
        return undefined;
    }

    const normalizedValue = normalizeValidationValue(validationValue);
    if (normalizedValue.includes(" ") || normalizedValue.includes("(") || normalizedValue.includes("{")) {
        return undefined;
    }

    if (TOKEN_VALUE_PROPERTIES.has(normalizedProperty) && /^[A-Za-z][A-Za-z0-9-]*$/.test(normalizedValue)) {
        return undefined;
    }

    const result = csstree.lexer.matchProperty(cssProperty, normalizedValue);
    if (result?.matched !== null) {
        return undefined;
    }

    const message = result?.error?.rawMessage ?? result?.error?.message;
    if (isUnsupportedMatcherError(message)) {
        return undefined;
    }

    logInvalidCssDeclaration(cssProperty, normalizedValue, message ?? "Validation failed");
    return false;
}

export function toTailwindClassName(property: string, value: unknown): string | false | undefined {
    const normalizedProperty = normalizeProperty(property);
    const rawValue = toMappableValue(value);

    if (rawValue !== undefined && shouldUseTailwindMapping(rawValue)) {
        const valueMap = (FULL_CLASS_MAP as Record<string, Record<string, string>>)[normalizedProperty];
        if (valueMap) {
            const mapped = valueMap[rawValue];
            if (mapped !== undefined) {
                return isSafeClassName(mapped) ? mapped : undefined;
            }
        }

        const prefix = (PREFIX_MAP as Record<string, string>)[normalizedProperty];
        if (prefix !== undefined) {
            if (rawValue === "DEFAULT") {
                return prefix;
            }

            const normalized = normalizeValue(normalizedProperty, rawValue);
            const className = normalized.startsWith("-") ? `-${prefix}-${normalized.slice(1)}` : `${prefix}-${normalized}`;

            if (!isSafeClassName(className)) {
                return undefined;
            }

            return className;
        }
    }

    return validateFallbackDeclaration(normalizedProperty, value);
}
