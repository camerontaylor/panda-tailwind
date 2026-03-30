import { describe, expect, it } from "vitest";
import { Project, Node, SyntaxKind } from "ts-morph";

import {
	findCssCalls,
	findCvaCalls,
	isConditionKey,
	isCssSelector,
	processCssCall,
	processCvaCall,
	processObjectLiteral,
	analyzeImports,
	removeCssObjectTypes,
} from "../../../scripts/panda-to-tailwind-codemod";

/**
 * Helper: create a ts-morph SourceFile from inline code.
 */
function createSourceFile(code: string) {
	const project = new Project({ useInMemoryFileSystem: true });
	return project.createSourceFile("test.ts", code);
}

/**
 * Helper: find the first ObjectLiteralExpression in code.
 */
function firstObjectLiteral(code: string) {
	const sf = createSourceFile(code);
	const obj = sf.getFirstDescendantByKind(SyntaxKind.ObjectLiteralExpression);
	if (!obj) throw new Error("No ObjectLiteralExpression found");
	return { obj, sf };
}

describe("isConditionKey", () => {
	it("returns true for known conditions", () => {
		expect(isConditionKey("_hover")).toBe(true);
		expect(isConditionKey("_disabled")).toBe(true);
		expect(isConditionKey("_focusVisible")).toBe(true);
	});

	it("returns false for non-condition keys", () => {
		expect(isConditionKey("display")).toBe(false);
		expect(isConditionKey("_unknownCondition")).toBe(false);
		expect(isConditionKey("padding")).toBe(false);
	});
});

describe("isCssSelector", () => {
	it("detects & selectors", () => {
		expect(isCssSelector("& .child")).toBe(true);
		expect(isCssSelector("&:hover")).toBe(true);
		expect(isCssSelector("&.active")).toBe(true);
	});

	it("detects class/id selectors", () => {
		expect(isCssSelector(".my-class")).toBe(true);
		expect(isCssSelector("#my-id")).toBe(true);
	});

	it("returns false for CSS properties", () => {
		expect(isCssSelector("display")).toBe(false);
		expect(isCssSelector("backgroundColor")).toBe(false);
	});
});

describe("processObjectLiteral", () => {
	it("Pattern A: converts simple css properties to Tailwind classes", () => {
		const { obj, sf } = firstObjectLiteral(`const x = { display: "flex", position: "relative" }`);
		const result = processObjectLiteral(obj, "", sf);
		expect(result.classes).toContain("flex");
		expect(result.classes).toContain("relative");
		expect(result.flags).toHaveLength(0);
	});

	it("Pattern G: prepends condition prefix for _hover", () => {
		const { obj, sf } = firstObjectLiteral(`const x = { _hover: { display: "flex" } }`);
		const result = processObjectLiteral(obj, "", sf);
		expect(result.classes).toContain("hover:flex");
		expect(result.flags).toHaveLength(0);
	});

	it("Pattern G: handles nested conditions _hover > _focus", () => {
		const { obj, sf } = firstObjectLiteral(`const x = { _hover: { _focus: { display: "flex" } } }`);
		const result = processObjectLiteral(obj, "", sf);
		expect(result.classes).toContain("hover:focus:flex");
	});

	it("Pattern E: flags spread elements", () => {
		const code = `const shared = {}; const x = { ...shared, display: "flex" }`;
		const sf = createSourceFile(code);
		// Get the second object literal (the one with spread)
		const objs = sf.getDescendantsOfKind(SyntaxKind.ObjectLiteralExpression);
		const obj = objs[1]; // { ...shared, display: "flex" }
		const result = processObjectLiteral(obj, "", sf);
		expect(result.flags.length).toBeGreaterThan(0);
		expect(result.flags[0].pattern).toBe("E");
	});

	it("Pattern F: flags variable references as values", () => {
		const code = `const myVar = "flex"; const x = { display: myVar }`;
		const sf = createSourceFile(code);
		const objs = sf.getDescendantsOfKind(SyntaxKind.ObjectLiteralExpression);
		const obj = objs[0];
		const result = processObjectLiteral(obj, "", sf);
		expect(result.flags.length).toBeGreaterThan(0);
		expect(result.flags[0].pattern).toBe("F");
	});

		it("Pattern H: converts descendant selectors to arbitrary variants", () => {
			const { obj, sf } = firstObjectLiteral(`const x = { "& .child": { display: "flex" } }`);
			const result = processObjectLiteral(obj, "", sf);
			// "& .child" descendant selectors are converted to Tailwind arbitrary variants [&_.child]
			expect(result.classes).toContain("[&_.child]:flex");
			expect(result.flags).toHaveLength(0);
		});
});

describe("findCssCalls", () => {
	it("finds css() calls", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css({ display: "flex" });
			const b = css({ padding: "4px" });
		`);
		const calls = findCssCalls(sf);
		expect(calls).toHaveLength(2);
		expect(calls[0].isRaw).toBe(false);
	});

	it("finds css.raw() calls", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css.raw({ display: "flex" });
		`);
		const calls = findCssCalls(sf);
		expect(calls).toHaveLength(1);
		expect(calls[0].isRaw).toBe(true);
	});
});

