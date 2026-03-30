export type MalformedClassConfidence = "high" | "medium" | "low";

export interface MalformedClassInspection {
    confidence: MalformedClassConfidence;
    malformed: boolean;
    reason?: string;
    replacement?: string;
}

export interface ClassListFix {
    nextValue: string;
    replacements: Array<{
        from: string;
        to: string;
        reason: string;
    }>;
}

const COLOR_PLACEHOLDER_PATTERN = /\{colors\.([a-z0-9-]+(?:\.[a-z0-9-]+)*)\}/gi;
const COLOR_ALPHA_SUFFIX_PATTERN = /var\(--colors-([a-z0-9-]+)\)(\d{1,3})(?![%\w-])/gi;

const FONT_WEIGHT_MAP = new Map<string, string>([
    ["100", "font-thin"],
    ["200", "font-thin"],
    ["300", "font-light"],
    ["400", "font-normal"],
    ["500", "font-medium"],
    ["600", "font-semibold"],
    ["700", "font-bold"],
    ["800", "font-extrabold"],
    ["900", "font-black"],
]);

const FONT_FAMILY_MAP = new Map<string, string>([
    ["font-Inter", "font-app"],
    ["font-Roboto", "font-app"],
    ["font-FontAwesome", "[font-family:FontAwesome]"],
    ["font-inherit", "font-[inherit]"],
    ["font-monospace", "font-[monospace]"],
    ["font-sans-serif", "font-[sans-serif]"],
]);

const UNSET_PROPERTY_MAP = new Map<string, string>([
    ["flex", "flex"],
    ["h", "height"],
    ["leading", "line-height"],
    ["m", "margin"],
    ["max-h", "max-height"],
    ["max-w", "max-width"],
    ["min-h", "min-height"],
    ["min-w", "min-width"],
    ["right", "right"],
    ["text", "color"],
    ["top", "top"],
    ["w", "width"],
]);

const VALUE_UTILITY_PATTERN =
    /^(?<variants>(?:[^:\s]+:)*)((?<core>p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|w|h|min-w|min-h|max-w|max-h|gap|top|right|bottom|left|inset|text|leading|tracking|rounded(?:-[trblse]{1,2})?|border(?:-[trblxy])?|outline|duration|delay|stroke|fill))-(?<value>-?\d+(?:\.\d+)?(?:px|pt|rem|em|vh|vw|vmax|mm|%|ms))$/;
const NEGATIVE_VALUE_UTILITY_PATTERN =
    /^(?<variants>(?:[^:\s]+:)*)-(?<core>p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|w|h|min-w|min-h|max-w|max-h|gap|top|right|bottom|left|inset|text|leading|tracking|rounded(?:-[trblse]{1,2})?|border(?:-[trblxy])?|outline|duration|delay|stroke|fill)-(?<value>\d+(?:\.\d+)?(?:px|pt|rem|em|vh|vw|vmax|mm|%|ms))$/;
const INTEGER_TEXT_OR_RADIUS_PATTERN = /^(?<variants>(?:[^:\s]+:)*)((?<core>text|rounded|duration))-(?<value>\d+)$/;
const CURRENTCOLOR_PATTERN = /^(?<variants>(?:[^:\s]+:)*)((?<core>fill|stroke))-currentcolor$/;
const UNSET_UTILITY_PATTERN = /^(?<variants>(?:[^:\s]+:)*)((?<core>flex|h|leading|m|max-h|max-w|min-h|min-w|right|text|top|w))-unset$/;
const LARGE_NUMERIC_PATTERN = /^(?<variants>(?:[^:\s]+:)*)((?<core>z))-(?<value>-?\d+)$/;
const FR_TRACK_PATTERN = /^(?<variants>(?:[^:\s]+:)*)(?<core>grid-(?:cols|rows))-(?<value>-?\d+(?:\.\d+)?fr)$/;

function withVariants(variants: string | undefined, replacement: string): string {
    return `${variants ?? ""}${replacement}`;
}

