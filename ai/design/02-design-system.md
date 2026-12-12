# Design-system use contract

Platform-neutral contract for applying this design thinking through the design system that exists in the consuming product.

> **Normative language:** `[MUST]` is mandatory; `[SHOULD]` is the default unless a concrete product reason justifies departure; `[MAY]` is optional; `[NOTE]` is non-normative and cannot override a rule. A marker governs only its paragraph or list item and any unmarked entries in one list, table, or code block it directly introduces; it never crosses a paragraph or heading boundary. Unlabelled prose with no inherited marker is `[NOTE]`. See `00-start-here.md` for the canonical definitions, precedence, and conflict handling.

[MUST] Read the relevant section before selecting, configuring, composing, changing, or replacing a design-system component, pattern, token, theme role, or layout foundation.

[MUST] Keep binding cross-cutting behavior in its owning portable rule; use this document to explain how those rules apply to design-system discovery and use.

## Framework authority and evolution

[MUST] Apply the same component rules to features, fixes, refactoring and cleanup. Check supported options and available upgrades first. Never simulate a missing capability with a consumer workaround, even temporarily. When a gap appears, pause the affected work, explain the gap and recommend either an improvement to the shared component or a genuinely product-specific design. Obtain explicit approval for that scope before proceeding. A custom design must respect shared component boundaries. During cleanup, replace existing workarounds with supported options where authorised, flag unresolved gaps and verify the result in the consuming product.

[NOTE] A shared framework acts as the lead designer and lead developer for its consumers. It establishes how shared assets look, behave, and fit together so that current and future products inherit one coherent design and engineering philosophy. Its purpose is to make excellent products possible at scale, not to accumulate accommodations for individual sites.

[MUST] Treat the framework's documented design and engineering contracts as the boundary of consumer freedom. Consumers choose content, domain behavior, workflows, and composition through supported assets, configuration, and extension points. Product ownership does not grant authority to fork those contracts, patch internals, or create a competing visual or structural system. This applies to the framework's own host product as well as external consumers.

[MUST] Evaluate a consumer request as evidence of a need, not an automatic requirement for the framework. Before accepting a framework change, establish the underlying problem, why supported composition or adapting the product cannot meet it, and how a coherent capability would serve other plausible consumers while preserving the established philosophy, ownership boundaries, and maintainability. One real consumer can expose a general need; speculative flexibility and a growing collection of props are not evidence of value.

[MUST] Accept only changes that make sense as part of the framework independently of the requesting site. Reject site-specific branches, escape hatches, compatibility accommodations, and exceptions that weaken its contracts, even when hidden behind a generic option name. If the need does not fit, keep the framework intact and adapt the consumer's design. Rejection, a smaller composition, and leaving a sound capability unchanged are valid outcomes.

[MUST] Separate fit from authority to act. A worthwhile framework improvement still requires explicit framework-authoring scope and must be implemented at its canonical owner, documented, verified for broader use, and delivered through the established package process. Never treat a consumer feature request as that authorization. Consumers migrate to the approved contract; the framework does not bend to preserve stale or incorrect use.

[NOTE] A square corner profile can be a coherent framework capability: many unrelated products can use the same shape policy while the rounded default remains intact. A route-specific selector that squares one site's card, or a flag that bypasses that card's state behavior, does not qualify. A product-specific workflow may remain local when it composes supported assets and owns only product behavior; reuse does not require moving every feature into the framework.

## Learning from design corrections

[MUST] During active work, examine a concrete design correction when it happens. Use the owner's comment or their relevant before-and-after change to identify what became easier, clearer, or more consistent for the person using the product. Distinguish observed behavior from an inferred reason. Limit inspection to the affected workflow.

[MUST] Validate a candidate lesson before adding it to shared guidance:

1. Identify the decision the correction improves and the evidence for its effect. Check a claim about an interaction against observed behavior or a relevant test. Verify a claim about an API or capability against its public contract.
2. Find the guidance and resources an agent would use to make that decision today. Check the candidate against the design and engineering philosophy, existing rules, supported components, patterns, and helpers. Explain what the current guidance missed or made hard to find.
3. Apply the proposed guidance to another plausible consumer with different content or implementation, then identify a case where the advice should stop applying. The guidance must help an agent choose a supported approach using the resources available in its own product.

