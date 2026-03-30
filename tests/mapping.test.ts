import { afterEach, describe, expect, it, vi } from 'vitest';
import { toTailwindClassName } from "../src/index";
import { toTailwindRuntimeClassName } from "../runtime";

afterEach(() => {
	vi.restoreAllMocks();
});

describe("toTailwindClassName", () => {
	describe("display", () => {
		it("maps legacy -webkit-box to flex", () =>
			expect(toTailwindClassName("display", "-webkit-box")).toBe("flex"));
		it("maps legacy -ms-flexbox to flex", () =>
			expect(toTailwindClassName("display", "-ms-flexbox")).toBe("flex"));
		it("maps flex", () =>
			expect(toTailwindClassName("display", "flex")).toBe("flex"));
		it("maps inline-flex", () =>
			expect(toTailwindClassName("display", "inline-flex")).toBe(
				"inline-flex",
			));
		it("maps block", () =>
			expect(toTailwindClassName("display", "block")).toBe("block"));
		it("maps none to hidden", () =>
			expect(toTailwindClassName("display", "none")).toBe("hidden"));
		it("maps grid", () =>
			expect(toTailwindClassName("display", "grid")).toBe("grid"));
		it("maps contents", () =>
			expect(toTailwindClassName("display", "contents")).toBe("contents"));
		it("returns undefined for unknown display values", () =>
			expect(toTailwindClassName("display", "run-in")).toBe(undefined));
	});

	describe("position", () => {
		it("maps absolute", () =>
			expect(toTailwindClassName("position", "absolute")).toBe("absolute"));
		it("maps relative", () =>
			expect(toTailwindClassName("position", "relative")).toBe("relative"));
		it("maps fixed", () =>
			expect(toTailwindClassName("position", "fixed")).toBe("fixed"));
		it("maps sticky", () =>
			expect(toTailwindClassName("position", "sticky")).toBe("sticky"));
	});

	describe("visibility", () => {
		it("maps visible", () =>
			expect(toTailwindClassName("visibility", "visible")).toBe("visible"));
		it("maps hidden to invisible", () =>
			expect(toTailwindClassName("visibility", "hidden")).toBe("invisible"));
		it("maps collapse", () =>
			expect(toTailwindClassName("visibility", "collapse")).toBe("collapse"));
	});

	describe("padding (prefix map)", () => {
		it("maps p-4", () =>
			expect(toTailwindClassName("padding", "4")).toBe("p-4"));
		it("maps p-0", () =>
			expect(toTailwindClassName("padding", "0")).toBe("p-0"));
		it("maps p-auto", () =>
			expect(toTailwindClassName("padding", "auto")).toBe("p-auto"));
		it("maps p-px", () =>
			expect(toTailwindClassName("padding", "px")).toBe("p-px"));
		it("maps pt-4", () =>
			expect(toTailwindClassName("paddingTop", "4")).toBe("pt-4"));
		it("maps pr-4", () =>
			expect(toTailwindClassName("paddingRight", "4")).toBe("pr-4"));
		it("maps pb-4", () =>
			expect(toTailwindClassName("paddingBottom", "4")).toBe("pb-4"));
		it("maps pl-4", () =>
			expect(toTailwindClassName("paddingLeft", "4")).toBe("pl-4"));
		it("maps px-4 from paddingX", () =>
			expect(toTailwindClassName("paddingX", "4")).toBe("px-4"));
		it("maps py-4 from paddingY", () =>
			expect(toTailwindClassName("paddingY", "4")).toBe("py-4"));
		it("maps px-4 from paddingInline", () =>
			expect(toTailwindClassName("paddingInline", "4")).toBe("px-4"));
		it("maps shorthand p with numeric values", () =>
			expect(toTailwindClassName("p", 4)).toBe("p-4"));
		it("falls back for arbitrary padding values", () =>
			expect(toTailwindClassName("padding", "[9px 16px]")).toBeUndefined());
	});

	describe("margin", () => {
		it("maps m-4", () =>
			expect(toTailwindClassName("margin", "4")).toBe("m-4"));
		it("maps m-auto", () =>
			expect(toTailwindClassName("margin", "auto")).toBe("m-auto"));
		it("maps mt-4", () =>
			expect(toTailwindClassName("marginTop", "4")).toBe("mt-4"));
		it("maps mx-4 from marginX", () =>
			expect(toTailwindClassName("marginX", "4")).toBe("mx-4"));
		it("maps my-4 from marginY", () =>
			expect(toTailwindClassName("marginY", "4")).toBe("my-4"));
		it("maps -mt-4 negative values", () =>
			expect(toTailwindClassName("marginTop", "-4")).toBe("-mt-4"));
		it("maps shorthand mt with numeric values", () =>
			expect(toTailwindClassName("mt", 4)).toBe("mt-4"));
		it("falls back for arbitrary auto margins", () =>
			expect(toTailwindClassName("margin", "[0 auto]")).toBeUndefined());
	});

	describe("colors", () => {
		it("maps bg-blue-600", () =>
			expect(toTailwindClassName("backgroundColor", "blue.600")).toBe(
				"bg-blue-600",
			));
		it("maps text-gray-900", () =>
			expect(toTailwindClassName("color", "gray.900")).toBe("text-gray-900"));
		it("maps border-red-500", () =>
			expect(toTailwindClassName("borderColor", "red.500")).toBe(
				"border-red-500",
			));
		it("maps bg-white (no dot)", () =>
			expect(toTailwindClassName("backgroundColor", "white")).toBe("bg-white"));
		it("maps bg-transparent", () =>
			expect(toTailwindClassName("backgroundColor", "transparent")).toBe(
				"bg-transparent",
			));
		it("strips .DEFAULT from colors", () =>
			expect(toTailwindClassName("backgroundColor", "blue.DEFAULT")).toBe(
				"bg-blue",
			));
		it("maps fill-current", () =>
			expect(toTailwindClassName("fill", "current")).toBe("fill-current"));
		it("maps shorthand bg-c values", () =>
			expect(toTailwindClassName("bg-c", "blue.500")).toBe("bg-blue-500"));
		it("falls back for rgba background values", () =>
			expect(
				toTailwindClassName("background", "rgba(255, 255, 255, 0.12)"),
			).toBeUndefined());
	});

	describe("sizing", () => {
		it("maps w-4", () => expect(toTailwindClassName("width", "4")).toBe("w-4"));
		it("maps w-full", () =>
			expect(toTailwindClassName("width", "full")).toBe("w-full"));
		it("maps w-screen", () =>
			expect(toTailwindClassName("width", "screen")).toBe("w-screen"));
		it("falls back for w-1/2", () =>
			expect(toTailwindClassName("width", "1/2")).toBeUndefined());
		it("maps h-4", () =>
			expect(toTailwindClassName("height", "4")).toBe("h-4"));
		it("maps h-auto", () =>
			expect(toTailwindClassName("height", "auto")).toBe("h-auto"));
		it("maps max-w-lg", () =>
			expect(toTailwindClassName("maxWidth", "lg")).toBe("max-w-lg"));
		it("maps min-h-screen", () =>
			expect(toTailwindClassName("minHeight", "screen")).toBe("min-h-screen"));
	});

	describe("flexbox", () => {
		it("maps flex-row", () =>
			expect(toTailwindClassName("flexDirection", "row")).toBe("flex-row"));
		it("maps flex-col", () =>
			expect(toTailwindClassName("flexDirection", "column")).toBe("flex-col"));
		it("maps flex-col-reverse", () =>
			expect(toTailwindClassName("flexDirection", "column-reverse")).toBe(
				"flex-col-reverse",
			));
		it("maps flex-wrap", () =>
			expect(toTailwindClassName("flexWrap", "wrap")).toBe("flex-wrap"));
		it("maps flex-nowrap", () =>
			expect(toTailwindClassName("flexWrap", "nowrap")).toBe("flex-nowrap"));
		it("maps grow", () =>
			expect(toTailwindClassName("flexGrow", "1")).toBe("grow"));
		it("maps grow-0", () =>
			expect(toTailwindClassName("flexGrow", "0")).toBe("grow-0"));
		it("maps shrink-0", () =>
			expect(toTailwindClassName("flexShrink", "0")).toBe("shrink-0"));
		it("maps flex-1", () =>
			expect(toTailwindClassName("flex", "1")).toBe("flex-1"));
		it("maps flex-auto", () =>
			expect(toTailwindClassName("flex", "auto")).toBe("flex-auto"));
		it("maps flex-none", () =>
			expect(toTailwindClassName("flex", "none")).toBe("flex-none"));
		it("maps items-center", () =>
			expect(toTailwindClassName("alignItems", "center")).toBe("items-center"));
		it("maps items-start from flex-start", () =>
			expect(toTailwindClassName("alignItems", "flex-start")).toBe(
				"items-start",
			));
		it("maps justify-center", () =>
			expect(toTailwindClassName("justifyContent", "center")).toBe(
				"justify-center",
			));
		it("maps justify-between", () =>
			expect(toTailwindClassName("justifyContent", "space-between")).toBe(
				"justify-between",
			));
		it("maps shorthand d values", () =>
			expect(toTailwindClassName("d", "flex")).toBe("flex"));
		it("maps numeric flex values", () =>
			expect(toTailwindClassName("flex", 1)).toBe("flex-1"));
	});

	describe("border radius", () => {
		it("maps rounded-DEFAULT to rounded", () =>
			expect(toTailwindClassName("borderRadius", "DEFAULT")).toBe("rounded"));
		it("maps rounded-lg", () =>
			expect(toTailwindClassName("borderRadius", "lg")).toBe("rounded-lg"));
		it("maps rounded-full", () =>
			expect(toTailwindClassName("borderRadius", "full")).toBe("rounded-full"));
		it("maps rounded-none", () =>
			expect(toTailwindClassName("borderRadius", "none")).toBe("rounded-none"));
		it("maps rounded-tl-lg", () =>
			expect(toTailwindClassName("borderTopLeftRadius", "lg")).toBe(
				"rounded-tl-lg",
			));
	});

	describe("border width", () => {
		it("maps border none shorthand to border-none", () =>
			expect(toTailwindClassName("bd", "none")).toBe("border-none"));
		it("maps border (DEFAULT)", () =>
			expect(toTailwindClassName("borderWidth", "DEFAULT")).toBe("border"));
		it("maps border-0", () =>
			expect(toTailwindClassName("borderWidth", "0")).toBe("border-0"));
		it("maps border-2", () =>
			expect(toTailwindClassName("borderWidth", "2")).toBe("border-2"));
		it("maps border-t (DEFAULT)", () =>
			expect(toTailwindClassName("borderTopWidth", "DEFAULT")).toBe(
				"border-t",
			));
	});

	describe("typography", () => {
		it("maps text-sm", () =>
			expect(toTailwindClassName("fontSize", "sm")).toBe("text-sm"));
		it("maps text-lg", () =>
			expect(toTailwindClassName("fontSize", "lg")).toBe("text-lg"));
		it("maps text-2xl", () =>
			expect(toTailwindClassName("fontSize", "2xl")).toBe("text-2xl"));
		it("maps font-bold", () =>
			expect(toTailwindClassName("fontWeight", "bold")).toBe("font-bold"));
		it("maps font-semibold", () =>
			expect(toTailwindClassName("fontWeight", "semibold")).toBe(
				"font-semibold",
			));
		it("maps leading-tight", () =>
			expect(toTailwindClassName("lineHeight", "tight")).toBe("leading-tight"));
		it("maps tracking-wide", () =>
			expect(toTailwindClassName("letterSpacing", "wide")).toBe(
				"tracking-wide",
			));
		it("maps text-left", () =>
			expect(toTailwindClassName("textAlign", "left")).toBe("text-left"));
		it("maps text-center", () =>
			expect(toTailwindClassName("textAlign", "center")).toBe("text-center"));
		it("maps uppercase", () =>
			expect(toTailwindClassName("textTransform", "uppercase")).toBe(
				"uppercase",
			));
		it("maps italic", () =>
			expect(toTailwindClassName("fontStyle", "italic")).toBe("italic"));
		it("maps not-italic", () =>
			expect(toTailwindClassName("fontStyle", "normal")).toBe("not-italic"));
		it("maps underline", () =>
			expect(toTailwindClassName("textDecoration", "underline")).toBe(
				"underline",
			));
		it("maps no-underline from none", () =>
			expect(toTailwindClassName("textDecoration", "none")).toBe(
				"no-underline",
			));
	});

	describe("shadows", () => {
		it("maps shadow (DEFAULT)", () =>
			expect(toTailwindClassName("boxShadow", "DEFAULT")).toBe("shadow"));
		it("maps shadow-sm", () =>
			expect(toTailwindClassName("boxShadow", "sm")).toBe("shadow-sm"));
		it("maps shadow-lg", () =>
			expect(toTailwindClassName("boxShadow", "lg")).toBe("shadow-lg"));
		it("maps shadow-none", () =>
			expect(toTailwindClassName("boxShadow", "none")).toBe("shadow-none"));
	});

	describe("gap", () => {
		it("maps gap-4", () =>
			expect(toTailwindClassName("gap", "4")).toBe("gap-4"));
		it("maps gap-x-4", () =>
			expect(toTailwindClassName("gapX", "4")).toBe("gap-x-4"));
		it("maps gap-y-4", () =>
			expect(toTailwindClassName("gapY", "4")).toBe("gap-y-4"));
	});

	describe("z-index", () => {
		it("maps z-10", () =>
			expect(toTailwindClassName("zIndex", "10")).toBe("z-10"));
		it("maps z-auto", () =>
			expect(toTailwindClassName("zIndex", "auto")).toBe("z-auto"));
	});

	describe("opacity", () => {
		it("maps opacity-50", () =>
			expect(toTailwindClassName("opacity", "50")).toBe("opacity-50"));
		it("maps opacity-0", () =>
			expect(toTailwindClassName("opacity", "0")).toBe("opacity-0"));
	});

	describe("grid", () => {
		it("maps grid-cols-3", () =>
			expect(toTailwindClassName("gridTemplateColumns", "3")).toBe(
				"grid-cols-3",
			));
		it("maps grid-rows-2", () =>
			expect(toTailwindClassName("gridTemplateRows", "2")).toBe("grid-rows-2"));
		it("maps col-span-2", () =>
			expect(toTailwindClassName("gridColumn", "span-2")).toBe("col-span-2"));
		it("maps grid-flow-col", () =>
			expect(toTailwindClassName("gridAutoFlow", "column")).toBe(
				"grid-flow-col",
			));
		it("maps grid-flow-row", () =>
			expect(toTailwindClassName("gridAutoFlow", "row")).toBe("grid-flow-row"));
	});

	describe("cursor", () => {
		it("maps cursor-pointer", () =>
			expect(toTailwindClassName("cursor", "pointer")).toBe("cursor-pointer"));
		it("maps cursor-not-allowed", () =>
			expect(toTailwindClassName("cursor", "not-allowed")).toBe(
				"cursor-not-allowed",
			));
		it("maps cursor-default", () =>
			expect(toTailwindClassName("cursor", "default")).toBe("cursor-default"));
	});

	describe("overflow", () => {
		it("maps overflow-hidden", () =>
			expect(toTailwindClassName("overflow", "hidden")).toBe(
				"overflow-hidden",
			));
		it("maps overflow-auto", () =>
			expect(toTailwindClassName("overflow", "auto")).toBe("overflow-auto"));
		it("maps overflow-x-scroll", () =>
			expect(toTailwindClassName("overflowX", "scroll")).toBe(
				"overflow-x-scroll",
			));
	});

	describe("misc", () => {
		it("maps select-none", () =>
			expect(toTailwindClassName("userSelect", "none")).toBe("select-none"));
		it("maps object-cover", () =>
			expect(toTailwindClassName("objectFit", "cover")).toBe("object-cover"));
		it("maps box-border", () =>
			expect(toTailwindClassName("boxSizing", "border-box")).toBe(
				"box-border",
			));
		it("maps isolate", () =>
			expect(toTailwindClassName("isolation", "isolate")).toBe("isolate"));
		it("maps aspect-square", () =>
			expect(toTailwindClassName("aspectRatio", "square")).toBe(
				"aspect-square",
			));
		it("maps aspect-video", () =>
			expect(toTailwindClassName("aspectRatio", "video")).toBe("aspect-video"));
	});

	describe("unknown properties", () => {
		it("returns false for invalid custom properties", () => {
			const consoleError = vi
				.spyOn(console, "error")
				.mockImplementation(() => {});

			expect(toTailwindClassName("unknownProp", "someValue")).toBe(false);
			expect(consoleError).toHaveBeenCalled();
		});

		it("returns false for invalid standard property values", () => {
			const consoleError = vi
				.spyOn(console, "error")
				.mockImplementation(() => {});

			expect(toTailwindClassName("display", "unknown-display-value")).toBe(
				false,
			);
			expect(consoleError).toHaveBeenCalled();
		});

		it("keeps Panda passthrough utilities on the undefined fallback path", () =>
			expect(toTailwindClassName("truncate", true)).toBeUndefined());
	});

	describe("runtime mapping", () => {
		it("maps canonical Panda runtime keys", () =>
			expect(
				toTailwindRuntimeClassName({
					key: "display",
					prop: "display",
					propKey: "d",
					value: "flex",
				}),
			).toBe("flex"));

		it("maps shorthand runtime values", () =>
			expect(
				toTailwindRuntimeClassName({
					key: "padding",
					prop: "p",
					propKey: "p",
					value: 4,
				}),
			).toBe("p-4"));

		it("falls back for arbitrary shadow values", () =>
			expect(
				toTailwindRuntimeClassName({
					key: "boxShadow",
					prop: "boxShadow",
					propKey: "shadow",
					value: "[0 0 0 3px rgba(13,113,139,.1)]",
				}),
			).toBeUndefined());

		it("returns false for invalid runtime declarations", () => {
			const consoleError = vi
				.spyOn(console, "error")
				.mockImplementation(() => {});

			expect(
				toTailwindRuntimeClassName({
					key: "loaded",
					prop: "loaded",
					propKey: "loaded",
					value: true,
				}),
			).toBe(false);
			expect(consoleError).toHaveBeenCalled();
			expect(consoleError.mock.calls[0]?.[0]).toContain(
				"Reason: Unknown property",
			);
			expect(consoleError.mock.calls[0]?.[0]).toMatch(
				/Source: .*mapping\.test\.(?:ts|js):\d+:\d+/,
			);
		});
	});
});