export function flattenNestedArbitraryValue(token: string): string | null {
    const next = token.replace(/\[([a-z-]+):\[([^[\]]+)\]\]/g, "[$1:$2]");
    return next === token ? null : next;
}

export function replaceColorPlaceholdersWithCssVars(token: string): string | null {
    const next = token
        .replace(COLOR_PLACEHOLDER_PATTERN, (_match, colorPath: string) => `var(--colors-${colorPath.replace(/\./g, "-")})`)
        .replace(COLOR_ALPHA_SUFFIX_PATTERN, (_match, colorName: string, alpha: string) => `color-mix(in_srgb,var(--colors-${colorName})_${alpha}%,transparent)`);
    return next === token ? null : next;
}

function inspectValueUtilityToken(token: string): MalformedClassInspection | null {
    const negativeValueMatch = token.match(NEGATIVE_VALUE_UTILITY_PATTERN);
    if (negativeValueMatch?.groups) {
        const { core, value, variants } = negativeValueMatch.groups;
        return {
            confidence: "high",
            malformed: true,
            reason: "negative numeric utility translated as a scale token instead of an arbitrary value",
            replacement: withVariants(variants, `-${core}-[${value}]`),
        };
    }

    const valueMatch = token.match(VALUE_UTILITY_PATTERN);
    if (valueMatch?.groups) {
        const { core, value, variants } = valueMatch.groups;
        return {
            confidence: "high",
            malformed: true,
            reason: "numeric utility translated as a scale token instead of an arbitrary value",
            replacement: withVariants(variants, `${core}-[${value}]`),
        };
    }

    const largeNumericMatch = token.match(LARGE_NUMERIC_PATTERN);
    if (largeNumericMatch?.groups) {
        const { core, value, variants } = largeNumericMatch.groups;
        return {
            confidence: "high",
            malformed: true,
            reason: "large numeric utility should use arbitrary value syntax",
            replacement: withVariants(variants, `${core}-[${value}]`),
        };
    }

    const integerMatch = token.match(INTEGER_TEXT_OR_RADIUS_PATTERN);
    if (integerMatch?.groups) {
        const { core, value, variants } = integerMatch.groups;
        if (core === "duration") {
            return {
                confidence: "high",
                malformed: true,
                reason: "duration utility translated as a scale token instead of an arbitrary value",
                replacement: withVariants(variants, `${core}-[${value}ms]`),
            };
        }

        if (core === "rounded" && value === "0") {
            return {
                confidence: "high",
                malformed: true,
                reason: "zero radius should use Tailwind's none token",
                replacement: withVariants(variants, "rounded-none"),
            };
        }

        const unit = core === "text" ? "px" : "px";
        return {
            confidence: "high",
            malformed: true,
            reason: `${core} utility translated as a scale token instead of an arbitrary value`,
            replacement: withVariants(variants, `${core}-[${value}${unit}]`),
        };
    }

    const frTrackMatch = token.match(FR_TRACK_PATTERN);
    if (frTrackMatch?.groups) {
        const { core, value, variants } = frTrackMatch.groups;
        return {
            confidence: "high",
            malformed: true,
            reason: "fractional track size should use arbitrary value syntax",
            replacement: withVariants(variants, `${core}-[${value}]`),
        };
    }

    return null;
}

function inspectFontToken(token: string): MalformedClassInspection | null {
    const fontAliasMatch = token.match(/^(?<variants>(?:[^:\s]+:)*)(?<font>font-(?:Inter|Roboto|FontAwesome|inherit|monospace|sans-serif))$/);
    if (fontAliasMatch?.groups) {
        const mappedFont = FONT_FAMILY_MAP.get(fontAliasMatch.groups.font);
        if (!mappedFont) return null;

        return {
            confidence: "high",
            malformed: true,
            reason: "legacy font family token is not generated by Tailwind theme utilities",
            replacement: withVariants(fontAliasMatch.groups.variants, mappedFont),
        };
    }

    const fontWeightMatch = token.match(/^(?<variants>(?:[^:\s]+:)*)font-(?<weight>[1-9]00)$/);
    if (!fontWeightMatch?.groups) return null;

    const mapped = FONT_WEIGHT_MAP.get(fontWeightMatch.groups.weight);
    if (!mapped) return null;

    return {
        confidence: "high",
        malformed: true,
        reason: "numeric font weight was translated as an invalid Tailwind class",
        replacement: withVariants(fontWeightMatch.groups.variants, mapped),
    };
}