[MUST] Keep a candidate out of shared guidance while evidence or general fit is missing. If two plausible interpretations would lead to different decisions, or applicable authorities conflict, ask one focused question. A clear correction can meet these checks on its first occurrence.

[MUST] During authorised guidance work, including a standing documentation grant from the authoring repository's owner, make the smallest useful update in the same task. Improve an existing rule, example, or discovery pointer at its source when that addresses the cause. Add a rule only when a reusable decision is missing. If the guidance already makes the decision clear, apply it to the work. Keep product-specific choices with their product. From a consumer checkout, surface a general lesson to the framework owner through the product's permitted handoff.

[MUST] Read the proposed edit as instructions for a consumer that lacks the original conversation. Verify that it leads to the intended decision in the original case, transfers to the other consumer, and respects the boundary case. Run the owning documentation checks and verify any affected resource references before accepting the edit. When guidance changes, tell the owner briefly what decision future work will inherit and where it was recorded.

## Component words describe roles

[NOTE] Under `RULE-ID: system.component-terms`, a component-family word such as button, icon button, dialog, tabs, menu, tooltip, table, or detail panel describes a semantic role. It does not prescribe a component name, import, property, class, markup shape, rendering technology, or internal implementation.

[NOTE] A product may provide a dedicated icon-button component, configure its ordinary button component for icon-only use, or compose the role from supported button and icon capabilities. Those implementations are equivalent only when they preserve the required role, behavior, state, hierarchy, accessibility, and visual character.

[MUST] Apply `RULE-ID: system.component-terms` and `RULE-ID: system.component-resolution` whenever this corpus names a component family.

## Discover the consuming product's system

[MUST] Establish what the consuming product actually supports before choosing an implementation. Inspect the smallest relevant set of local evidence:

- local product and repository instructions
- local design-system documentation and examples
- installed UI dependencies and shared modules
- exported or otherwise supported components and patterns
- semantic tokens and theme foundations
- nearby established usage that demonstrates the current supported contract

[MUST] Prefer authoritative documentation and supported use over guesses based on names or visual similarity.

[MUST] Do not assume that a familiar component name exists, that two platforms expose the same options, or that a visually similar local example fulfills the same behavioral role.

[MUST] When local evidence conflicts, apply the precedence in `00-start-here.md`; surface unresolved binding conflicts instead of silently blending them.

## Resolve a component role

[MUST] Apply `RULE-ID: system.component-resolution` without skipping from discovery to custom UI, and apply `RULE-ID: system.default-first` at every supported step.

[NOTE] For example, an icon-only button may resolve through a dedicated local component, an ordinary button's supported icon-only configuration, or a supported composition. A different code shape is not a reason to skip the binding resolution process.

[MUST] Apply `RULE-ID: system.shared-owner` and `RULE-ID: system.no-external-patches` when the resolution process exposes a repeatable local-system gap.

## Product chain

[MUST] Nothing user-facing skips this chain:

```text
purpose → role → information → component role → local implementation → semantic token
```

[MUST] Decide why the information exists and who owns it before choosing a component role. [MUST] Resolve the role through the local design system before tuning presentation.

[NOTE] Beginning from a favorite style, a copied implementation, or an assumed component name starts at the wrong layer.

## Required relationship and attention check

[MUST] Before selecting components and again before handing off a design, apply the following check to each material task group. Keep a compact decision record in working notes or the existing brief; this is not a new user-facing checklist or approval step.

