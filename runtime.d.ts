export declare const COLOR_PROPERTIES: Set<string>;
export declare const FULL_CLASS_MAP: Record<string, Record<string, string>>;
export declare const PREFIX_MAP: Record<string, string>;
export declare const PROPERTY_ALIASES: Record<string, string>;

export declare function toTailwindClassName(property: string, value: unknown): string | false | undefined;

export declare function toTailwindRuntimeClassName(input: { key: string; prop: string; propKey: string; value: unknown }): string | false | undefined;
