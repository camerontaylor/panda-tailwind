import type { PandaPlugin, UtilityConfigureOptions } from "@pandacss/types";

import { toTailwindClassName } from "./name-generator";
export { toTailwindClassName };

type TailwindClassNameHook = (property: string, value: string) => string | false | undefined;
// eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents -- UtilityConfigureOptions is `any` when @pandacss/types is absent; intersection is intentional
type TailwindUtilityConfigureOptions = UtilityConfigureOptions & {
    toClassName?: TailwindClassNameHook;
};

type TailwindUtilityCreatedHookArgs = {
    configure: (options: TailwindUtilityConfigureOptions) => void;
};

/**
 * Panda CSS plugin that overrides atomic class name generation to produce
 * Tailwind-compatible class names.
 *
 * This enables:
 * - tailwind-merge to work with Panda's output out of the box
 * - Tailwind IDE extensions and tooling to recognize class names
 * - Zero-friction migration between Panda and Tailwind
 */
export function pandaTailwindPlugin(): PandaPlugin {
    return {
        hooks: {
            "utility:created"({ configure }: TailwindUtilityCreatedHookArgs) {
                configure({
                    toClassName: toTailwindClassName,
                });
            },
        },
        name: "panda-tailwind",
    };
}

const defaultPandaTailwindPlugin = pandaTailwindPlugin();

export default defaultPandaTailwindPlugin;