| Check         | Decision to establish                                                                                                                                                                                     | Owning rules                                                                                           |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Relationship  | What does each action affect, and which field owns each hint? Keep that group together.                                                                                                                   | `RULE-ID: layout.relationships`, `RULE-ID: forms.action-scope`, `RULE-ID: field-hints.start-alignment` |
| Feedback      | What already communicates activity, completion, or failure, including the surrounding platform? Identify any remaining need.                                                                              | `RULE-ID: interaction.visible-response`, `RULE-ID: feedback.sufficient`                                |
| Removal       | What would the user lose if each optional text, control, or container disappeared? No loss means remove it. Check the visible words against their surrounding context as well as removing whole elements. | `RULE-ID: content.scannable`, `RULE-ID: copy.minimal-first`, `RULE-ID: copy.no-context-restatement`    |
| Repeat action | Can the original available control already repeat or retry the same action?                                                                                                                               | `RULE-ID: interaction.repeat-action`                                                                   |

[MUST] Evaluate these checks on an assembled visual arrangement with the actual visible labels and hint text, not only a list of components or intentions. A compact spatial sketch in the working notes is enough; no extra user-facing deliverable is required. For a field and its action, show their order, shared row, input/button alignment, and the hint’s attachment to the field. Align the action with the input box, not the combined height of input and hint. Use `RULE-ID: copy.labels.object` and `RULE-ID: copy.buttons.object` to trim wording in that visible context.

[MUST] Resolve failed checks before handoff. An unknown that could change the experience remains unresolved; do not invent a need to justify an optional element. Reapply the check to the actual rendered result during implementation and Custodian's completion review, because a clean brief does not establish a clean interface.

## Ownership and composition

[MUST] A shared component owns its internal structure, presentation, internal spacing, reachable states, and interaction behavior. A container owns placement, width, surrounding gap, and page composition.

[MUST] A shared component is responsible for being correct, complete, and predictable; using it correctly is the consumer's responsibility. A component never adds a defensive branch, tolerated bad input, or absorbing structure so that consumer misuse still looks acceptable. It makes correct use obvious, fails clearly otherwise, and the misuse is fixed at the call site.

[MUST] Use documented component boundaries. Do not reach into internal structure through deep selectors, inline visual patches, specificity escalation, duplicated token values, or wrapper tricks.

[MUST] Keep a focused change within its accepted owner. Using another component's supported behavior does not expand scope; changing that component does.

[MUST] A hidden or inactive component is inert. It does not react to global keyboard shortcuts, Escape, outside interaction, or other document-level behavior while absent from the visible experience. Once dismissal begins, an overlay accepts no further user action and preserves its established interaction boundary until teardown: a modal or otherwise blocking overlay continues to block lower surfaces, while a non-modal overlay preserves its documented outside interaction.

[MUST] When nested overlays are open, visual stacking and interaction ownership follow the same opening order. The topmost visible, active overlay alone owns and consumes Escape. An eligible dismissal follows the same controlled cancel or close path as its visible action; an overlay that cannot dismiss still consumes Escape before it can reach a lower overlay or page handler, and one keypress produces at most one action.

[MUST] Resolve any consumer-interceptable user cancellation or dismissal synchronously before the surface emits its established outcome or changes visibility, state, overlay ownership, motion, or focus. When the consumer blocks dismissal, preserve the original surface's rendering, state, open state, and overlay registration, and run no closing focus restoration or fallback. A nested confirmation opened by the handler may then take top interaction and focus ownership. When unblocked, preserve the established close behavior. Programmatic closure, destruction, and task-completion routes bypass user-dismissal interception.

[MUST] Restore focus only after a closing child overlay has torn down and the surviving surface's focus maintenance has settled. A newly opened top overlay takes precedence; otherwise the exact invoking control is the final focus target when it remains connected, visible, and focusable. When it does not, use a deterministic target inside the owning surviving parent surface, never the document body or unrelated content.

## Defaults and supported variation

[MUST] Show normal product use in the default state. Defaults are not maximal demonstrations, unusual scenarios, or invitations to expose every possible option.

[MUST] Prefer the minimum supported configuration. Add variation only when it expresses a meaningful difference in structure, intent, density, size, placement, state, or behavior.

[MUST] Keep the difference between these concepts clear even when the local implementation names them differently:

- semantic intent, such as primary, success, warning, or danger
- direct hue as user-facing data or choice
- structural variation
- functional or platform behavior
- information density
- physical size
- placement or alignment