describe("processCssCall — Pattern A", () => {
	it("converts simple css({...}) to cn() with Tailwind classes", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css({ display: "flex", position: "relative" });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toMatch(/^cn\("/);
		expect(result!.replacement).toContain("flex");
		expect(result!.replacement).toContain("relative");
		expect(result!.flags).toHaveLength(0);
	});
});

describe("processCssCall — Pattern B", () => {
	it("merges multiple css({}, {}) arguments into one cn() call", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css({ display: "flex" }, { position: "relative" });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toMatch(/^cn\("/);
		expect(result!.replacement).toContain("flex");
		expect(result!.replacement).toContain("relative");
	});
});

describe("processCssCall — Pattern C", () => {
	it("converts css.raw({...}) to a string literal", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css.raw({ display: "flex", position: "relative" });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toMatch(/^"/);
		expect(result!.replacement).toMatch(/"$/);
		expect(result!.replacement).toContain("flex");
		expect(result!.replacement).toContain("relative");
	});
});

describe("processCssCall — Pattern G", () => {
	it("converts condition prefixes to Tailwind variants", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css({ _hover: { display: "flex" }, _disabled: { cursor: "not-allowed" } });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toContain("hover:flex");
		expect(result!.replacement).toContain("disabled:cursor-not-allowed");
	});
});

describe("processCssCall — Pattern D/E flagging", () => {
	it("flags spreads inside css()", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const shared = { display: "flex" };
			const a = css({ ...shared, padding: "4px" });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.flags.length).toBeGreaterThan(0);
		expect(result!.flags.some((f) => f.pattern === "E")).toBe(true);
	});
});

describe("processCssCall — Pattern H conversion", () => {
	it("converts descendant CSS selectors to arbitrary variants", () => {
		const sf = createSourceFile(`
			import { css } from "styled-system/css";
			const a = css({ "& .child": { display: "flex" }, display: "block" });
		`);
		const calls = findCssCalls(sf);
		const result = processCssCall(calls[0], sf);
		expect(result).not.toBeNull();
		// "& .child" → arbitrary variant, display: "block" → block
		expect(result!.replacement).toContain("[&_.child]:flex");
		expect(result!.replacement).toContain("block");
		expect(result!.flags.some((f) => f.pattern === "H")).toBe(false);
	});
});

describe("findCvaCalls", () => {
	it("finds cva() calls", () => {
		const sf = createSourceFile(`
			import { cva } from "styled-system/css";
			const btn = cva({ base: { display: "flex" }, variants: {} });
		`);
		const calls = findCvaCalls(sf);
		expect(calls).toHaveLength(1);
	});
});

describe("processCvaCall — cva() to tv()", () => {
	it("converts base styles to a class string", () => {
		const sf = createSourceFile(`
			import { cva } from "styled-system/css";
			const btn = cva({
				base: { display: "inline-flex", alignItems: "center" },
				variants: {
					size: {
						sm: { fontSize: "xs" },
						md: { fontSize: "sm" },
					},
				},
				defaultVariants: { size: "md" },
			});
		`);
		const calls = findCvaCalls(sf);
		const result = processCvaCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toContain("tv({");
		expect(result!.replacement).toContain('base:');
		expect(result!.replacement).toContain("inline-flex");
		expect(result!.replacement).toContain("items-center");
		// Variants
		expect(result!.replacement).toContain("size:");
		// defaultVariants preserved
		expect(result!.replacement).toContain("defaultVariants:");
	});

	it("converts condition prefixes inside cva base/variants", () => {
		const sf = createSourceFile(`
			import { cva } from "styled-system/css";
			const btn = cva({
				base: { _disabled: { cursor: "not-allowed", opacity: "0.5" } },
				variants: {
					variant: {
						primary: { _hover: { color: "white" } },
					},
				},
			});
		`);
		const calls = findCvaCalls(sf);
		const result = processCvaCall(calls[0], sf);
		expect(result).not.toBeNull();
		expect(result!.replacement).toContain("disabled:cursor-not-allowed");
		expect(result!.replacement).toContain("hover:");
	});
});

describe("analyzeImports", () => {
	it("detects css and cva imports from styled-system/css", () => {
		const sf = createSourceFile(`
			import { css, cva } from "styled-system/css";
		`);
		const info = analyzeImports(sf);
		expect(info.hasCss).toBe(true);
		expect(info.hasCva).toBe(true);
	});

	it("detects SystemStyleObject from styled-system/types", () => {
		const sf = createSourceFile(`
			import type { SystemStyleObject } from "styled-system/types";
		`);
		const info = analyzeImports(sf);
		expect(info.hasSystemStyleObject).toBe(true);
	});

	it("returns false for unrelated imports", () => {
		const sf = createSourceFile(`
			import { useState } from "react";
		`);
		const info = analyzeImports(sf);
		expect(info.hasCss).toBe(false);
		expect(info.hasCva).toBe(false);
	});
});

describe("removeCssObjectTypes — Pattern J", () => {
	it("removes CSSObject type alias referencing SystemStyleObject", () => {
		const sf = createSourceFile(`
			import type { SystemStyleObject } from "styled-system/types";
			export type CSSObject = SystemStyleObject & Record<string, any>;
			export const x: CSSObject = {};
		`);
		removeCssObjectTypes(sf);
		const text = sf.getFullText();
		expect(text).not.toContain("type CSSObject");
		// The variable type annotation should also be removed
		expect(text).not.toMatch(/:\s*CSSObject/);
	});
});
