/**
 * Properties where the Tailwind class name is entirely determined by the value.
 * e.g. display: flex → 'flex', display: none → 'hidden'
 *
 * Keys are panda utility property names (camelCase, as defined in utilities config).
 */
export const FULL_CLASS_MAP: Record<string, Record<string, string>> = {
    alignContent: {
        baseline: "content-baseline",
        center: "content-center",
        end: "content-end",
        "flex-end": "content-end",
        "flex-start": "content-start",
        normal: "content-normal",
        "space-around": "content-around",
        "space-between": "content-between",
        "space-evenly": "content-evenly",
        start: "content-start",
        stretch: "content-stretch",
    },

    alignItems: {
        baseline: "items-baseline",
        center: "items-center",
        end: "items-end",
        "flex-end": "items-end",
        "flex-start": "items-start",
        start: "items-start",
        stretch: "items-stretch",
    },

    alignSelf: {
        auto: "self-auto",
        baseline: "self-baseline",
        center: "self-center",
        end: "self-end",
        "flex-end": "self-end",
        "flex-start": "self-start",
        start: "self-start",
        stretch: "self-stretch",
    },

    appearance: {
        auto: "appearance-auto",
        none: "appearance-none",
    },

    backgroundAttachment: {
        fixed: "bg-fixed",
        local: "bg-local",
        scroll: "bg-scroll",
    },

    backgroundBlendMode: {
        color: "bg-blend-color",
        "color-burn": "bg-blend-color-burn",
        "color-dodge": "bg-blend-color-dodge",
        darken: "bg-blend-darken",
        difference: "bg-blend-difference",
        exclusion: "bg-blend-exclusion",
        "hard-light": "bg-blend-hard-light",
        hue: "bg-blend-hue",
        lighten: "bg-blend-lighten",
        luminosity: "bg-blend-luminosity",
        multiply: "bg-blend-multiply",
        normal: "bg-blend-normal",
        overlay: "bg-blend-overlay",
        saturation: "bg-blend-saturation",
        screen: "bg-blend-screen",
        "soft-light": "bg-blend-soft-light",
    },

    backgroundClip: {
        "border-box": "bg-clip-border",
        "content-box": "bg-clip-content",
        "padding-box": "bg-clip-padding",
        text: "bg-clip-text",
    },

    backgroundOrigin: {
        "border-box": "bg-origin-border",
        "content-box": "bg-origin-content",
        "padding-box": "bg-origin-padding",
    },

    backgroundPosition: {
        bottom: "bg-bottom",
        center: "bg-center",
        left: "bg-left",
        "left bottom": "bg-left-bottom",
        "left top": "bg-left-top",
        right: "bg-right",
        "right bottom": "bg-right-bottom",
        "right top": "bg-right-top",
        top: "bg-top",
    },

    backgroundRepeat: {
        "no-repeat": "bg-no-repeat",
        repeat: "bg-repeat",
        "repeat-x": "bg-repeat-x",
        "repeat-y": "bg-repeat-y",
        round: "bg-repeat-round",
        space: "bg-repeat-space",
    },

    backgroundSize: {
        auto: "bg-auto",
        contain: "bg-contain",
        cover: "bg-cover",
    },

    borderCollapse: {
        collapse: "border-collapse",
        separate: "border-separate",
    },

    border: {
        none: "border-none",
    },

    borderStyle: {
        dashed: "border-dashed",
        dotted: "border-dotted",
        double: "border-double",
        hidden: "border-hidden",
        none: "border-none",
        solid: "border-solid",
    },

    boxSizing: {
        "border-box": "box-border",
        "content-box": "box-content",
    },

    captionSide: {
        bottom: "caption-bottom",
        top: "caption-top",
    },

    clear: {
        both: "clear-both",
        end: "clear-end",
        left: "clear-left",
        none: "clear-none",
        right: "clear-right",
        start: "clear-start",
    },

    cursor: {
        auto: "cursor-auto",
        "col-resize": "cursor-col-resize",
        crosshair: "cursor-crosshair",
        default: "cursor-default",
        "e-resize": "cursor-e-resize",
        "ew-resize": "cursor-ew-resize",
        grab: "cursor-grab",
        grabbing: "cursor-grabbing",
        help: "cursor-help",
        move: "cursor-move",
        "n-resize": "cursor-n-resize",
        "ne-resize": "cursor-ne-resize",
        "nesw-resize": "cursor-nesw-resize",
        none: "cursor-none",
        "not-allowed": "cursor-not-allowed",
        "ns-resize": "cursor-ns-resize",
        "nw-resize": "cursor-nw-resize",
        "nwse-resize": "cursor-nwse-resize",
        pointer: "cursor-pointer",
        progress: "cursor-progress",
        "row-resize": "cursor-row-resize",
        "s-resize": "cursor-s-resize",
        "se-resize": "cursor-se-resize",
        "sw-resize": "cursor-sw-resize",
        text: "cursor-text",
        "w-resize": "cursor-w-resize",
        wait: "cursor-wait",
        "zoom-in": "cursor-zoom-in",
        "zoom-out": "cursor-zoom-out",
    },

    display: {
        "-ms-flexbox": "flex",
        "-ms-inline-flexbox": "inline-flex",
        "-webkit-box": "flex",
        "-webkit-inline-box": "inline-flex",
        block: "block",
        contents: "contents",
        flex: "flex",
        "flow-root": "flow-root",
        grid: "grid",
        inline: "inline",
        "inline-block": "inline-block",
        "inline-flex": "inline-flex",
        "inline-grid": "inline-grid",
        "inline-table": "inline-table",
        "list-item": "list-item",
        none: "hidden",
        table: "table",
        "table-caption": "table-caption",
        "table-cell": "table-cell",
        "table-column": "table-column",
        "table-column-group": "table-column-group",
        "table-footer-group": "table-footer-group",
        "table-header-group": "table-header-group",
        "table-row": "table-row",
        "table-row-group": "table-row-group",
    },

    flexDirection: {
        column: "flex-col",
        "column-reverse": "flex-col-reverse",
        row: "flex-row",
        "row-reverse": "flex-row-reverse",
    },

    flexGrow: {
        "0": "grow-0",
        "1": "grow",
    },

    flexShrink: {
        "0": "shrink-0",
        "1": "shrink",
    },

    flexWrap: {
        nowrap: "flex-nowrap",
        wrap: "flex-wrap",
        "wrap-reverse": "flex-wrap-reverse",
    },

    float: {
        end: "float-end",
        left: "float-left",
        none: "float-none",
        right: "float-right",
        start: "float-start",
    },

    fontStyle: {
        italic: "italic",
        normal: "not-italic",
    },

    fontVariantNumeric: {
        "diagonal-fractions": "diagonal-fractions",
        "lining-nums": "lining-nums",
        normal: "normal-nums",
        "oldstyle-nums": "oldstyle-nums",
        ordinal: "ordinal",
        "proportional-nums": "proportional-nums",
        "slashed-zero": "slashed-zero",
        "stacked-fractions": "stacked-fractions",
        "tabular-nums": "tabular-nums",
    },

    gridAutoFlow: {
        column: "grid-flow-col",
        "column dense": "grid-flow-col-dense",
        dense: "grid-flow-dense",
        row: "grid-flow-row",
        "row dense": "grid-flow-row-dense",
    },

    isolation: {
        auto: "isolation-auto",
        isolate: "isolate",
    },

    justifyContent: {
        center: "justify-center",
        end: "justify-end",
        "flex-end": "justify-end",
        "flex-start": "justify-start",
        left: "justify-start",
        normal: "justify-normal",
        right: "justify-end",
        "space-around": "justify-around",
        "space-between": "justify-between",
        "space-evenly": "justify-evenly",
        start: "justify-start",
        stretch: "justify-stretch",
    },

    justifyItems: {
        baseline: "justify-items-baseline",
        center: "justify-items-center",
        end: "justify-items-end",
        start: "justify-items-start",
        stretch: "justify-items-stretch",
    },

    justifySelf: {
        auto: "justify-self-auto",
        center: "justify-self-center",
        end: "justify-self-end",
        start: "justify-self-start",
        stretch: "justify-self-stretch",
    },

    listStylePosition: {
        inside: "list-inside",
        outside: "list-outside",
    },

    listStyleType: {
        decimal: "list-decimal",
        disc: "list-disc",
        none: "list-none",
    },

    mixBlendMode: {
        color: "mix-blend-color",
        "color-burn": "mix-blend-color-burn",
        "color-dodge": "mix-blend-color-dodge",
        darken: "mix-blend-darken",
        difference: "mix-blend-difference",
        exclusion: "mix-blend-exclusion",
        "hard-light": "mix-blend-hard-light",
        hue: "mix-blend-hue",
        lighten: "mix-blend-lighten",
        luminosity: "mix-blend-luminosity",
        multiply: "mix-blend-multiply",
        normal: "mix-blend-normal",
        overlay: "mix-blend-overlay",
        "plus-darker": "mix-blend-plus-darker",
        "plus-lighter": "mix-blend-plus-lighter",
        saturation: "mix-blend-saturation",
        screen: "mix-blend-screen",
        "soft-light": "mix-blend-soft-light",
    },

    objectFit: {
        contain: "object-contain",
        cover: "object-cover",
        fill: "object-fill",
        none: "object-none",
        "scale-down": "object-scale-down",
    },

    objectPosition: {
        bottom: "object-bottom",
        center: "object-center",
        left: "object-left",
        "left-bottom": "object-left-bottom",
        "left-top": "object-left-top",
        right: "object-right",
        "right-bottom": "object-right-bottom",
        "right-top": "object-right-top",
        top: "object-top",
    },

    outlineStyle: {
        dashed: "outline-dashed",
        dotted: "outline-dotted",
        double: "outline-double",
        none: "outline-none",
        solid: "outline",
    },

    overflow: {
        auto: "overflow-auto",
        clip: "overflow-clip",
        hidden: "overflow-hidden",
        scroll: "overflow-scroll",
        visible: "overflow-visible",
    },

    overflowWrap: {
        anywhere: "break-anywhere",
        "break-word": "break-words",
        normal: "break-normal",
    },

    overflowX: {
        auto: "overflow-x-auto",
        clip: "overflow-x-clip",
        hidden: "overflow-x-hidden",
        scroll: "overflow-x-scroll",
        visible: "overflow-x-visible",
    },

    overflowY: {
        auto: "overflow-y-auto",
        clip: "overflow-y-clip",
        hidden: "overflow-y-hidden",
        scroll: "overflow-y-scroll",
        visible: "overflow-y-visible",
    },

    overscrollBehavior: {
        auto: "overscroll-auto",
        contain: "overscroll-contain",
        none: "overscroll-none",
    },

    overscrollBehaviorX: {
        auto: "overscroll-x-auto",
        contain: "overscroll-x-contain",
        none: "overscroll-x-none",
    },

    overscrollBehaviorY: {
        auto: "overscroll-y-auto",
        contain: "overscroll-y-contain",
        none: "overscroll-y-none",
    },

    placeContent: {
        baseline: "place-content-baseline",
        center: "place-content-center",
        end: "place-content-end",
        "space-around": "place-content-around",
        "space-between": "place-content-between",
        "space-evenly": "place-content-evenly",
        start: "place-content-start",
        stretch: "place-content-stretch",
    },

    placeItems: {
        baseline: "place-items-baseline",
        center: "place-items-center",
        end: "place-items-end",
        start: "place-items-start",
        stretch: "place-items-stretch",
    },

    placeSelf: {
        auto: "place-self-auto",
        center: "place-self-center",
        end: "place-self-end",
        start: "place-self-start",
        stretch: "place-self-stretch",
    },

    pointerEvents: {
        auto: "pointer-events-auto",
        none: "pointer-events-none",
    },

    position: {
        absolute: "absolute",
        fixed: "fixed",
        relative: "relative",
        static: "static",
        sticky: "sticky",
    },

    resize: {
        both: "resize",
        horizontal: "resize-x",
        none: "resize-none",
        vertical: "resize-y",
    },

    scrollBehavior: {
        auto: "scroll-auto",
        smooth: "scroll-smooth",
    },

    tableLayout: {
        auto: "table-auto",
        fixed: "table-fixed",
    },

    textAlign: {
        center: "text-center",
        end: "text-end",
        justify: "text-justify",
        left: "text-left",
        right: "text-right",
        start: "text-start",
    },

    textDecoration: {
        "line-through": "line-through",
        none: "no-underline",
        overline: "overline",
        underline: "underline",
    },

    textDecorationLine: {
        "line-through": "line-through",
        none: "no-underline",
        overline: "overline",
        underline: "underline",
    },

    textOverflow: {
        clip: "text-clip",
        ellipsis: "text-ellipsis",
    },

    textTransform: {
        capitalize: "capitalize",
        lowercase: "lowercase",
        none: "normal-case",
        uppercase: "uppercase",
    },

    touchAction: {
        auto: "touch-auto",
        manipulation: "touch-manipulation",
        none: "touch-none",
        "pan-down": "touch-pan-down",
        "pan-left": "touch-pan-left",
        "pan-right": "touch-pan-right",
        "pan-up": "touch-pan-up",
        "pan-x": "touch-pan-x",
        "pan-y": "touch-pan-y",
        "pinch-zoom": "touch-pinch-zoom",
    },

    transitionTimingFunction: {
        // Tailwind's named token values
        in: "ease-in",
        "in-out": "ease-in-out",
        linear: "ease-linear",
        out: "ease-out",
    },

    userSelect: {
        all: "select-all",
        auto: "select-auto",
        none: "select-none",
        text: "select-text",
    },

    verticalAlign: {
        baseline: "align-baseline",
        bottom: "align-bottom",
        middle: "align-middle",
        sub: "align-sub",
        super: "align-super",
        "text-bottom": "align-text-bottom",
        "text-top": "align-text-top",
        top: "align-top",
    },

    visibility: {
        collapse: "collapse",
        hidden: "invisible",
        visible: "visible",
    },

    whiteSpace: {
        "break-spaces": "whitespace-break-spaces",
        normal: "whitespace-normal",
        nowrap: "whitespace-nowrap",
        pre: "whitespace-pre",
        "pre-line": "whitespace-pre-line",
        "pre-wrap": "whitespace-pre-wrap",
    },

    wordBreak: {
        "break-all": "break-all",
        "break-word": "break-words",
        "keep-all": "break-keep",
        normal: "break-normal",
    },
};