[SHOULD] Prefer positive, user-concept options and intent-named events when changing a shared component's supported contract. [MUST] Do not require these exact words when the local system has an established alternative vocabulary.

[MUST] Apply `RULE-ID: system.component-state-contract` whenever a chosen component exposes a supported state.

[MUST] Apply `RULE-ID: system.no-empty-chrome` whenever optional content or supported variation can leave a user-facing control, wrapper, overlay, container, or surface without a visible purpose. [MUST] Invalid supported-option combinations fail clearly at the owning component instead of rendering misleading chrome.

## Semantic tokens and themes

[MUST] Before selecting or changing styling values, apply `RULE-ID: tokens.direct-global`, `RULE-ID: tokens.semantic`, and `RULE-ID: tokens.new-global`. Read the consuming product's token definitions and documented purposes; names and resolved values may differ by platform.

[MUST] Keep semantic intent distinct:

- neutral for ordinary content and state
- primary for the main forward action in one action region
- accent for rare supporting emphasis, never a second primary
- success for completion or health
- warning for caution
- danger for destructive or risky intent
- information for neutral explanatory status

[MUST] Use direct hue only when hue itself is data or a user choice, such as a chart series, swatch, avatar, or chosen tag color.

[MUST] Use surface, text, border, overlay, elevation, spacing, typography, radius, and motion tokens according to the roles defined by the consuming product.

[MUST] Themes may change resolved color, typography, density, corner character, borders, frost, depth, and motion. They do not change a component's semantic role, state, behavior, accessible target, content hierarchy, or consequence.

[MUST] Components do not branch on a named theme or expose theme-specific styling controls. They consume stable semantic roles and let the theme resolve their visual character.

[MUST] Apply `RULE-ID: tokens.semantic`, `RULE-ID: tokens.theme-ready`, `RULE-ID: color.semantic-intent`, `RULE-ID: color.intent-vs-hue`, and `RULE-ID: accessibility.color-independent` to token and color choices.

## Spacing, type, radius, and depth

[MUST] Follow the consuming product's tokenized spacing rhythm. [SHOULD] Use closer spacing for strong relationships, more space for separate or visually heavier groups, and the largest pauses only for real mental or page-level shifts.

[SHOULD] When the product does not establish a more specific rhythm, start with 8px for close text-like relationships and 16px for separate or visually heavier groups. [SHOULD] Fit typography perceptually rather than forcing it onto the spacing grid.

[MUST] Use typography to express real hierarchy. Reserve display treatment for a genuine editorial or marketing headline; ordinary product titles, section headings, dialogs, labels, and body content use the product's application type roles.

[SHOULD] Use ordinary body text for most component copy. Reserve smaller roles for labels, helper text, metadata, captions, badges, shortcut keys, chart ticks, and other genuinely secondary content.

[MUST] Use radius and shadow according to their semantic roles. [SHOULD] Reserve stronger depth for floating surfaces; grounded regions rely on surfaces, spacing, opacity, and restrained boundaries.

[MUST] Apply `RULE-ID: tokens.radius-perception` in `03-ux-rules.md` when choosing corner radii for differently sized elements and verifying browser fallbacks.

[MUST] Motion uses the consuming product's named motion roles and clarifies state, orientation, or continuity. It never delays interaction or moves the page around someone who is reading.

## Layout foundations

[MUST] Use the consuming product's documented application shell, layout components, spacing tokens, breakpoints, and supported viewport range.

[SHOULD] Let ordinary product surfaces use the available canvas. Cap a specific readable text block when needed rather than imposing an arbitrary narrow shell on every page.

[SHOULD] Use the local stack, inline, grid, split, or equivalent layout capabilities for ordinary composition. [SHOULD] Use normal flow before manual positioning.

[MUST] Use defined stacking roles only for genuine layers such as overlays, anchored surfaces, and navigation planes.

[MUST] Apply `RULE-ID: layout.component-spacing`, `RULE-ID: layout.start-alignment`, `RULE-ID: layout.breathing-room`, `RULE-ID: layout.supported-viewports`, and `RULE-ID: layout.no-page-horizontal-scroll` to applicable layout work.