function inspectCurrentColorToken(token: string): MalformedClassInspection | null {
    const currentColorMatch = token.match(CURRENTCOLOR_PATTERN);
    if (!currentColorMatch?.groups) return null;

    return {
        confidence: "high",
        malformed: true,
        reason: "currentcolor should be the Tailwind current color utility",
        replacement: withVariants(currentColorMatch.groups.variants, `${currentColorMatch.groups.core}-current`),
    };
}

function inspectUnsetUtilityToken(token: string): MalformedClassInspection | null {
    const unsetMatch = token.match(UNSET_UTILITY_PATTERN);
    if (!unsetMatch?.groups) return null;

    const property = UNSET_PROPERTY_MAP.get(unsetMatch.groups.core);
    if (!property) return null;

    return {
        confidence: "high",
        malformed: true,
        reason: "unset CSS value should use an arbitrary property utility",
        replacement: withVariants(unsetMatch.groups.variants, `[${property}:unset]`),
    };
}

function inspectPlaceholderToken(token: string): MalformedClassInspection | null {
    if (!token.includes("{") || !token.includes("}")) return null;

    if (token.includes("{colors.") && token.includes("[")) {
        return {
            confidence: "high",
            malformed: true,
            reason: "Panda color placeholder leaked into an arbitrary property token",
            replacement: replaceColorPlaceholdersWithCssVars(token) ?? undefined,
        };
    }

    return {
        confidence: "medium",
        malformed: true,
        reason: "Panda token placeholder leaked into a Tailwind class string",
    };
}

export function inspectMalformedTailwindToken(token: string): MalformedClassInspection {
    const flattened = flattenNestedArbitraryValue(token);
    if (flattened) {
        return {
            confidence: "high",
            malformed: true,
            reason: "nested arbitrary value syntax is not valid Tailwind",
            replacement: flattened,
        };
    }

    const withCssVars = replaceColorPlaceholdersWithCssVars(token);
    if (withCssVars) {
        return {
            confidence: "high",
            malformed: true,
            reason: "Panda color placeholder leaked into a Tailwind token and should be a CSS variable reference",
            replacement: withCssVars,
        };
    }

    const valueUtilityMatch = inspectValueUtilityToken(token);
    if (valueUtilityMatch) return valueUtilityMatch;

    const fontMatch = inspectFontToken(token);
    if (fontMatch) return fontMatch;

    const currentColorMatch = inspectCurrentColorToken(token);
    if (currentColorMatch) return currentColorMatch;

    const unsetMatch = inspectUnsetUtilityToken(token);
    if (unsetMatch) return unsetMatch;

    const placeholderMatch = inspectPlaceholderToken(token);
    if (placeholderMatch) return placeholderMatch;

    return {
        confidence: "low",
        malformed: false,
    };
}

export function splitClassList(value: string): string[] {
    return value
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .filter((token) => !token.includes(";"));
}

export function applyHighConfidenceFixesToClassList(value: string): ClassListFix {
    const replacements: ClassListFix["replacements"] = [];

    const nextValue = splitClassList(value)
        .map((token) => {
            const inspection = inspectMalformedTailwindToken(token);
            if (!inspection.malformed || inspection.confidence !== "high" || !inspection.replacement) {
                return token;
            }

            if (inspection.replacement !== token) {
                replacements.push({
                    from: token,
                    to: inspection.replacement,
                    reason: inspection.reason ?? "high-confidence malformed Tailwind fix",
                });
            }

            return inspection.replacement;
        })
        .join(" ");

    return { nextValue, replacements };
}