/**
 * Properties where the Tailwind class = prefix + '-' + value.
 * e.g. padding: '4' → 'p-4', backgroundColor: 'blue.600' → 'bg-blue-600'
 *
 * Special handling:
 * - value 'DEFAULT' → return just the prefix (e.g. borderWidth: 'DEFAULT' → 'border')
 * - color values: dots converted to dashes (e.g. 'blue.600' → 'blue-600')
 */
export const PREFIX_MAP: Record<string, string> = {
    accentColor: "accent",
    // Aspect ratio
    aspectRatio: "aspect",
    backdropBlur: "backdrop-blur",
    backdropBrightness: "backdrop-brightness",
    backdropContrast: "backdrop-contrast",
    backdropGrayscale: "backdrop-grayscale",
    backdropHueRotate: "backdrop-hue-rotate",
    backdropInvert: "backdrop-invert",
    backdropOpacity: "backdrop-opacity",
    backdropSaturate: "backdrop-saturate",
    backdropSepia: "backdrop-sepia",

    background: "bg",
    backgroundColor: "bg",
    // Filters
    blur: "blur",
    borderBlockColor: "border-y",
    borderBlockWidth: "border-y",
    borderBottomColor: "border-b",
    borderBottomLeftRadius: "rounded-bl",
    borderBottomRadius: "rounded-b",
    borderBottomRightRadius: "rounded-br",
    borderBottomWidth: "border-b",
    borderColor: "border",

    borderEndEndRadius: "rounded-ee",
    borderEndStartRadius: "rounded-es",
    borderInlineColor: "border-x",
    borderInlineEndColor: "border-e",
    borderInlineEndWidth: "border-e",

    borderInlineStartColor: "border-s",
    borderInlineStartWidth: "border-s",

    borderInlineWidth: "border-x",
    borderLeftColor: "border-l",
    borderLeftRadius: "rounded-l",
    borderLeftWidth: "border-l",
    // Border radius
    borderRadius: "rounded",
    borderRightColor: "border-r",
    borderRightRadius: "rounded-r",

    borderRightWidth: "border-r",
    borderStartEndRadius: "rounded-se",
    borderStartStartRadius: "rounded-ss",
    borderTopColor: "border-t",
    borderTopLeftRadius: "rounded-tl",
    borderTopRadius: "rounded-t",
    borderTopRightRadius: "rounded-tr",
    borderTopWidth: "border-t",
    // Border width
    borderWidth: "border",
    bottom: "bottom",
    // Shadows
    boxShadow: "shadow",
    brightness: "brightness",
    caretColor: "caret",

    // Colors
    color: "text",

    columnGap: "gap-x",

    columns: "columns",
    // Content
    content: "content",
    contrast: "contrast",

    dropShadow: "drop-shadow",
    end: "end",
    fill: "fill",
    // Flex
    flex: "flex",
    flexBasis: "basis",
    fontFamily: "font",
    // Typography
    fontSize: "text",
    fontWeight: "font",
    gap: "gap",
    gapX: "gap-x",
    gapY: "gap-y",

    grayscale: "grayscale",
    gridAutoColumns: "auto-cols",
    gridAutoRows: "auto-rows",
    gridColumn: "col",
    gridColumnEnd: "col-end",
    gridColumnStart: "col-start",
    gridRow: "row",
    gridRowEnd: "row-end",
    gridRowStart: "row-start",
    // Grid
    gridTemplateColumns: "grid-cols",
    gridTemplateRows: "grid-rows",
    height: "h",
    hueRotate: "hue-rotate",
    inset: "inset",
    insetBlock: "inset-y",
    insetInline: "inset-x",
    insetInlineEnd: "end",
    insetInlineStart: "start",
    insetX: "inset-x",
    insetY: "inset-y",

    invert: "invert",
    left: "left",
    letterSpacing: "tracking",
    lineClamp: "line-clamp",
    lineHeight: "leading",
    margin: "m",
    marginBlock: "my",
    marginBottom: "mb",
    marginInline: "mx",
    marginInlineEnd: "me",
    marginInlineStart: "ms",
    marginLeft: "ml",
    marginRight: "mr",

    marginTop: "mt",
    marginX: "mx",
    marginY: "my",
    maxHeight: "max-h",
    maxWidth: "max-w",
    minHeight: "min-h",
    minWidth: "min-w",
    // Opacity
    opacity: "opacity",
    order: "order",

    outlineColor: "outline",
    outlineOffset: "outline-offset",

    // Outline
    outlineWidth: "outline",
    // Spacing
    padding: "p",
    paddingBlock: "py",
    paddingBottom: "pb",
    paddingInline: "px",
    paddingInlineEnd: "pe",
    paddingInlineStart: "ps",
    paddingLeft: "pl",
    paddingRight: "pr",

    paddingTop: "pt",
    paddingX: "px",
    paddingY: "py",

    right: "right",
    ringColor: "ring",

    ringOffsetColor: "ring-offset",
    ringOffsetWidth: "ring-offset",
    // Ring
    ringWidth: "ring",

    rotate: "rotate",
    rowGap: "gap-y",
    saturate: "saturate",
    // Transforms
    scale: "scale",
    scaleX: "scale-x",
    scaleY: "scale-y",
    // Scroll
    scrollMargin: "scroll-m",
    scrollMarginBottom: "scroll-mb",
    scrollMarginLeft: "scroll-ml",

    scrollMarginRight: "scroll-mr",
    scrollMarginTop: "scroll-mt",
    scrollMarginX: "scroll-mx",
    scrollMarginY: "scroll-my",
    scrollPadding: "scroll-p",
    scrollPaddingBottom: "scroll-pb",
    scrollPaddingLeft: "scroll-pl",
    scrollPaddingRight: "scroll-pr",
    scrollPaddingTop: "scroll-pt",
    scrollPaddingX: "scroll-px",
    scrollPaddingY: "scroll-py",
    sepia: "sepia",
    size: "size",
    skewX: "skew-x",

    skewY: "skew-y",
    spaceX: "space-x",
    spaceY: "space-y",
    start: "start",
    stroke: "stroke",
    // Stroke
    strokeWidth: "stroke",
    textDecorationColor: "decoration",
    textDecorationThickness: "decoration",
    textIndent: "indent",
    textShadow: "text-shadow",
    textUnderlineOffset: "underline-offset",
    // Position
    top: "top",
    transformOrigin: "origin",
    transitionDelay: "delay",
    transitionDuration: "duration",
    // Transition
    transitionProperty: "transition",
    translateX: "translate-x",

    translateY: "translate-y",

    // Sizing
    width: "w",

    // Z-index
    zIndex: "z",
};

/**
 * Properties whose values use panda's dot-notation for token paths
 * that need to be converted to Tailwind's dash-notation.
 * e.g. 'blue.600' → 'blue-600'
 */
export const COLOR_PROPERTIES = new Set([
    "color",
    "backgroundColor",
    "background",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
    "borderInlineColor",
    "borderBlockColor",
    "borderInlineStartColor",
    "borderInlineEndColor",
    "outlineColor",
    "ringColor",
    "ringOffsetColor",
    "textDecorationColor",
    "caretColor",
    "accentColor",
    "fill",
    "stroke",
]);
