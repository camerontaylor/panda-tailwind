# CSS Properties → Tailwind CSS v4 Mapping Reference

> **Tailwind v4 key changes**: Dynamic spacing values (every multiple of `--spacing` is valid), CSS-first config via `@theme`, `bg-gradient-*` renamed to `bg-linear-*`, shadow scale shifted, native cascade layers, arbitrary value syntax `[value]`, and arbitrary property syntax `[property:value]`.
>
> **Notation**: `{value}` = dynamic/theme-driven value. `[value]` = arbitrary value syntax. `*` = any valid token.

---

## Layout

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `display: block` | `block` | |
| `display: inline` | `inline` | |
| `display: inline-block` | `inline-block` | |
| `display: flex` | `flex` | |
| `display: inline-flex` | `inline-flex` | |
| `display: grid` | `grid` | |
| `display: inline-grid` | `inline-grid` | |
| `display: contents` | `contents` | |
| `display: table` | `table` | |
| `display: table-row` | `table-row` | |
| `display: table-cell` | `table-cell` | |
| `display: table-caption` | `table-caption` | |
| `display: table-column` | `table-column` | |
| `display: table-column-group` | `table-column-group` | |
| `display: table-footer-group` | `table-footer-group` | |
| `display: table-header-group` | `table-header-group` | |
| `display: table-row-group` | `table-row-group` | |
| `display: list-item` | `list-item` | |
| `display: flow-root` | `flow-root` | |
| `display: none` | `hidden` | |
| `box-sizing: border-box` | `box-border` | |
| `box-sizing: content-box` | `box-content` | |
| `float: left` | `float-left` | |
| `float: right` | `float-right` | |
| `float: none` | `float-none` | |
| `float: inline-start` | `float-start` | Logical property |
| `float: inline-end` | `float-end` | Logical property |
| `clear: left` | `clear-left` | |
| `clear: right` | `clear-right` | |
| `clear: both` | `clear-both` | |
| `clear: none` | `clear-none` | |
| `clear: inline-start` | `clear-start` | Logical property |
| `clear: inline-end` | `clear-end` | Logical property |
| `isolation: isolate` | `isolate` | |
| `isolation: auto` | `isolation-auto` | |
| `object-fit: contain` | `object-contain` | |
| `object-fit: cover` | `object-cover` | |
| `object-fit: fill` | `object-fill` | |
| `object-fit: none` | `object-none` | |
| `object-fit: scale-down` | `object-scale-down` | |
| `object-position: *` | `object-{position}` | e.g. `object-center`, `object-top`, `object-left-top`, `object-[25%_75%]` |
| `overflow: auto` | `overflow-auto` | |
| `overflow: hidden` | `overflow-hidden` | |
| `overflow: clip` | `overflow-clip` | |
| `overflow: visible` | `overflow-visible` | |
| `overflow: scroll` | `overflow-scroll` | |
| `overflow-x: *` | `overflow-x-{value}` | e.g. `overflow-x-auto`, `overflow-x-hidden` |
| `overflow-y: *` | `overflow-y-{value}` | e.g. `overflow-y-auto`, `overflow-y-scroll` |
| `overscroll-behavior: auto` | `overscroll-auto` | |
| `overscroll-behavior: contain` | `overscroll-contain` | |
| `overscroll-behavior: none` | `overscroll-none` | |
| `overscroll-behavior-x: *` | `overscroll-x-{value}` | |
| `overscroll-behavior-y: *` | `overscroll-y-{value}` | |
| `position: static` | `static` | |
| `position: fixed` | `fixed` | |
| `position: absolute` | `absolute` | |
| `position: relative` | `relative` | |
| `position: sticky` | `sticky` | |
| `visibility: visible` | `visible` | |
| `visibility: hidden` | `invisible` | |
| `visibility: collapse` | `collapse` | |
| `z-index: {n}` | `z-{n}` | Dynamic: `z-0`, `z-10`, `z-50`, `z-[999]`, `z-auto` |

---

## Positioning (Inset)

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `inset: {value}` | `inset-{n}` | All four sides. Dynamic spacing: `inset-0`, `inset-4`, `inset-px`, `inset-auto`, `inset-full`, `inset-1/2` |
| `inset-inline: {value}` | `inset-x-{n}` | Left + right |
| `inset-block: {value}` | `inset-y-{n}` | Top + bottom |
| `inset-inline-start: {value}` | `start-{n}` | Logical start |
| `inset-inline-end: {value}` | `end-{n}` | Logical end |
| `top: {value}` | `top-{n}` | `top-0`, `top-4`, `top-px`, `top-full`, `top-1/2`, `-top-4`, `top-auto` |
| `right: {value}` | `right-{n}` | Same scale as top |
| `bottom: {value}` | `bottom-{n}` | Same scale as top |
| `left: {value}` | `left-{n}` | Same scale as top |

---

## Flexbox

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `flex-direction: row` | `flex-row` | |
| `flex-direction: row-reverse` | `flex-row-reverse` | |
| `flex-direction: column` | `flex-col` | |
| `flex-direction: column-reverse` | `flex-col-reverse` | |
| `flex-wrap: wrap` | `flex-wrap` | |
| `flex-wrap: wrap-reverse` | `flex-wrap-reverse` | |
| `flex-wrap: nowrap` | `flex-nowrap` | |
| `flex: 1 1 0%` | `flex-1` | |
| `flex: 1 1 auto` | `flex-auto` | |
| `flex: 0 1 auto` | `flex-initial` | |
| `flex: none` | `flex-none` | |
| `flex: {value}` | `flex-[{value}]` | Arbitrary: `flex-[2_2_0%]` |
| `flex-grow: {n}` | `grow`, `grow-0`, `grow-[{n}]` | `grow` = 1 |
| `flex-shrink: {n}` | `shrink`, `shrink-0`, `shrink-[{n}]` | `shrink` = 1 |
| `flex-basis: {value}` | `basis-{n}` | `basis-0`, `basis-full`, `basis-auto`, `basis-1/2`, `basis-64`, `basis-[30%]` |
| `order: {n}` | `order-{n}` | `order-1` through `order-12`, `order-first`, `order-last`, `order-none`, `order-[{n}]` |

---

