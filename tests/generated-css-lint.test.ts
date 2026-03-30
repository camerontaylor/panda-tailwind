import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from 'vitest';

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

function runPnpm(args: string[]) {
	const result = spawnSync("pnpm", args, {
		cwd: repoRoot,
		encoding: "utf8",
	});

	return {
		error: result.error,
		output: [result.stdout, result.stderr].filter(Boolean).join("\n"),
		status: result.status,
	};
}

// TODO: Remove after PandaCSS migration complete. These tests run panda:codegen and
// check:panda-styled-system which no longer exist as PandaCSS is being removed.
describe.skip("generated stylesheet correctness lint", () => {
	it("passes the styled-system consumer audit", () => {
		const audit = runPnpm(["check:panda-styled-system"]);

		expect(audit.error).toBeUndefined();
		expect(audit.status, audit.output).toBe(0);
	});

	it(
		"passes biome correctness lint after panda codegen",
		() => {
			const codegen = runPnpm(["panda:codegen"]);
			expect(codegen.error).toBeUndefined();
			expect(codegen.status, codegen.output).toBe(0);
		},
		120_000,
	);
});
