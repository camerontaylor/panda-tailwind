/* eslint-disable no-console */
import * as csstree from "css-tree";
import standardPropertiesData from "known-css-properties/data/all.json" with { type: "json" };

import { COLOR_PROPERTIES, FULL_CLASS_MAP, PREFIX_MAP } from "./src/mapping.mjs";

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
};

const SAFE_CLASS_NAME_PATTERN = /^-?(?:[_a-zA-Z\u00A0-\uFFFF]|\\.)(?:[_a-zA-Z0-9\u00A0-\uFFFF-]|\\.)*$/;
const STANDARD_CSS_PROPERTIES = new Set(standardPropertiesData.properties);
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

function normalizeProperty(property) {
    return PROPERTY_ALIASES[property] ?? property;
}

function toKebabCase(property) {
    const normalized = property.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

    if (normalized.startsWith("webkit-") || normalized.startsWith("moz-") || normalized.startsWith("ms-")) {
        return `-${normalized}`;
    }

    return normalized;
}

function normalizeValue(property, value) {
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

function toMappableValue(value) {
    if (typeof value === "number") {
        return String(value);
    }

    if (typeof value === "string") {
        return value;
    }

    return undefined;
}

function toValidationValue(value) {
    if (typeof value === "boolean" || typeof value === "number") {
        return String(value);
    }

    if (typeof value === "string") {
        return value;
    }

    return undefined;
}

function shouldUseTailwindMapping(value) {
    if (/^var\(--colors-.+\)$/.test(value)) {
        return true;
    }

    return !/[\s_[(,]/.test(value);
}

function isSafeClassName(className) {
    return SAFE_CLASS_NAME_PATTERN.test(className);
}

function shouldValidateFallbackValue(value) {
    return !(value.includes("[") || value.includes("/") || value.includes(".DEFAULT") || /^[A-Za-z][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)+$/.test(value));
}

function normalizeValidationValue(value) {
    return value.replace(/_/g, " ");
}

function isUnsupportedMatcherError(message) {
    return typeof message === "string" && message.includes("var() is not supported");
}

const INTERNAL_STACK_FRAME_PATTERNS = [
    /\bpanda-tailwind\/runtime\.(?:mjs|js|ts)\b/,
    /\bstyled-system\/css\/(?:css|index)\.(?:mjs|js|ts)\b/,
    /\bnode:internal\b/,
    /\bvitest\/dist\b/,
    /\bvite-node\/dist\b/,
];

function normalizeStackFrame(frame) {
    const trimmed = frame.trim().replace(/^at\s+/, "");
    const wrappedLocation = trimmed.match(/\((.+:\d+:\d+)\)$/)?.[1] ?? trimmed.match(/^(?:async\s+)?(.+:\d+:\d+)$/)?.[1];
    const location = wrappedLocation ?? trimmed;

    return location.replace(/^file:\/\//, "");
}

function relativizeCallSite(callSite) {
    if (typeof process === "object" && process !== null && typeof process.cwd === "function") {
        const cwd = process.cwd().replaceAll("\\", "/");
        const normalized = callSite.replaceAll("\\", "/");
        if (normalized.startsWith(`${cwd}/`)) {
            return normalized.slice(cwd.length + 1);
        }
    }

    return callSite;
}

function resolveDiagnosticCallSite() {
    const stack = new Error().stack;
    if (typeof stack !== "string") {
        return undefined;
    }

    let fallback;

    for (const frame of stack.split("\n").slice(1)) {
        const normalized = normalizeStackFrame(frame);
        if (!normalized) {
            continue;
        }

        fallback ??= normalized;

        if (INTERNAL_STACK_FRAME_PATTERNS.some((pattern) => pattern.test(normalized))) {
            continue;
        }

        return relativizeCallSite(normalized);
    }

    return fallback ? relativizeCallSite(fallback) : undefined;
}

function logInvalidCssDeclaration(property, value, reason) {
    const messageLines = [`[panda-tailwind] Dropping invalid CSS declaration "${property}: ${String(value)}"`, `Reason: ${reason}`];
    const callSite = resolveDiagnosticCallSite();

    if (callSite) {
        messageLines.push(`Source: ${callSite}`);
    }

    console.error(messageLines.join("\n"));
}

function validateFallbackDeclaration(property, value) {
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

export function toTailwindClassName(property, value) {
    const normalizedProperty = normalizeProperty(property);
    const rawValue = toMappableValue(value);

    if (rawValue !== undefined && shouldUseTailwindMapping(rawValue)) {
        const valueMap = FULL_CLASS_MAP[normalizedProperty];
        if (valueMap) {
            const mapped = valueMap[rawValue];
            if (mapped !== undefined) {
                return isSafeClassName(mapped) ? mapped : undefined;
            }
        }

        const prefix = PREFIX_MAP[normalizedProperty];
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

    const validationResult = validateFallbackDeclaration(normalizedProperty, value);
    if (validationResult === false) {
        return false;
    }

    return undefined;
}

export function toTailwindRuntimeClassName(input) {
    return toTailwindClassName(input.key, input.value) ?? toTailwindClassName(input.prop, input.value) ?? toTailwindClassName(input.propKey, input.value);
}

export { COLOR_PROPERTIES, FULL_CLASS_MAP, PREFIX_MAP, PROPERTY_ALIASES };