## Grid

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `grid-template-columns: repeat(n, minmax(0, 1fr))` | `grid-cols-{n}` | `grid-cols-1` to `grid-cols-12`, `grid-cols-none`, `grid-cols-subgrid` |
| `grid-template-columns: {value}` | `grid-cols-[{value}]` | e.g. `grid-cols-[200px_1fr_2fr]` |
| `grid-template-rows: repeat(n, minmax(0, 1fr))` | `grid-rows-{n}` | `grid-rows-1` to `grid-rows-12`, `grid-rows-none`, `grid-rows-subgrid` |
| `grid-template-rows: {value}` | `grid-rows-[{value}]` | |
| `grid-column: span n / span n` | `col-span-{n}` | `col-span-1` to `col-span-12`, `col-span-full` |
| `grid-column-start: {n}` | `col-start-{n}` | `col-start-1` to `col-start-13`, `col-start-auto` |
| `grid-column-end: {n}` | `col-end-{n}` | `col-end-1` to `col-end-13`, `col-end-auto` |
| `grid-column: auto` | `col-auto` | |
| `grid-row: span n / span n` | `row-span-{n}` | `row-span-1` to `row-span-12`, `row-span-full` |
| `grid-row-start: {n}` | `row-start-{n}` | |
| `grid-row-end: {n}` | `row-end-{n}` | |
| `grid-row: auto` | `row-auto` | |
| `grid-auto-flow: row` | `grid-flow-row` | |
| `grid-auto-flow: column` | `grid-flow-col` | |
| `grid-auto-flow: dense` | `grid-flow-dense` | |
| `grid-auto-flow: row dense` | `grid-flow-row-dense` | |
| `grid-auto-flow: column dense` | `grid-flow-col-dense` | |
| `grid-auto-columns: auto` | `auto-cols-auto` | |
| `grid-auto-columns: min-content` | `auto-cols-min` | |
| `grid-auto-columns: max-content` | `auto-cols-max` | |
| `grid-auto-columns: minmax(0, 1fr)` | `auto-cols-fr` | |
| `grid-auto-columns: {value}` | `auto-cols-[{value}]` | |
| `grid-auto-rows: auto` | `auto-rows-auto` | |
| `grid-auto-rows: min-content` | `auto-rows-min` | |
| `grid-auto-rows: max-content` | `auto-rows-max` | |
| `grid-auto-rows: minmax(0, 1fr)` | `auto-rows-fr` | |
| `grid-auto-rows: {value}` | `auto-rows-[{value}]` | |

---

## Alignment (Flex / Grid)

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `justify-content: flex-start` | `justify-start` | |
| `justify-content: flex-end` | `justify-end` | |
| `justify-content: center` | `justify-center` | |
| `justify-content: space-between` | `justify-between` | |
| `justify-content: space-around` | `justify-around` | |
| `justify-content: space-evenly` | `justify-evenly` | |
| `justify-content: stretch` | `justify-stretch` | |
| `justify-content: normal` | `justify-normal` | |
| `justify-content: safe center` | `justify-center-safe` | **v4.1 new** |
| `justify-items: start` | `justify-items-start` | |
| `justify-items: end` | `justify-items-end` | |
| `justify-items: center` | `justify-items-center` | |
| `justify-items: stretch` | `justify-items-stretch` | |
| `justify-self: auto` | `justify-self-auto` | |
| `justify-self: start` | `justify-self-start` | |
| `justify-self: end` | `justify-self-end` | |
| `justify-self: center` | `justify-self-center` | |
| `justify-self: stretch` | `justify-self-stretch` | |
| `align-content: normal` | `content-normal` | |
| `align-content: center` | `content-center` | |
| `align-content: flex-start` | `content-start` | |
| `align-content: flex-end` | `content-end` | |
| `align-content: space-between` | `content-between` | |
| `align-content: space-around` | `content-around` | |
| `align-content: space-evenly` | `content-evenly` | |
| `align-content: stretch` | `content-stretch` | |
| `align-content: baseline` | `content-baseline` | |
| `align-items: flex-start` | `items-start` | |
| `align-items: flex-end` | `items-end` | |
| `align-items: center` | `items-center` | |
| `align-items: baseline` | `items-baseline` | |
| `align-items: stretch` | `items-stretch` | |
| `align-items: last baseline` | `items-baseline-last` | **v4.1 new** |
| `align-self: auto` | `self-auto` | |
| `align-self: flex-start` | `self-start` | |
| `align-self: flex-end` | `self-end` | |
| `align-self: center` | `self-center` | |
| `align-self: stretch` | `self-stretch` | |
| `align-self: baseline` | `self-baseline` | |
| `align-self: last baseline` | `self-baseline-last` | **v4.1 new** |
| `place-content: {value}` | `place-content-{value}` | e.g. `place-content-center`, `place-content-between` |
| `place-items: {value}` | `place-items-{value}` | e.g. `place-items-center`, `place-items-stretch` |
| `place-self: {value}` | `place-self-{value}` | e.g. `place-self-auto`, `place-self-center` |
| `gap: {value}` | `gap-{n}` | Dynamic spacing: `gap-0`, `gap-4`, `gap-px`, `gap-[20px]` |
| `column-gap: {value}` | `gap-x-{n}` | |
| `row-gap: {value}` | `gap-y-{n}` | |

---

## Spacing

### Padding

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `padding: {value}` | `p-{n}` | Dynamic: every multiple of `--spacing` (0.25rem). `p-0`, `p-1`, `p-4`, `p-px`, `p-[20px]` |
| `padding-left + padding-right` | `px-{n}` | Horizontal |
| `padding-top + padding-bottom` | `py-{n}` | Vertical |
| `padding-inline-start` | `ps-{n}` | Logical start |
| `padding-inline-end` | `pe-{n}` | Logical end |
| `padding-top` | `pt-{n}` | |
| `padding-right` | `pr-{n}` | |
| `padding-bottom` | `pb-{n}` | |
| `padding-left` | `pl-{n}` | |

### Margin

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `margin: {value}` | `m-{n}` | Supports negative: `-m-4`. Also `m-auto` |
| `margin-left + margin-right` | `mx-{n}` | `mx-auto` for horizontal centering |
| `margin-top + margin-bottom` | `my-{n}` | |
| `margin-inline-start` | `ms-{n}` | |
| `margin-inline-end` | `me-{n}` | |
| `margin-top` | `mt-{n}` | |
| `margin-right` | `mr-{n}` | |
| `margin-bottom` | `mb-{n}` | |
| `margin-left` | `ml-{n}` | |

### Space Between (Owl Selector)

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `> * + * { margin-top }` | `space-y-{n}` | Adds margin between vertical children |
| `> * + * { margin-left }` | `space-x-{n}` | Adds margin between horizontal children |
| Reverse direction | `space-x-reverse`, `space-y-reverse` | |

---

