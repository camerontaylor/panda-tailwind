import { readFile } from "node:fs/promises";
import { describe, expect, it } from 'vitest';

const expectedRuntimeShim = `/**
 * TypeScript shim for local imports and editor navigation.
 * The executable source of truth lives in \`runtime.mjs\` because package exports
 * point at that file directly. Keep logic changes in \`runtime.mjs\` and update
 * this shim only if the runtime export surface changes.
 */
export { COLOR_PROPERTIES, FULL_CLASS_MAP, PREFIX_MAP, PROPERTY_ALIASES, toTailwindClassName, toTailwindRuntimeClassName } from "./runtime.mjs";
`;

function normalizeIndentation(value: string): string {
	return value.replace(/\t/g, "  ");
}

describe("runtime.ts shim", () => {
	it("stays a documented re-export shim over runtime.mjs", async () => {
		const runtimeShim = await readFile(
			new URL("../runtime.ts", import.meta.url),
			"utf8",
		);

		expect(normalizeIndentation(runtimeShim)).toBe(expectedRuntimeShim);
	});
});
