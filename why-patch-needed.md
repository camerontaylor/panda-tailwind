Answer: Yes, the local patch IS needed — the official API is inadequate

The @webfront/panda-tailwind plugin at packages/panda-tailwind/src/index.ts does this:

'utility:created'({ configure }) {
configure({
toClassName: toTailwindClassName,  // ← NOT part of official PandaCSS API
})
}

The official utility:created hook's configure() callback only accepts one option: toHash — a function for customizing the hashing of class names (used when hash: true is enabled in config).
The toClassName option your plugin passes is a custom extension that requires the local `@pandacss/core` patch in `patches/@pandacss__core@1.9.1.patch`.

★ Insight ─────────────────────────────────────

Why toHash can't do what you need:
- toHash only runs when hash: true is set in panda.config — it transforms class names into opaque hashes (e.g., d_flex → cqIxnj). It's a post-processing step on already-generated names.
- Your plugin needs to control the naming algorithm itself — mapping (property: 'display', value: 'flex') → 'flex' instead of Panda's default d_flex. This is fundamentally different from
  hashing an already-named class.

Why tokens:created can't help either:
- tokens:created lets you customize token name formatting (e.g., $colors-blue-600), but tokens are design token values, not atomic class names. Changing how tokens are named doesn't affect
  how css({ display: 'flex' }) generates its class string.

What the utility className config property does:
- Per-utility className in defineConfig({ utilities: { ... } }) lets you set a static prefix string (e.g., className: 'rounded' → rounded-sm). But it's a static string, not a function — you
  can't dynamically compute 'flex' for display: flex and 'hidden' for display: none from a single utility definition. The display property would need its own custom utility definition for
  each value, which defeats the purpose.

─────────────────────────────────────────────────

Summary of all official hooks vs. your requirement

┌─────────────────────────────────────────────────┬─────────────────────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────┐
│                      Hook                       │              What it controls               │                          Could it replace toClassName?                          │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ utility:created + configure({ toHash })         │ Hash obfuscation of already-generated names │ No — runs too late, only when hash: true                                        │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ tokens:created + configure({ formatTokenName }) │ Token path formatting ($colors-blue-600)    │ No — affects token names, not class names                                       │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ config:resolved                                 │ Merge/modify the resolved config object     │ No — can't inject a naming function                                             │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ codegen:prepare / codegen:done                  │ Generated file artifacts                    │ No — operates on files, not class naming                                        │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ cssgen:done                                     │ Final CSS string output                     │ No — could search-replace but extremely fragile                                 │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ parser:before / parser:after                    │ Source file parsing                         │ No — about extraction, not naming                                               │
├─────────────────────────────────────────────────┼─────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────┤
│ Per-utility className property                  │ Static prefix per utility                   │ Partially — but only a fixed string, not a (property, value) => string function │
└─────────────────────────────────────────────────┴─────────────────────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────┘

The patch is justified

Your plugin needs a (property: string, value: string) => string hook at the point where Panda decides what to name an atomic class. The official API has no such hook. The toClassName
extension in your fork is the correct integration point — it intercepts naming at exactly the right stage.

The only alternative without a fork would be to redefine every single PandaCSS utility with a custom className prefix in defineConfig({ utilities }), essentially reimplementing Panda's
entire default preset. That's what the panda-preset-unique-utilities project does — but it only achieves unique-per-property names, not arbitrary Tailwind-compatible names like hidden for
display: none.

Bottom line: the plugin still needs a patched `@pandacss/core` unless PandaCSS upstream adds a `toClassName` (or equivalent) option to the `utility:created` configure callback.

Sources:
- PandaCSS Hooks Documentation
- PandaCSS Utilities Customization
- panda-preset-unique-utilities
- Panda v0.37.0 Release Notes