## Sizing

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `width: {value}` | `w-{n}` | `w-0`, `w-px`, `w-full`, `w-screen`, `w-dvw`, `w-svw`, `w-lvw`, `w-min`, `w-max`, `w-fit`, `w-auto`, `w-1/2`, `w-1/3`, `w-64`, `w-[300px]` |
| `min-width: {value}` | `min-w-{n}` | `min-w-0`, `min-w-full`, `min-w-min`, `min-w-max`, `min-w-fit`, `min-w-[300px]` |
| `max-width: {value}` | `max-w-{n}` | `max-w-none`, `max-w-xs` thru `max-w-7xl`, `max-w-full`, `max-w-min`, `max-w-max`, `max-w-fit`, `max-w-prose`, `max-w-screen-sm` thru `max-w-screen-2xl`, `max-w-[300px]` |
| `height: {value}` | `h-{n}` | `h-0`, `h-px`, `h-full`, `h-screen`, `h-dvh`, `h-svh`, `h-lvh`, `h-min`, `h-max`, `h-fit`, `h-auto`, `h-1/2`, `h-64`, `h-[300px]` |
| `min-height: {value}` | `min-h-{n}` | `min-h-0`, `min-h-full`, `min-h-screen`, `min-h-dvh`, `min-h-svh`, `min-h-lvh`, `min-h-min`, `min-h-max`, `min-h-fit`, `min-h-[300px]` |
| `max-height: {value}` | `max-h-{n}` | `max-h-none`, `max-h-full`, `max-h-screen`, `max-h-dvh`, `max-h-svh`, `max-h-lvh`, `max-h-min`, `max-h-max`, `max-h-fit`, `max-h-[300px]` |
| `width + height` (same value) | `size-{n}` | `size-4`, `size-full`, `size-[100px]` |
| `aspect-ratio: auto` | `aspect-auto` | |
| `aspect-ratio: 1/1` | `aspect-square` | |
| `aspect-ratio: 16/9` | `aspect-video` | |
| `aspect-ratio: {value}` | `aspect-[{value}]` | e.g. `aspect-[4/3]` |

---

## Typography

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `font-family: *` | `font-sans`, `font-serif`, `font-mono`, `font-[{family}]` | Custom via `@theme { --font-*: ... }` |
| `font-size: *` (+ line-height) | `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl` thru `text-9xl` | Each sets both font-size and line-height |
| `font-size: {value}` | `text-[{value}]` | e.g. `text-[14px]`, `text-[clamp(1rem,2vw,2rem)]` |
| `font-style: italic` | `italic` | |
| `font-style: normal` | `not-italic` | |
| `font-weight: 100` | `font-thin` | |
| `font-weight: 200` | `font-extralight` | |
| `font-weight: 300` | `font-light` | |
| `font-weight: 400` | `font-normal` | |
| `font-weight: 500` | `font-medium` | |
| `font-weight: 600` | `font-semibold` | |
| `font-weight: 700` | `font-bold` | |
| `font-weight: 800` | `font-extrabold` | |
| `font-weight: 900` | `font-black` | |
| `font-weight: {n}` | `font-[{n}]` | e.g. `font-[550]` |
| `font-variant-numeric: *` | `normal-nums`, `ordinal`, `slashed-zero`, `lining-nums`, `oldstyle-nums`, `proportional-nums`, `tabular-nums`, `diagonal-fractions`, `stacked-fractions` | |
| `font-stretch: *` | `font-stretch-ultra-condensed` thru `font-stretch-ultra-expanded` | **v4 new** |
| `letter-spacing: *` | `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`, `tracking-[{value}]` | |
| `line-height: *` | `leading-none`, `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed`, `leading-loose`, `leading-{n}`, `leading-[{value}]` | |
| `list-style-type: none` | `list-none` | |
| `list-style-type: disc` | `list-disc` | |
| `list-style-type: decimal` | `list-decimal` | |
| `list-style-type: {value}` | `list-[{value}]` | e.g. `list-[upper-roman]` |
| `list-style-position: inside` | `list-inside` | |
| `list-style-position: outside` | `list-outside` | |
| `list-style-image: {url}` | `list-image-[{url}]`, `list-image-none` | |
| `text-align: left` | `text-left` | |
| `text-align: center` | `text-center` | |
| `text-align: right` | `text-right` | |
| `text-align: justify` | `text-justify` | |
| `text-align: start` | `text-start` | |
| `text-align: end` | `text-end` | |
| `color: *` | `text-{color}-{shade}` | e.g. `text-red-500`, `text-white`, `text-black`, `text-[#1da1f2]`, `text-current`, `text-transparent`, `text-inherit` |
| `text-decoration-line: underline` | `underline` | |
| `text-decoration-line: overline` | `overline` | |
| `text-decoration-line: line-through` | `line-through` | |
| `text-decoration-line: none` | `no-underline` | |
| `text-decoration-color: *` | `decoration-{color}-{shade}` | e.g. `decoration-red-500`, `decoration-[#50d71e]` |
| `text-decoration-style: solid` | `decoration-solid` | |
| `text-decoration-style: double` | `decoration-double` | |
| `text-decoration-style: dotted` | `decoration-dotted` | |
| `text-decoration-style: dashed` | `decoration-dashed` | |
| `text-decoration-style: wavy` | `decoration-wavy` | |
| `text-decoration-thickness: auto` | `decoration-auto` | |
| `text-decoration-thickness: from-font` | `decoration-from-font` | |
| `text-decoration-thickness: {value}` | `decoration-{n}`, `decoration-[{value}]` | `decoration-0`, `decoration-1`, `decoration-2`, `decoration-4`, `decoration-8` |
| `text-underline-offset: auto` | `underline-offset-auto` | |
| `text-underline-offset: {value}` | `underline-offset-{n}`, `underline-offset-[{value}]` | `underline-offset-0`, `underline-offset-1`, `underline-offset-2`, `underline-offset-4`, `underline-offset-8` |
| `text-transform: uppercase` | `uppercase` | |
| `text-transform: lowercase` | `lowercase` | |
| `text-transform: capitalize` | `capitalize` | |
| `text-transform: none` | `normal-case` | |
| `text-overflow: ellipsis` | `text-ellipsis` | Usually paired with `overflow-hidden` + `whitespace-nowrap`, or use `truncate` shorthand |
| `text-overflow: clip` | `text-clip` | |
| Truncate shorthand | `truncate` | Sets `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` |
| Multi-line truncate | `line-clamp-{n}` | `line-clamp-1` thru `line-clamp-6`, `line-clamp-none`, `line-clamp-[{n}]` |
| `text-wrap: wrap` | `text-wrap` | |
| `text-wrap: nowrap` | `text-nowrap` | |
| `text-wrap: balance` | `text-balance` | |
| `text-wrap: pretty` | `text-pretty` | |
| `text-indent: {value}` | `indent-{n}`, `indent-[{value}]` | Uses spacing scale |
| `vertical-align: baseline` | `align-baseline` | |
| `vertical-align: top` | `align-top` | |
| `vertical-align: middle` | `align-middle` | |
| `vertical-align: bottom` | `align-bottom` | |
| `vertical-align: text-top` | `align-text-top` | |
| `vertical-align: text-bottom` | `align-text-bottom` | |
| `vertical-align: sub` | `align-sub` | |
| `vertical-align: super` | `align-super` | |
| `white-space: normal` | `whitespace-normal` | |
| `white-space: nowrap` | `whitespace-nowrap` | |
| `white-space: pre` | `whitespace-pre` | |
| `white-space: pre-line` | `whitespace-pre-line` | |
| `white-space: pre-wrap` | `whitespace-pre-wrap` | |
| `white-space: break-spaces` | `whitespace-break-spaces` | |
| `word-break: normal` | `break-normal` | |
| `word-break: break-all` | `break-all` | |
| `word-break: keep-all` | `break-keep` | |
| `overflow-wrap: break-word` | `wrap-break-word` | **v4.1 new** (replaces v3 `break-words`) |
| `overflow-wrap: anywhere` | `wrap-anywhere` | **v4.1 new** |
| `overflow-wrap: normal` | `wrap-normal` | **v4.1 new** |
| `hyphens: none` | `hyphens-none` | |
| `hyphens: manual` | `hyphens-manual` | |
| `hyphens: auto` | `hyphens-auto` | |
| `content: *` | `content-none`, `content-['text']` | For `::before`/`::after` pseudo-elements |
| `text-shadow: *` | `text-shadow-*` | **v4.1 new**: `text-shadow-xs`, `text-shadow-sm`, `text-shadow`, `text-shadow-md`, `text-shadow-lg`, `text-shadow-none`, `text-shadow-[{value}]` |
| `text-shadow` color | `text-shadow-{color}-{shade}` | **v4.1 new** |
| `field-sizing: content` | `field-sizing-content` | **v4 new**: auto-resize textareas |
| `field-sizing: fixed` | `field-sizing-fixed` | **v4 new** |