## Utility classes

[NOTE] A utility class is a single-purpose, token-backed helper the product exposes for elements an author writes by hand. Utilities exist for freedom at the edges of the system, not as a parallel styling language.

[MUST] Follow the authoring hierarchy: component first, layout primitive second, utility last. Reach for a utility only when no supported component, pattern, or layout capability expresses the intent.

[MUST] Follow the consuming system’s documented utility precedence. An explicit utility may override presentation on the element carrying that class when the system supports it. Do not use descendant selectors or DOM manipulation to reach inside a sealed component. A component defect or missing internal styling capability is fixed in its owning layer, or logged for its owner.

[MUST] Keep utilities within the token-selection contract in `RULE-ID: tokens.semantic` and the direct-use contract in `RULE-ID: tokens.direct-global`. A permitted direct value never authorises a utility or inline style that patches a shared component from outside.

[SHOULD] Treat more than three utilities on one element as a design smell: the composition is trying to be a component or pattern. Stop, use or propose the owning construct, and log the gap where the product tracks them.

[NOTE] A page built mostly from utilities has inverted the hierarchy even if every individual class is legal. The reviewable signal is proportion: utilities should read as occasional annotations on an otherwise component-composed surface.

## Accessibility and reachable state

[MUST] Treat `RULE-ID: system.reachable-states`, `RULE-ID: accessibility.keyboard`, `RULE-ID: accessibility.focus`, `RULE-ID: accessibility.semantic-structure`, `RULE-ID: accessibility.control-name`, `RULE-ID: accessibility.color-independent`, and `RULE-ID: interaction.unavailable` as acceptance criteria for every applicable component role.

[MUST] Keyboard focus remains distinct and visible. Pointer interaction does not permanently suppress the next keyboard focus indication.

[MUST] Account for every state the chosen local implementation can actually reach, including relevant default, hover, focus, active, selected, disabled, loading, empty, success, warning, and error behavior.

[MUST] A composition inherits the accessibility obligations of the semantic role it fulfills. Combining existing pieces does not reduce focus, keyboard, naming, state, or dismissal requirements.

## Icons

[MUST] Use the consuming product's established icon system when it has one. Keep icon style, optical size, stroke or fill character, and alignment consistent with nearby supported use.

[MUST] Treat icons as supporting communication. An unfamiliar or consequential action keeps visible text; an icon-only control still has a specific accessible name and a forgiving target.

[MUST] Do not copy an icon implementation from another platform merely because the semantic icon is similar.

## Verification and documentation

[MUST] When shared behavior changes, update every affected local source of truth together: implementation, documented capabilities, examples or reference surfaces, usage guidance, and relevant tests.

[MUST] Verify the claims that matter to the chosen role. Use tests for behavior, integration checks for supported use, and rendered interaction for layout, focus, keyboard, responsive, or accessibility behavior that cannot be established confidently from inspection.

[MUST] Probe the reachable risks rather than a ceremonial checklist. Relevant probes include empty and missing values, long and unbroken content, narrow and wide layouts, disabled and loading behavior, pointer and keyboard interaction, dismissal, invalid combinations, and nested overlays.

## Smells to stop

[MUST] Stop when you encounter any of these conditions:

- a custom implementation created before inspecting the local design system
- an assumed component name treated as a required implementation
- a copied component from another platform despite an adequate local capability
- a feature-level replacement for an established shared component or pattern
- a consumer reaching into shared-component internals
- a shared component defending itself against consumer misuse instead of the consumer being fixed
- an unexplained departure from local defaults or established usage
- raw visual values where suitable semantic tokens exist
- multiple primary actions in one action region
- color-only meaning, hidden focus, or false hover affordance
- a composition that drops behavior or accessibility required by its semantic role
- a custom fallback that introduces a second visual language

[MUST] Return to `RULE-ID: system.component-resolution`, fix the available owner when scope permits, or surface the ownership boundary. [MUST] Do not polish over the cause.
