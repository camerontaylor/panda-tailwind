import { applyHighConfidenceFixesToClassList, flattenNestedArbitraryValue, inspectMalformedTailwindToken, replaceColorPlaceholdersWithCssVars } from "../src/missing-class-audit";

describe("missing class audit heuristics", () => {
    it("detects scale-looking utilities that should be arbitrary values", () => {
        expect(inspectMalformedTailwindToken("text-12px")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "text-[12px]",
        });
        expect(inspectMalformedTailwindToken("gap-8px")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "gap-[8px]",
        });
        expect(inspectMalformedTailwindToken("grid-cols-1fr")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "grid-cols-[1fr]",
        });
        expect(inspectMalformedTailwindToken("min-h-100vh")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "min-h-[100vh]",
        });
    });

    it("maps numeric font weights and known font aliases", () => {
        expect(inspectMalformedTailwindToken("font-700")).toMatchObject({
            malformed: true,
            replacement: "font-bold",
        });
        expect(inspectMalformedTailwindToken("font-Inter")).toMatchObject({
            malformed: true,
            replacement: "font-app",
        });
        expect(inspectMalformedTailwindToken("font-Roboto")).toMatchObject({
            malformed: true,
            replacement: "font-app",
        });
        expect(inspectMalformedTailwindToken("font-FontAwesome")).toMatchObject({
            malformed: true,
            replacement: "[font-family:FontAwesome]",
        });
        expect(inspectMalformedTailwindToken("font-inherit")).toMatchObject({
            malformed: true,
            replacement: "font-[inherit]",
        });
        expect(inspectMalformedTailwindToken("font-monospace")).toMatchObject({
            malformed: true,
            replacement: "font-[monospace]",
        });
        expect(inspectMalformedTailwindToken("font-sans-serif")).toMatchObject({
            malformed: true,
            replacement: "font-[sans-serif]",
        });
    });

    it("converts negative numeric utilities and unset shorthands", () => {
        expect(inspectMalformedTailwindToken("-left-14px")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "-left-[14px]",
        });
        expect(inspectMalformedTailwindToken("[&_.counter]:-top-8px")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "[&_.counter]:-top-[8px]",
        });
        expect(inspectMalformedTailwindToken("right-unset")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "[right:unset]",
        });
        expect(inspectMalformedTailwindToken("print:m-unset")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "print:[margin:unset]",
        });
        expect(inspectMalformedTailwindToken("[&_.label]:font-Roboto")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "[&_.label]:font-app",
        });
        expect(inspectMalformedTailwindToken("rounded-8")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "rounded-[8px]",
        });
        expect(inspectMalformedTailwindToken("text-12pt")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "text-[12pt]",
        });
        expect(inspectMalformedTailwindToken("duration-400ms")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "duration-[400ms]",
        });
        expect(inspectMalformedTailwindToken("fill-currentcolor")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "fill-current",
        });
    });

    it("flattens nested arbitrary values", () => {
        expect(flattenNestedArbitraryValue("[padding:[5px_12px]]")).toBe("[padding:5px_12px]");
        expect(flattenNestedArbitraryValue("focus:[box-shadow:[0_0_0_3px_rgba(13,113,139,.1)]]")).toBe("focus:[box-shadow:0_0_0_3px_rgba(13,113,139,.1)]");
    });

    it("converts placeholder alpha suffixes into color-mix expressions", () => {
        expect(inspectMalformedTailwindToken("[background:{colors.wf-text-primary}15]")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "[background:color-mix(in_srgb,var(--colors-wf-text-primary)_15%,transparent)]",
        });
    });

    it("converts leaked color placeholders inside arbitrary property tokens", () => {
        expect(replaceColorPlaceholdersWithCssVars("[color:{colors.wf-text-primary}]")).toBe("[color:var(--colors-wf-text-primary)]");
        expect(inspectMalformedTailwindToken("[border:0.5px_solid_{colors.wf-border}]")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "[border:0.5px_solid_var(--colors-wf-border)]",
        });
        expect(inspectMalformedTailwindToken("hover:[background:{colors.st-user-pill-hover}]")).toMatchObject({
            malformed: true,
            confidence: "high",
            replacement: "hover:[background:var(--colors-st-user-pill-hover)]",
        });
    });

    it("rewrites only the high-confidence tokens in a class list", () => {
        expect(applyHighConfidenceFixesToClassList("flex text-12px gap-8px rounded-beedee-sm")).toEqual({
            nextValue: "flex text-[12px] gap-[8px] rounded-beedee-sm",
            replacements: [
                {
                    from: "text-12px",
                    to: "text-[12px]",
                    reason: "numeric utility translated as a scale token instead of an arbitrary value",
                },
                {
                    from: "gap-8px",
                    to: "gap-[8px]",
                    reason: "numeric utility translated as a scale token instead of an arbitrary value",
                },
            ],
        });

        expect(applyHighConfidenceFixesToClassList("font-Roboto -left-14px right-unset")).toEqual({
            nextValue: "font-app -left-[14px] [right:unset]",
            replacements: [
                {
                    from: "font-Roboto",
                    to: "font-app",
                    reason: "legacy font family token is not generated by Tailwind theme utilities",
                },
                {
                    from: "-left-14px",
                    to: "-left-[14px]",
                    reason: "negative numeric utility translated as a scale token instead of an arbitrary value",
                },
                {
                    from: "right-unset",
                    to: "[right:unset]",
                    reason: "unset CSS value should use an arbitrary property utility",
                },
            ],
        });

        expect(applyHighConfidenceFixesToClassList("rounded-8 text-12pt duration-400ms fill-currentcolor")).toEqual({
            nextValue: "rounded-[8px] text-[12pt] duration-[400ms] fill-current",
            replacements: [
                {
                    from: "rounded-8",
                    to: "rounded-[8px]",
                    reason: "rounded utility translated as a scale token instead of an arbitrary value",
                },
                {
                    from: "text-12pt",
                    to: "text-[12pt]",
                    reason: "numeric utility translated as a scale token instead of an arbitrary value",
                },
                {
                    from: "duration-400ms",
                    to: "duration-[400ms]",
                    reason: "numeric utility translated as a scale token instead of an arbitrary value",
                },
                {
                    from: "fill-currentcolor",
                    to: "fill-current",
                    reason: "currentcolor should be the Tailwind current color utility",
                },
            ],
        });
    });
});