---

## Backgrounds

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `background-color: *` | `bg-{color}-{shade}` | e.g. `bg-red-500`, `bg-white`, `bg-black`, `bg-transparent`, `bg-current`, `bg-[#1da1f2]` |
| `background-color` with opacity | `bg-{color}-{shade}/{opacity}` | e.g. `bg-black/50` = 50% opacity black. Opacity 0–100 |
| `background-image: linear-gradient(...)` | `bg-linear-{angle}` | **v4 renamed** from `bg-gradient-*`. e.g. `bg-linear-to-r`, `bg-linear-to-br`, `bg-linear-45`, `bg-linear-[135deg]` |
| `background-image: radial-gradient(...)` | `bg-radial`, `bg-radial-[at_25%_25%]` | **v4 new** |
| `background-image: conic-gradient(...)` | `bg-conic`, `bg-conic-[from_45deg]` | **v4 new** |
| Gradient from color | `from-{color}-{shade}` | e.g. `from-blue-500`, `from-blue-500/50` |
| Gradient via color | `via-{color}-{shade}` | e.g. `via-purple-500`. Use `via-none` to unset |
| Gradient to color | `to-{color}-{shade}` | e.g. `to-pink-500` |
| Gradient stop positions | `from-{n}%`, `via-{n}%`, `to-{n}%` | e.g. `from-0%`, `via-30%`, `to-100%` |
| `background-image: none` | `bg-none` | |
| `background-image: url(...)` | `bg-[url('/path')]` | |
| `background-size: auto` | `bg-auto` | |
| `background-size: cover` | `bg-cover` | |
| `background-size: contain` | `bg-contain` | |
| `background-size: {value}` | `bg-[length:{value}]` | |
| `background-position: *` | `bg-center`, `bg-top`, `bg-bottom`, `bg-left`, `bg-right`, `bg-left-top`, `bg-right-bottom`, etc. | Also `bg-[center_top]` |
| `background-repeat: repeat` | `bg-repeat` | |
| `background-repeat: no-repeat` | `bg-no-repeat` | |
| `background-repeat: repeat-x` | `bg-repeat-x` | |
| `background-repeat: repeat-y` | `bg-repeat-y` | |
| `background-repeat: round` | `bg-repeat-round` | |
| `background-repeat: space` | `bg-repeat-space` | |
| `background-attachment: fixed` | `bg-fixed` | |
| `background-attachment: local` | `bg-local` | |
| `background-attachment: scroll` | `bg-scroll` | |
| `background-clip: border-box` | `bg-clip-border` | |
| `background-clip: padding-box` | `bg-clip-padding` | |
| `background-clip: content-box` | `bg-clip-content` | |
| `background-clip: text` | `bg-clip-text` | |
| `background-origin: border-box` | `bg-origin-border` | |
| `background-origin: padding-box` | `bg-origin-padding` | |
| `background-origin: content-box` | `bg-origin-content` | |
| Gradient interpolation | `interpolate-oklch`, `interpolate-oklab`, `interpolate-srgb`, `interpolate-hsl` | **v4 new**: controls color interpolation in gradients |

---

## Borders

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `border-width: *` | `border`, `border-0`, `border-2`, `border-4`, `border-8`, `border-[{value}]` | `border` = 1px in v4 |
| `border-top-width` | `border-t`, `border-t-0`, `border-t-2`, etc. | |
| `border-right-width` | `border-r-*` | |
| `border-bottom-width` | `border-b-*` | |
| `border-left-width` | `border-l-*` | |
| `border-inline-start-width` | `border-s-*` | Logical |
| `border-inline-end-width` | `border-e-*` | Logical |
| `border-inline-width` | `border-x-*` | Horizontal |
| `border-block-width` | `border-y-*` | Vertical |
| `border-color: *` | `border-{color}-{shade}` | **v4 change**: defaults to `currentColor` (was `gray-200` in v3) |
| `border-top-color` | `border-t-{color}-{shade}` | |
| `border-right-color` | `border-r-{color}-{shade}` | |
| `border-bottom-color` | `border-b-{color}-{shade}` | |
| `border-left-color` | `border-l-{color}-{shade}` | |
| `border-inline-start-color` | `border-s-{color}-{shade}` | |
| `border-inline-end-color` | `border-e-{color}-{shade}` | |
| `border-style: solid` | `border-solid` | |
| `border-style: dashed` | `border-dashed` | |
| `border-style: dotted` | `border-dotted` | |
| `border-style: double` | `border-double` | |
| `border-style: hidden` | `border-hidden` | |
| `border-style: none` | `border-none` | |
| `border-radius: *` | `rounded-none`, `rounded-xs`, `rounded-sm`, `rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-4xl`, `rounded-full`, `rounded-[{value}]` | |
| `border-top-left-radius` | `rounded-tl-*` | |
| `border-top-right-radius` | `rounded-tr-*` | |
| `border-bottom-right-radius` | `rounded-br-*` | |
| `border-bottom-left-radius` | `rounded-bl-*` | |
| `border-start-start-radius` | `rounded-ss-*` | Logical |
| `border-start-end-radius` | `rounded-se-*` | Logical |
| `border-end-start-radius` | `rounded-es-*` | Logical |
| `border-end-end-radius` | `rounded-ee-*` | Logical |
| `border-top-*-radius` | `rounded-t-*` | Both top corners |
| `border-right-*-radius` | `rounded-r-*` | Both right corners |
| `border-bottom-*-radius` | `rounded-b-*` | Both bottom corners |
| `border-left-*-radius` | `rounded-l-*` | Both left corners |
| `border-collapse: collapse` | `border-collapse` | |
| `border-collapse: separate` | `border-separate` | |
| `border-spacing: {value}` | `border-spacing-{n}` | |
| `border-spacing` (x/y) | `border-spacing-x-{n}`, `border-spacing-y-{n}` | |
| `outline-width: *` | `outline`, `outline-0`, `outline-1`, `outline-2`, `outline-4`, `outline-[{value}]` | |
| `outline-color: *` | `outline-{color}-{shade}` | |
| `outline-style: *` | `outline-solid`, `outline-dashed`, `outline-dotted`, `outline-double`, `outline-none` | `outline-none` = no outline |
| `outline-offset: *` | `outline-offset-{n}`, `-outline-offset-{n}` | |
| `outline: 2px solid transparent` | `outline-hidden` | Visible in forced-colors mode |
| Divide between children | `divide-x-{n}`, `divide-y-{n}`, `divide-{color}`, `divide-solid`, `divide-dashed`, `divide-dotted`, `divide-double`, `divide-none` | Uses `> * + *` selector |
| Ring (box-shadow-based) | `ring`, `ring-0`, `ring-1`, `ring-2`, `ring-4`, `ring-8`, `ring-inset` | **v4 change**: `ring` = 1px (was 3px blue in v3), uses `currentColor` |
| Ring color | `ring-{color}-{shade}` | |
| Ring offset | `ring-offset-{n}`, `ring-offset-{color}` | |
| Inset ring | `inset-ring`, `inset-ring-{n}` | **v4 new**: stacks with ring/shadow |
| Inset ring color | `inset-ring-{color}-{shade}` | **v4 new** |

---

## Effects

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `box-shadow: *` | `shadow-xs`, `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-none` | **v4 change**: `shadow` was renamed from v3's `shadow-md`; v3's `shadow` → `shadow-sm`; v3's `shadow-sm` → `shadow-xs` |
| `box-shadow` color | `shadow-{color}-{shade}` | e.g. `shadow-red-500/50` |
| `box-shadow: inset *` | `inset-shadow-xs`, `inset-shadow-sm`, `inset-shadow`, `inset-shadow-none` | **v4 new**: separate inset shadow utilities |
| Inset shadow color | `inset-shadow-{color}-{shade}` | **v4 new** |
| `box-shadow: {value}` | `shadow-[{value}]` | e.g. `shadow-[0_0_10px_rgba(0,0,0,0.25)]` |
| `opacity: *` | `opacity-{n}` | `opacity-0` thru `opacity-100` (by 5s), `opacity-[{value}]` |
| `mix-blend-mode: *` | `mix-blend-normal`, `mix-blend-multiply`, `mix-blend-screen`, `mix-blend-overlay`, `mix-blend-darken`, `mix-blend-lighten`, `mix-blend-color-dodge`, `mix-blend-color-burn`, `mix-blend-hard-light`, `mix-blend-soft-light`, `mix-blend-difference`, `mix-blend-exclusion`, `mix-blend-hue`, `mix-blend-saturation`, `mix-blend-color`, `mix-blend-luminosity`, `mix-blend-plus-lighter` | |
| `background-blend-mode: *` | `bg-blend-normal`, `bg-blend-multiply`, `bg-blend-screen`, etc. | Same modes as mix-blend |

---

## Filters

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `filter: blur(*)` | `blur-none`, `blur-xs`, `blur-sm`, `blur`, `blur-md`, `blur-lg`, `blur-xl`, `blur-2xl`, `blur-3xl`, `blur-[{value}]` | Composable via CSS variables |
| `filter: brightness(*)` | `brightness-{n}` | `brightness-0`, `brightness-50`, `brightness-75`, `brightness-90`, `brightness-95`, `brightness-100`, `brightness-105`, `brightness-110`, `brightness-125`, `brightness-150`, `brightness-200` |
| `filter: contrast(*)` | `contrast-{n}` | Same scale as brightness |
| `filter: grayscale(*)` | `grayscale`, `grayscale-0`, `grayscale-[{value}]` | |
| `filter: hue-rotate(*)` | `hue-rotate-{n}`, `-hue-rotate-{n}` | `hue-rotate-0`, `hue-rotate-15`, `hue-rotate-30`, `hue-rotate-60`, `hue-rotate-90`, `hue-rotate-180` |
| `filter: invert(*)` | `invert`, `invert-0`, `invert-[{value}]` | |
| `filter: saturate(*)` | `saturate-{n}` | `saturate-0`, `saturate-50`, `saturate-100`, `saturate-150`, `saturate-200` |
| `filter: sepia(*)` | `sepia`, `sepia-0`, `sepia-[{value}]` | |
| `filter: drop-shadow(*)` | `drop-shadow-xs`, `drop-shadow-sm`, `drop-shadow`, `drop-shadow-md`, `drop-shadow-lg`, `drop-shadow-xl`, `drop-shadow-2xl`, `drop-shadow-none` | **v4 change**: same rename pattern as box-shadow |
| Drop shadow color | `drop-shadow-{color}-{shade}` | **v4.1 new**: colored drop shadows |
| `backdrop-filter: blur(*)` | `backdrop-blur-*` | Same scale as blur, prefixed `backdrop-` |
| `backdrop-filter: brightness(*)` | `backdrop-brightness-*` | |
| `backdrop-filter: contrast(*)` | `backdrop-contrast-*` | |
| `backdrop-filter: grayscale(*)` | `backdrop-grayscale`, `backdrop-grayscale-0` | |
| `backdrop-filter: hue-rotate(*)` | `backdrop-hue-rotate-*` | |
| `backdrop-filter: invert(*)` | `backdrop-invert`, `backdrop-invert-0` | |
| `backdrop-filter: opacity(*)` | `backdrop-opacity-*` | |
| `backdrop-filter: saturate(*)` | `backdrop-saturate-*` | |
| `backdrop-filter: sepia(*)` | `backdrop-sepia`, `backdrop-sepia-0` | |

---

## Transforms

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `transform: scale(*)` | `scale-{n}`, `scale-x-{n}`, `scale-y-{n}`, `scale-z-{n}` | e.g. `scale-0`, `scale-50`, `scale-75`, `scale-90`, `scale-95`, `scale-100`, `scale-105`, `scale-110`, `scale-125`, `scale-150`, `scale-200` |
| `transform: rotate(*)` | `rotate-{n}`, `-rotate-{n}`, `rotate-x-{n}`, `rotate-y-{n}`, `rotate-z-{n}` | `rotate-0`, `rotate-1`, `rotate-2`, `rotate-3`, `rotate-6`, `rotate-12`, `rotate-45`, `rotate-90`, `rotate-180` |
| `transform: translateX(*)` | `translate-x-{n}`, `-translate-x-{n}` | Uses spacing scale + fractions: `translate-x-4`, `translate-x-full`, `translate-x-1/2`, `translate-x-px` |
| `transform: translateY(*)` | `translate-y-{n}`, `-translate-y-{n}` | Same as translateX |
| `transform: translateZ(*)` | `translate-z-{n}` | **v4 new**: 3D transforms |
| `transform: skewX(*)` | `skew-x-{n}`, `-skew-x-{n}` | `skew-x-0`, `skew-x-1`, `skew-x-2`, `skew-x-3`, `skew-x-6`, `skew-x-12` |
| `transform: skewY(*)` | `skew-y-{n}`, `-skew-y-{n}` | Same as skewX |
| `transform-origin: *` | `origin-center`, `origin-top`, `origin-top-right`, `origin-right`, `origin-bottom-right`, `origin-bottom`, `origin-bottom-left`, `origin-left`, `origin-top-left` | |
| `transform-style: preserve-3d` | `transform-3d` | **v4 new** |
| `transform-style: flat` | `transform-flat` | **v4 new** |
| `perspective: *` | `perspective-near`, `perspective-normal`, `perspective-distant`, `perspective-none`, `perspective-[{value}]` | **v4 new** |
| `perspective-origin: *` | `perspective-origin-center`, `perspective-origin-top`, etc. | **v4 new** |
| `backface-visibility: visible` | `backface-visible` | **v4 new** |
| `backface-visibility: hidden` | `backface-hidden` | **v4 new** |

---

## Transitions & Animation

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `transition-property: *` | `transition`, `transition-all`, `transition-colors`, `transition-opacity`, `transition-shadow`, `transition-transform`, `transition-none` | `transition` = common properties; **v4 change**: now includes `outline-color` |
| `transition-duration: *` | `duration-{n}` | `duration-0`, `duration-75`, `duration-100`, `duration-150`, `duration-200`, `duration-300`, `duration-500`, `duration-700`, `duration-1000`, `duration-[{n}ms]` |
| `transition-timing-function: *` | `ease-linear`, `ease-in`, `ease-out`, `ease-in-out`, `ease-[{value}]` | |
| `transition-delay: *` | `delay-{n}` | Same scale as duration |
| `transition-behavior: allow-discrete` | `transition-discrete` | **v4 new** |
| `animation: *` | `animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce`, `animate-none`, `animate-[{value}]` | Custom via `@theme { --animate-*: ... }` |
| `@starting-style` | `starting:` variant | **v4 new**: for enter/exit transitions |

---

## Tables

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `table-layout: auto` | `table-auto` | |
| `table-layout: fixed` | `table-fixed` | |
| `caption-side: top` | `caption-top` | |
| `caption-side: bottom` | `caption-bottom` | |

---

## Interactivity

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `cursor: auto` | `cursor-auto` | |
| `cursor: default` | `cursor-default` | |
| `cursor: pointer` | `cursor-pointer` | |
| `cursor: wait` | `cursor-wait` | |
| `cursor: text` | `cursor-text` | |
| `cursor: move` | `cursor-move` | |
| `cursor: help` | `cursor-help` | |
| `cursor: not-allowed` | `cursor-not-allowed` | |
| `cursor: none` | `cursor-none` | |
| `cursor: context-menu` | `cursor-context-menu` | |
| `cursor: progress` | `cursor-progress` | |
| `cursor: cell` | `cursor-cell` | |
| `cursor: crosshair` | `cursor-crosshair` | |
| `cursor: vertical-text` | `cursor-vertical-text` | |
| `cursor: alias` | `cursor-alias` | |
| `cursor: copy` | `cursor-copy` | |
| `cursor: no-drop` | `cursor-no-drop` | |
| `cursor: grab` | `cursor-grab` | |
| `cursor: grabbing` | `cursor-grabbing` | |
| `cursor: all-scroll` | `cursor-all-scroll` | |
| `cursor: col-resize` | `cursor-col-resize` | |
| `cursor: row-resize` | `cursor-row-resize` | |
| `cursor: n-resize` (+ all directions) | `cursor-n-resize`, `cursor-e-resize`, `cursor-s-resize`, `cursor-w-resize`, `cursor-ne-resize`, `cursor-nw-resize`, `cursor-se-resize`, `cursor-sw-resize`, `cursor-ew-resize`, `cursor-ns-resize`, `cursor-nesw-resize`, `cursor-nwse-resize`, `cursor-zoom-in`, `cursor-zoom-out` | |
| `caret-color: *` | `caret-{color}-{shade}` | e.g. `caret-blue-500` |
| `pointer-events: none` | `pointer-events-none` | |
| `pointer-events: auto` | `pointer-events-auto` | |
| `resize: none` | `resize-none` | |
| `resize: vertical` | `resize-y` | |
| `resize: horizontal` | `resize-x` | |
| `resize: both` | `resize` | |
| `scroll-behavior: auto` | `scroll-auto` | |
| `scroll-behavior: smooth` | `scroll-smooth` | |
| `scroll-margin: *` | `scroll-m-{n}`, `scroll-mx-{n}`, `scroll-my-{n}`, `scroll-mt-{n}`, `scroll-mr-{n}`, `scroll-mb-{n}`, `scroll-ml-{n}`, `scroll-ms-{n}`, `scroll-me-{n}` | Uses spacing scale |
| `scroll-padding: *` | `scroll-p-{n}`, `scroll-px-{n}`, `scroll-py-{n}`, `scroll-pt-{n}`, `scroll-pr-{n}`, `scroll-pb-{n}`, `scroll-pl-{n}`, `scroll-ps-{n}`, `scroll-pe-{n}` | Uses spacing scale |
| `scroll-snap-align: start` | `snap-start` | |
| `scroll-snap-align: end` | `snap-end` | |
| `scroll-snap-align: center` | `snap-center` | |
| `scroll-snap-align: none` | `snap-align-none` | |
| `scroll-snap-stop: normal` | `snap-normal` | |
| `scroll-snap-stop: always` | `snap-always` | |
| `scroll-snap-type: x mandatory` | `snap-x` + `snap-mandatory` | Composed |
| `scroll-snap-type: y mandatory` | `snap-y` + `snap-mandatory` | |
| `scroll-snap-type: both mandatory` | `snap-both` + `snap-mandatory` | |
| `scroll-snap-type: x proximity` | `snap-x` + `snap-proximity` | |
| `scroll-snap-type: none` | `snap-none` | |
| `touch-action: auto` | `touch-auto` | |
| `touch-action: none` | `touch-none` | |
| `touch-action: pan-x` | `touch-pan-x` | |
| `touch-action: pan-y` | `touch-pan-y` | |
| `touch-action: pan-left` | `touch-pan-left` | |
| `touch-action: pan-right` | `touch-pan-right` | |
| `touch-action: pan-up` | `touch-pan-up` | |
| `touch-action: pan-down` | `touch-pan-down` | |
| `touch-action: pinch-zoom` | `touch-pinch-zoom` | |
| `touch-action: manipulation` | `touch-manipulation` | |
| `user-select: none` | `select-none` | |
| `user-select: text` | `select-text` | |
| `user-select: all` | `select-all` | |
| `user-select: auto` | `select-auto` | |
| `will-change: auto` | `will-change-auto` | |
| `will-change: scroll-position` | `will-change-scroll` | |
| `will-change: contents` | `will-change-contents` | |
| `will-change: transform` | `will-change-transform` | |
| `will-change: {value}` | `will-change-[{value}]` | |
| `accent-color: *` | `accent-{color}-{shade}`, `accent-auto` | |
| `appearance: none` | `appearance-none` | |
| `appearance: auto` | `appearance-auto` | |
| `color-scheme: light` | `scheme-light` | **v4 new** |
| `color-scheme: dark` | `scheme-dark` | **v4 new** |
| `color-scheme: light dark` | `scheme-light-dark` | **v4 new** |
| `color-scheme: normal` | `scheme-normal` | **v4 new** |
| `forced-color-adjust: auto` | `forced-color-adjust-auto` | |
| `forced-color-adjust: none` | `forced-color-adjust-none` | |

---

## SVG

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `fill: *` | `fill-{color}-{shade}`, `fill-none`, `fill-current` | |
| `stroke: *` | `stroke-{color}-{shade}`, `stroke-none`, `stroke-current` | |
| `stroke-width: *` | `stroke-{n}`, `stroke-[{value}]` | `stroke-0`, `stroke-1`, `stroke-2` |

---

## Container Queries (v4 New)

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `container-type: inline-size` | `@container` | Marks element as a query container |
| `container-type: normal` | `@container-normal` | |
| `container-name: {name}` | `@container/{name}` | Named container |
| `@container (min-width: *)` | `@sm:`, `@md:`, `@lg:`, `@xl:`, `@2xl:`, `@min-[{value}]:` | Container query variants (not media queries) |
| `@container (max-width: *)` | `@max-sm:`, `@max-md:`, etc. | Max-width container variants |

---

## Columns

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `columns: {n}` | `columns-{n}` | `columns-1` thru `columns-12`, `columns-auto` |
| `columns: {width}` | `columns-3xs`, `columns-2xs`, `columns-xs`, `columns-sm`, `columns-md`, `columns-lg`, `columns-xl` thru `columns-7xl`, `columns-[{value}]` | |
| `break-after: auto` | `break-after-auto` | |
| `break-after: avoid` | `break-after-avoid` | |
| `break-after: all` | `break-after-all` | |
| `break-after: avoid-page` | `break-after-avoid-page` | |
| `break-after: page` | `break-after-page` | |
| `break-after: column` | `break-after-column` | |
| `break-before: *` | `break-before-auto`, `break-before-avoid`, `break-before-all`, `break-before-avoid-page`, `break-before-page`, `break-before-column` | |
| `break-inside: auto` | `break-inside-auto` | |
| `break-inside: avoid` | `break-inside-avoid` | |
| `break-inside: avoid-page` | `break-inside-avoid-page` | |
| `break-inside: avoid-column` | `break-inside-avoid-column` | |

---

## Masks (v4.1 New)

| CSS Property | Tailwind v4 Class(es) | Notes |
|---|---|---|
| `mask-image: linear-gradient(...)` | `mask-linear-to-b`, `mask-linear-{angle}`, etc. | Same direction syntax as gradients |
| `mask-image: radial-gradient(...)` | `mask-radial`, `mask-radial-[at_center]` | |
| `mask-image: conic-gradient(...)` | `mask-conic` | |
| Mask gradient stops | `mask-from-{value}`, `mask-to-{value}`, `mask-via-{value}` | Uses opacity values: `mask-from-black`, `mask-to-transparent`, etc. |
| `mask-image: url(...)` | `mask-[url('/path')]` | |
| `mask-image: none` | `mask-none` | |
| `mask-size: *` | `mask-auto`, `mask-cover`, `mask-contain`, `mask-[{value}]` | |
| `mask-position: *` | `mask-center`, `mask-top`, etc. | Same as bg-position |
| `mask-repeat: *` | `mask-repeat`, `mask-no-repeat`, `mask-repeat-x`, `mask-repeat-y`, `mask-repeat-round`, `mask-repeat-space` | |
| `mask-type: alpha` | `mask-type-alpha` | |
| `mask-type: luminance` | `mask-type-luminance` | |
| `mask-composite: *` | `mask-add`, `mask-subtract`, `mask-intersect`, `mask-exclude` | |

---

## Variants (State / Context Modifiers)

These are not CSS properties but Tailwind v4 variant prefixes that conditionally apply any utility.

### Pseudo-classes

| Variant | CSS Equivalent |
|---|---|
| `hover:` | `:hover` (v4: `@media (hover: hover)` qualified) |
| `focus:` | `:focus` |
| `focus-within:` | `:focus-within` |
| `focus-visible:` | `:focus-visible` |
| `active:` | `:active` |
| `visited:` | `:visited` |
| `target:` | `:target` |
| `first:` | `:first-child` |
| `last:` | `:last-child` |
| `only:` | `:only-child` |
| `odd:` | `:nth-child(odd)` |
| `even:` | `:nth-child(even)` |
| `nth-{n}:` | `:nth-child({n})` | **v4 new** |
| `nth-last-{n}:` | `:nth-last-child({n})` | **v4 new** |
| `first-of-type:` | `:first-of-type` |
| `last-of-type:` | `:last-of-type` |
| `only-of-type:` | `:only-of-type` |
| `empty:` | `:empty` |
| `disabled:` | `:disabled` |
| `enabled:` | `:enabled` |
| `checked:` | `:checked` |
| `indeterminate:` | `:indeterminate` |
| `default:` | `:default` |
| `required:` | `:required` |
| `valid:` | `:valid` |
| `invalid:` | `:invalid` |
| `in-range:` | `:in-range` |
| `out-of-range:` | `:out-of-range` |
| `placeholder-shown:` | `:placeholder-shown` |
| `autofill:` | `:autofill` |
| `read-only:` | `:read-only` |
| `open:` | `:open` (also `:popover-open` in v4) |
| `inert:` | `[inert]` | **v4 new** |
| `not-{variant}:` | `:not(...)` | **v4 new**: e.g. `not-hover:`, `not-disabled:` |

### Pseudo-elements

| Variant | CSS Equivalent |
|---|---|
| `before:` | `::before` |
| `after:` | `::after` |
| `placeholder:` | `::placeholder` |
| `file:` | `::file-selector-button` |
| `marker:` | `::marker` |
| `selection:` | `::selection` |
| `first-line:` | `::first-line` |
| `first-letter:` | `::first-letter` |
| `backdrop:` | `::backdrop` |

### Responsive Breakpoints

| Variant | CSS Equivalent | Default |
|---|---|---|
| `sm:` | `@media (min-width: 40rem)` | 640px |
| `md:` | `@media (min-width: 48rem)` | 768px |
| `lg:` | `@media (min-width: 64rem)` | 1024px |
| `xl:` | `@media (min-width: 80rem)` | 1280px |
| `2xl:` | `@media (min-width: 96rem)` | 1536px |
| `max-sm:` | `@media (max-width: 39.9375rem)` | Below 640px |
| `max-md:` | `@media (max-width: ...)` | |
| `min-[{value}]:` | `@media (min-width: {value})` | Arbitrary breakpoint |
| `max-[{value}]:` | `@media (max-width: {value})` | Arbitrary breakpoint |

### Media Queries

| Variant | CSS Equivalent |
|---|---|
| `dark:` | `@media (prefers-color-scheme: dark)` or class-based |
| `portrait:` | `@media (orientation: portrait)` |
| `landscape:` | `@media (orientation: landscape)` |
| `motion-safe:` | `@media (prefers-reduced-motion: no-preference)` |
| `motion-reduce:` | `@media (prefers-reduced-motion: reduce)` |
| `contrast-more:` | `@media (prefers-contrast: more)` |
| `contrast-less:` | `@media (prefers-contrast: less)` |
| `print:` | `@media print` |
| `supports-[{feature}]:` | `@supports ({feature})` |
| `forced-colors:` | `@media (forced-colors: active)` |

### Contextual / Relational

| Variant | CSS Equivalent |
|---|---|
| `group-hover:` | `.group:hover &` |
| `group-focus:` | `.group:focus &` |
| `group-{modifier}:` | `.group:{modifier} &` |
| `peer-hover:` | `.peer:hover ~ &` |
| `peer-focus:` | `.peer:focus ~ &` |
| `peer-{modifier}:` | `.peer:{modifier} ~ &` |
| `in-{class}:` | `.{class} &` | **v4 new**: like `group-*` without the `group` class |
| `has-[{selector}]:` | `:has({selector})` |
| `group-has-[{selector}]:` | `.group:has({selector}) &` |
| `peer-has-[{selector}]:` | `.peer:has({selector}) ~ &` |
| `starting:` | `@starting-style` | **v4 new** |
| `descendant:` | `& *` | **v4 new**: styles all descendants |
| `ltr:` | `[dir="ltr"] &` |
| `rtl:` | `[dir="rtl"] &` |

### Data Attribute Variants

| Variant | CSS Equivalent |
|---|---|
| `data-[{attr}={value}]:` | `[data-{attr}="{value}"]` |
| `aria-[{attr}={value}]:` | `[aria-{attr}="{value}"]` |
| `aria-busy:` | `[aria-busy="true"]` |
| `aria-checked:` | `[aria-checked="true"]` |
| `aria-disabled:` | `[aria-disabled="true"]` |
| `aria-expanded:` | `[aria-expanded="true"]` |
| `aria-hidden:` | `[aria-hidden="true"]` |
| `aria-pressed:` | `[aria-pressed="true"]` |
| `aria-readonly:` | `[aria-readonly="true"]` |
| `aria-required:` | `[aria-required="true"]` |
| `aria-selected:` | `[aria-selected="true"]` |

---

## Arbitrary Values & Properties

| Pattern | What it does | Example |
|---|---|---|
| `{utility}-[{value}]` | Arbitrary value for any utility | `w-[300px]`, `bg-[#1da1f2]`, `grid-cols-[1fr_2fr]`, `text-[clamp(1rem,2vw,3rem)]` |
| `[{property}:{value}]` | Arbitrary CSS property:value | `[mask-type:luminance]`, `[--my-var:20px]`, `[writing-mode:vertical-rl]` |
| `{utility}-({css-var})` | CSS variable reference (v4 shorthand) | `text-(--my-color)`, `bg-(--brand)` |

---

## Color Opacity Modifier

All color utilities support an opacity modifier with `/`:

```
text-red-500/75      → color: rgb(239 68 68 / 0.75)
bg-blue-500/50       → background-color: rgb(59 130 246 / 0.5)
border-black/10      → border-color: rgb(0 0 0 / 0.1)
ring-green-500/25    → ring with 25% opacity green
shadow-red-500/50    → shadow color at 50% opacity
```

---

## Tailwind v4 Special Syntax

| Feature | Syntax | Example |
|---|---|---|
| Negative values | Prefix with `-` | `-mt-4`, `-translate-x-full`, `-rotate-45` |
| Important modifier | Prefix with `!` | `!mt-0`, `!text-red-500` (v4 moved from suffix to prefix) |
| Arbitrary variants | `[&>{selector}]:` | `[&>li]:mt-2`, `[&_p]:text-gray-600` |
| CSS variable shorthand | Utility with `({var})` | `text-(--my-color)` |
| Stacked variants | Left to right (v4 change) | `dark:hover:bg-red-500` = dark mode + hover |

---

## @theme Variable Namespaces → Utility Mapping

Defining variables in `@theme` auto-generates utilities:

| @theme Namespace | Generated Utilities |
|---|---|
| `--color-*` | `bg-*`, `text-*`, `border-*`, `ring-*`, `shadow-*`, `fill-*`, `stroke-*`, `accent-*`, `caret-*`, `decoration-*`, `outline-*`, `divide-*`, `placeholder-*` |
| `--font-*` | `font-*` (family) |
| `--font-weight-*` | `font-*` (weight) |
| `--text-*` | `text-*` (size, includes line-height + letter-spacing) |
| `--tracking-*` | `tracking-*` (letter-spacing) |
| `--leading-*` | `leading-*` (line-height) |
| `--spacing` | All spacing utilities: `p-*`, `m-*`, `gap-*`, `w-*`, `h-*`, `inset-*`, `translate-*`, etc. |
| `--radius-*` | `rounded-*` |
| `--shadow-*` | `shadow-*` |
| `--inset-shadow-*` | `inset-shadow-*` |
| `--drop-shadow-*` | `drop-shadow-*` |
| `--blur-*` | `blur-*` |
| `--breakpoint-*` | `sm:`, `md:`, `lg:`, etc. responsive variants |
| `--container-*` | `@sm:`, `@md:`, etc. container query variants |
| `--animate-*` | `animate-*` |
| `--ease-*` | `ease-*` |
| `--perspective-*` | `perspective-*` |
| `--width-*` | `max-w-*` (max-width named sizes) |
| `--z-*` | `z-*` |

---

*Generated for Tailwind CSS v4.2. Arbitrary values `[value]` and arbitrary properties `[property:value]` can represent any CSS property not covered above.*
