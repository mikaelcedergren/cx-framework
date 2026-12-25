# UX rules

Portable cross-cutting rules. Search by `RULE-ID:`, `SCOPE:`, `TYPE:`, `TOPIC:`, or keyword. User-facing language rules live only in `05-copy-and-microcopy.md`; component-specific behavior lives only in `04-component-rules.md`.

> **Normative language:** `TYPE: MUST` is mandatory; `TYPE: SHOULD` is the default unless a concrete product reason justifies departure; `TYPE: MAY` is optional. `DESCRIPTION` is `[NOTE]`; `[NOTE]` is non-normative and cannot override a rule. A marker governs only its paragraph or list item and any unmarked entries in one list, table, or code block it directly introduces; it never crosses a paragraph or heading boundary. Unlabelled prose with no inherited marker is `[NOTE]`. See `00-start-here.md` for the canonical definitions, precedence, and conflict handling.

## System and component ownership

RULE-ID: system.mental-model SCOPE: global TYPE: MUST TOPIC: system RULE: Organize the experience around the user's mental model. DESCRIPTION: Product structure, naming, grouping, and sequence must not expose internal ownership or backend shape.

RULE-ID: system.semantic-coherence SCOPE: global TYPE: MUST TOPIC: system RULE: Make the interface's purpose, visible structure, and behavior form one coherent model. DESCRIPTION: A locally plausible element is still wrong when its name, contents, grouping, scope, persistence, or consequence contradicts the user's task or the surrounding surface. Treat interface choices inherited from a request, prototype, or component inventory as hypotheses unless product truth or an explicit owner decision fixes them under the precedence in 00-start-here.md; their presence is not evidence of user value.

RULE-ID: system.surface-purpose SCOPE: product-interface TYPE: MUST TOPIC: system RULE: Establish each view, panel, tab, pattern, and component's responsibility from the product's design philosophy and information architecture before adding information or actions. Include only what serves that responsibility, and let nested areas narrow their parent's purpose. Decide placement by purpose, never convenience alone. DESCRIPTION: Ask what the surface is responsible for, whether the proposed capability serves that responsibility, and whether another view owns the task; system.workflow-home governs the boundary between contextual actions and a full workflow.

RULE-ID: system.workflow-home SCOPE: product-interface TYPE: MUST TOPIC: navigation RULE: Give each full workflow one designated home. Allow a contextual quick action only when it serves the current surface's purpose and the information available there is sufficient for a sound, self-contained decision. From another surface, when the user's task calls for broader assessment, managing multiple items, or context beyond that surface, direct them to the workflow's home at the relevant entity and destination. Do not recreate the full workflow in embedded controls, dialogs, drawers, or another page, even through a reused component. DESCRIPTION: Starting or pausing one item may belong in its detail panel; comparing items or gathering more evidence belongs in the main view responsible for that work. Quick describes an isolated judgment, not a short duration or low click count. Information and contextual links may appear in several places without duplicating workflow responsibility.

RULE-ID: system.use-existing SCOPE: design-system TYPE: MUST TOPIC: system RULE: Start with the consuming product's established tokens, components, patterns, and documented behavior. DESCRIPTION: Inspect the local system before choosing an implementation; familiar supported pieces reduce drift and transfer learned behavior across the product.

RULE-ID: system.default-first SCOPE: design-system TYPE: MUST TOPIC: system RULE: Begin with the chosen local component's defaults and the minimum supported configuration needed. DESCRIPTION: Change a default only when it fails to express a clear requirement in the current context; when several choices work, keep the default. The existence of another option or example is not a reason to use it.

RULE-ID: system.component-terms SCOPE: design-system TYPE: MUST TOPIC: components RULE: Treat component-family terms as semantic roles rather than implementation names. DESCRIPTION: A term such as button, dialog, tabs, or icon button describes the user-facing capability and behavior to find in the consuming product; it never prescribes a selector, import, property name, class, platform primitive, or internal structure.

RULE-ID: system.component-resolution SCOPE: design-system TYPE: MUST TOPIC: components RULE: Resolve every component role through the consuming product's established design system before creating custom UI. DESCRIPTION: Inspect local instructions, design-system documentation, dependencies, supported components, and nearby established use; follow this order without skipping a stage: (1) choose the closest existing component, (2) use a supported configuration, (3) use a supported composition, (4) adapt the design to the system's available capabilities, and (5) create the smallest custom solution only as a last resort where the owning system permits custom UI and with the approval required by Framework authority and evolution in `02-design-system.md`, while preserving local tokens, states, interaction behavior, accessibility, and visual character. This fallback never authorizes a substitute for a shared framework capability or a site-specific exception; surface a rejected or out-of-scope need.

RULE-ID: system.shared-owner SCOPE: design-system TYPE: MUST TOPIC: components RULE: Put repeatable behavior in the nearest available shared owner when the accepted scope permits it. DESCRIPTION: Assess the general fit of a proposed shared change under Framework authority and evolution in `02-design-system.md` before extending the owner. A repeatable need does not automatically belong in the framework. When the need does not fit, the owner is unavailable, or the change is outside scope, surface the boundary; the fallback order in `RULE-ID: system.component-resolution` never permits bypassing it.

RULE-ID: system.sealed-components SCOPE: design-system TYPE: MUST TOPIC: components RULE: Keep component internals sealed from consumers. DESCRIPTION: Consumers control placement and composition, not internal templates, styles, padding, or state logic.

RULE-ID: system.no-external-patches SCOPE: design-system TYPE: MUST TOPIC: components RULE: Do not repair a component through consumer overrides. DESCRIPTION: Deep selectors, inline visual fixes, specificity battles, duplicated token values, and wrapper hacks hide the owning defect.

RULE-ID: system.no-rechroming SCOPE: design-system TYPE: MUST TOPIC: components RULE: Express a component's appearance only through its public API, documented variants, and published customization hooks. DESCRIPTION: This binds every consumer, including a pattern composing another component. Never paint substitute chrome around or over a healthy control — no consumer-built backing surface, background, border, blur, padding shell, or partial rebuild beside it. Containers own placement, size, and visibility; the component owns everything painted inside it. When no supported option produces the needed appearance, surface the gap for framework evaluation instead of dressing the control locally; the owner grows only when the request fits its broader purpose and the change is authorized.

RULE-ID: structure.category-integrity SCOPE: named-surface TYPE: MUST TOPIC: hierarchy RULE: Make every named group or surface fulfill the promise created by its label and pattern. DESCRIPTION: Include the relevant peer capabilities inside its task boundary, place deliberately separate peers somewhere predictable, or narrow or remove the wrapper when only one function remains; never fill the category with unrelated behavior or expose every possible option merely because it exists.

RULE-ID: system.reachable-states SCOPE: design-system-component TYPE: MUST TOPIC: state RULE: Define every state the component can actually reach. DESCRIPTION: Account for relevant default, hover, focus, active, selected, disabled, loading, empty, success, warning, and error behavior without inventing impossible states. Handling a state does not require a separate visible surface; success may return to the ordinary usable state when its outcome is already clear.

RULE-ID: system.component-state-contract SCOPE: design-system-component TYPE: MUST TOPIC: state RULE: Use each component's supported state presentation as a complete contract. DESCRIPTION: Activate documented loading, selected, on or off, disabled, success, error, and other states without consumer-authored changes to the component's label, icons, structure, feedback, or state treatment, and do not narrate or duplicate state the component already communicates; if a required state is missing, surface the gap to the owning design system instead of improvising a local substitute.

RULE-ID: system.no-empty-chrome SCOPE: global TYPE: MUST TOPIC: state RULE: No user-facing element may render empty or without enough visible content or an explicit visible state to explain its purpose. DESCRIPTION: This includes every control, overlay, container, surface, and optional wrapper. Accessible naming alone is insufficient: each interactive control needs visible text, an icon, or another perceivable signifier. An empty optional wrapper does not render. A dialog, dropdown, popover, or similar surface without meaningful content either shows a meaningful empty, loading, or error state or does not render.

RULE-ID: system.visual-behavior-contract SCOPE: global TYPE: MUST TOPIC: consistency RULE: Make elements that look alike behave alike. DESCRIPTION: Visual similarity teaches a behavioral expectation that must transfer across the product.

## Completion review

RULE-ID: delivery.custodian-review SCOPE: feature-completion TYPE: MUST TOPIC: quality RULE: Automatically obtain Custodian review of the current finished output after implementation and verification, and require Pass before an unqualified feature-completion claim. DESCRIPTION: This review is automatic after implementation and verification; no separate user request is needed. Review the current delivered result and relevant evidence, including rendered UI and observed interactions when the feature has an interface. A plan, self-assessment, passing build, or test suite alone is not completion approval. Resolve findings through the owning skill and re-review affected output; a material change invalidates its earlier verdict. Missing required evidence leaves the feature unverified, not done.

## Accessibility and perception

RULE-ID: accessibility.usability-precedence SCOPE: global TYPE: MUST TOPIC: accessibility RULE: Preserve efficient interaction and accessible operation for the actual audience. DESCRIPTION: Check precision, speed, keyboard access, magnification and assistive feedback together. Escalate a genuine conflict to the component owner before sacrificing an interaction path.

RULE-ID: accessibility.keyboard SCOPE: interactive TYPE: MUST TOPIC: accessibility RULE: Make every interactive element keyboard reachable. DESCRIPTION: Links, controls, menus, dialogs, and composite widgets must support appropriate keyboard operation.

RULE-ID: accessibility.focus SCOPE: interactive TYPE: MUST TOPIC: accessibility RULE: Keep keyboard focus clearly visible. DESCRIPTION: The focused element and current position must be perceivable without relying on pointer hover.

RULE-ID: accessibility.logical-order SCOPE: interactive TYPE: MUST TOPIC: accessibility RULE: Keep focus order aligned with the visual and task sequence. DESCRIPTION: Keyboard navigation must not jump unpredictably or enter hidden content.

RULE-ID: accessibility.color-independent SCOPE: global TYPE: MUST TOPIC: accessibility RULE: Encode meaning through more than color alone. DESCRIPTION: Pair hue with text, icon, shape, position, pattern, or another perceivable signal.

RULE-ID: accessibility.contrast SCOPE: global TYPE: MUST TOPIC: accessibility RULE: Preserve readable contrast in real viewing conditions. DESCRIPTION: Text, icons, focus, boundaries, and state indicators must remain perceivable beyond an ideal display.

RULE-ID: accessibility.semantic-structure SCOPE: global TYPE: MUST TOPIC: accessibility RULE: Match semantic structure to visual structure. DESCRIPTION: Headings, labels, landmarks, tables, and controls must expose the relationships users can see.

RULE-ID: accessibility.control-name SCOPE: interactive TYPE: MUST TOPIC: accessibility RULE: Give every interactive control a specific accessible name. DESCRIPTION: Prefer visible action text when an unfamiliar control needs explanation; icon-only controls still need a programmatic name.

RULE-ID: accessibility.target SCOPE: interactive TYPE: SHOULD TOPIC: accessibility RULE: Give interactive elements a forgiving natural target. DESCRIPTION: Increase the control's own hit area instead of placing invisible overlays above nearby content.

RULE-ID: accessibility.motion-preference SCOPE: motion TYPE: MUST TOPIC: accessibility RULE: Respect reduced-motion preferences. DESCRIPTION: Remove or simplify non-essential movement without hiding state change.

RULE-ID: accessibility.no-flashing SCOPE: motion TYPE: MUST TOPIC: accessibility RULE: Do not use flashing animation. DESCRIPTION: Flashing can harm users and is never required to communicate ordinary product state.

## Interaction, trust, and state

RULE-ID: interaction.visible-response SCOPE: interactive TYPE: MUST TOPIC: feedback RULE: Give every user action a perceivable response without duplicating an outcome already communicated. DESCRIPTION: Immediate state, progress, navigation, resulting content, or reliable browser or operating-system feedback can provide the response; apply `RULE-ID: feedback.sufficient` before adding a message.

RULE-ID: interaction.data-change SCOPE: data-change TYPE: MUST TOPIC: trust RULE: Make the intent and outcome of every data change visible. DESCRIPTION: Before an edit, move, toggle, or automated choice acts, users must understand what will change; afterward, show the resulting state.

RULE-ID: interaction.control-semantics SCOPE: interactive TYPE: MUST TOPIC: trust RULE: Make a control's visible category match the kind, scope, and lifetime of change it performs. DESCRIPTION: Users must be able to predict from its label, placement, appearance, and convention whether it refines a view, changes selection, edits an entity, saves a preference, or affects persistent system behavior; a view-refinement control may preserve view state but must never silently mutate the entities shown.

RULE-ID: interaction.truthful-state SCOPE: global TYPE: MUST TOPIC: trust RULE: Show only state and progress the system actually knows. DESCRIPTION: Never fabricate completion, capability, certainty, or measured progress for reassurance.

RULE-ID: interaction.preserve-work SCOPE: forms TYPE: MUST TOPIC: trust RULE: Preserve user-entered work after validation and request failures. DESCRIPTION: After a failed save, keep the information people typed so they can recover without starting over.

RULE-ID: interaction.unsaved-warning SCOPE: unsaved-work TYPE: MUST TOPIC: trust RULE: Warn before navigation or closure can discard unsaved work. DESCRIPTION: Preserve platform-native protection and add product-level guards when changed content would otherwise be lost.

RULE-ID: interaction.destructive-intent SCOPE: destructive-action TYPE: MUST TOPIC: trust RULE: Require deliberate intent before destructive or irreversible action. DESCRIPTION: Friction and consequence should scale with risk and reversibility.

RULE-ID: interaction.consequence SCOPE: destructive-action TYPE: MUST TOPIC: trust RULE: Make destructive consequence clear before commitment. DESCRIPTION: The user must understand what changes, what remains, and whether recovery is possible.

RULE-ID: interaction.exit-parity SCOPE: opt-out TYPE: MUST TOPIC: trust RULE: Make leaving no harder than joining. DESCRIPTION: Unsubscribing, deleting an account, downgrading, and disabling a feature must not gain obstructive steps beyond safety checks required by the consequence.

RULE-ID: interaction.data-transparency SCOPE: data-collection TYPE: MUST TOPIC: trust RULE: Make data collection and its purpose plainly discoverable. DESCRIPTION: State what is collected and why without burying the explanation in deep settings or an unreadable policy.

RULE-ID: interaction.expectation-warning SCOPE: unfamiliar-behavior TYPE: MUST TOPIC: trust RULE: Warn before behavior must depart from an established expectation. DESCRIPTION: Signpost the difference before the user acts instead of explaining a surprising outcome afterward.

RULE-ID: interaction.unavailable SCOPE: interactive TYPE: MUST TOPIC: state RULE: Hide irrelevant actions and explain temporarily unavailable ones. DESCRIPTION: A disabled action is useful only when the user can understand and potentially resolve its blocker.

RULE-ID: interaction.secondary-utilities-overflow SCOPE: secondary-action TYPE: MUST TOPIC: hierarchy RULE: Put occasional utility actions such as copy or export inside the overflow menu instead of presenting them as persistent buttons beside it. DESCRIPTION: Keep visible action space for the current primary task; expose a secondary utility directly only when the product explicitly identifies it as a frequent primary task.

RULE-ID: interaction.repeat-action SCOPE: interactive TYPE: MUST TOPIC: interaction RULE: Reuse an available, understandable original control for repeating or retrying the same action. DESCRIPTION: Add a separate action only when it serves a distinct outcome, scope, or necessary recovery path; another location or a new success message alone does not justify a duplicate control.

## Layout, density, and surfaces

RULE-ID: layout.relationships SCOPE: layout TYPE: MUST TOPIC: layout RULE: Keep information, controls, and actions together according to what they affect. DESCRIPTION: Use proximity and alignment to make the relationship visible; preserve the group when space requires wrapping, and do not separate related parts merely because they are different component types.

RULE-ID: layout.component-spacing SCOPE: design-system TYPE: MUST TOPIC: layout RULE: Let components own internal padding and gaps, and containers own surrounding layout. DESCRIPTION: Containers control gaps between components, margins, width, placement, and page composition through supported layout capabilities. Responsive spacing follows the same boundary: a shared component owns its compact internal treatment; a consumer does not recreate or override it.

RULE-ID: layout.start-alignment SCOPE: layout TYPE: SHOULD TOPIC: layout RULE: Align ordinary content to the block start and direction-aware inline start by default. DESCRIPTION: A shared starting edge gives related elements a stable visual origin for scanning, comparison, and wrapping; choose center, end, baseline, or distributed alignment only when it materially improves the content's meaning, comparison, or operation, because available space or visual symmetry alone does not justify the departure.

RULE-ID: layout.breathing-room SCOPE: layout TYPE: MUST TOPIC: density RULE: Preserve visible breathing room between distinct adjacent elements. DESCRIPTION: Choose a tokenized gap by relationship and visual weight; a declared gap does not satisfy this rule when independently perceivable elements still render as touching or near-touching. EXCEPT: Parts may meet only when contact itself communicates a documented connected composite or an intentional continuous structure such as a table grid, chart, or full-bleed surface; text and controls within that structure still require deliberate internal insets.

RULE-ID: layout.trailing-control-cluster SCOPE: secondary-controls TYPE: MUST TOPIC: layout RULE: Group secondary and contextual controls in one compact cluster aligned to the trailing edge. DESCRIPTION: Keep peer selectors, utilities, and overflow actions together with deliberate gaps; never distribute them across the full row or create empty space merely to fill available width. EXCEPT: Separate a leading control only when the product explicitly gives it a distinct navigation, scope-setting, or primary-task role.

RULE-ID: layout.no-page-horizontal-scroll SCOPE: layout TYPE: MUST TOPIC: layout RULE: Make ordinary pages and components fit their available width without horizontal scrolling. DESCRIPTION: Use supported responsive composition to wrap or stack content while preserving readability, controls, and relationships; page layouts fit the viewport and children fit their containers. Do not hide a layout defect with page-level horizontal overflow clipping; correct the cause in its owning layout or component within the authorized scope. EXCEPT: A bounded local region may scroll horizontally when its content or established interaction genuinely needs more width and forcing it to fit would harm meaning or use, such as a comparison table, timeline, code block, carousel, or supported scrolling tab strip. Keep that region within its container and all content reachable; the exception never makes the whole page scroll sideways.

RULE-ID: layout.supported-viewports SCOPE: layout TYPE: MUST TOPIC: layout RULE: Support the consuming product's documented viewport range using its shared responsive contract. DESCRIPTION: Reuse the design system's breakpoints and supported layout behavior for page and component adaptation, including spacing changes. Do not invent a new minimum width, breakpoint, or responsive tier inside a feature.

RULE-ID: content.scannable SCOPE: product-interface TYPE: MUST TOPIC: hierarchy RULE: Make operational interfaces scannable before they are exhaustive; retain optional text, feedback, controls, and containers only when removing them would harm successful use or necessary understanding. DESCRIPTION: Lead with the point, group related information, keep labels and text blocks brief, and reveal supporting detail only when it helps the task, consequence, recovery, or accessibility; when additional explanation has no demonstrated value, omit it. Before retaining optional text, feedback, a control, or a container, identify the uncertainty it resolves or task it enables; remove it when its absence changes neither successful use nor necessary understanding.

RULE-ID: surfaces.one-boundary SCOPE: visual-group TYPE: SHOULD TOPIC: surfaces RULE: Keep each visual group to one primary boundary; do not put a card, box, or bordered container inside another. DESCRIPTION: Flatten the composition with spacing, typography, dividers, or one shared surface instead of stacking borders, fills, shadows, and containers. EXCEPT: Nest a surface only when the user or product contract explicitly requires a distinct semantic plane.

RULE-ID: communication.context-first SCOPE: product-interface TYPE: MUST TOPIC: affordance RULE: Prefer meaning conveyed through familiar controls, icons, placement, grouping, and visible state over additional wording when the intended audience can understand the same meaning reliably in context. Use familiar icon-only actions only when their meaning is unambiguous and the component's contract permits them; keep explicit wording whenever the action, consequence, or recovery would otherwise require guessing. Preserve required field labels, accessible names, and necessary consequence or recovery information. DESCRIPTION: The interface can communicate a relationship or state without a sentence explaining it; subtlety is useful only while understanding remains clear. copy.no-convention-explanation governs redundant instructions, and feedback.sufficient governs additional messages.

RULE-ID: surfaces.light-first SCOPE: global TYPE: MUST TOPIC: affordance RULE: Start with the quietest complete interface; every visible addition must earn its place through clear user value. DESCRIPTION: Add a label, icon, badge, divider, container, border, fill, shadow, helper, or persistent control only when it materially improves understanding, task completion, discoverability, state perception, error prevention, or accessibility. If its value is uncertain, omit it until a demonstrated or explicitly requested need exists; never compromise necessary hierarchy, actions, state, consequences, form labels, accessible names, visible focus, readable contrast, or meaning beyond color.

## Tokens and color

RULE-ID: tokens.semantic SCOPE: design-system TYPE: MUST TOPIC: tokens RULE: Establish the baseline with existing global tokens used for their documented purposes. DESCRIPTION: Choose an equivalent or sufficiently close token within the intended role before using a direct value; tiny visual differences do not justify another value or token. Direct values are a last resort when no suitable equivalent or close token exists. Only an explicit instruction from the user permits departing from a token's documented purpose; the agent never invents that exception.

RULE-ID: tokens.direct-global SCOPE: design-system TYPE: MUST TOPIC: tokens RULE: Consume global tokens directly; intermediate styling variables are forbidden. DESCRIPTION: The ban applies everywhere, including components, wrappers, pages, and other local scopes, whether the intermediate holds a token reference, a literal, a derived calculation, or a changing runtime value. Customisation, reuse, variants, and runtime behaviour do not create exceptions. Set changing properties directly. Global semantic aliases within the shared token vocabulary are allowed; moving a component-specific variable into a global declaration does not make it a global token. Existing violations and documented styling hooks are not permission to introduce or reuse intermediates; surface an out-of-scope owner instead of adding a workaround.

RULE-ID: tokens.new-global SCOPE: design-system TYPE: MUST TOPIC: tokens RULE: Suggest a new global token only for an established shared purpose and obtain explicit user approval before creating it. DESCRIPTION: Repeated direct values in many places with the same meaning may justify a rare proposal after checking existing equivalents and close tokens. Present the proposed name, purpose, value, theme effects and why existing tokens do not fit; wait for approval of that proposal before defining or using it. A general request to implement, refactor or clean up does not approve new tokens. Updating an inventory or ownership policy, declaring a variable globally, or passing automated checks cannot supply that approval. An explicitly approved token plan already provides approval for its named changes; do not ask again for those changes. Define each approved token's purpose in the owning token documentation. Repetition alone does not justify a token, and a component-specific styling control never becomes a shared purpose merely by being declared globally.

RULE-ID: tokens.radius-perception SCOPE: design-system TYPE: MUST TOPIC: tokens RULE: Choose corner radii relative to element size to preserve perceived roundness and the intended shape. DESCRIPTION: Smaller elements generally need smaller radii and larger elements need larger radii to feel similarly rounded; consistency does not require identical numerical values or a rigid scaling formula. Choose from the existing radius scale and judge the rendered result. Rounded rectangles must retain recognisable straight edges; a checkbox remains square with optional rounded corners, never circular. Reserve circles and pills for elements whose semantic role calls for those shapes. Preserve that distinction in browser fallbacks as well as the preferred corner rendering.

RULE-ID: tokens.theme-ready SCOPE: design-system TYPE: MUST TOPIC: tokens RULE: Build components against theme-aware semantic roles. DESCRIPTION: A component must not depend on a literal hue or one theme's surface value to remain usable.

RULE-ID: color.semantic-intent SCOPE: semantic-color TYPE: MUST TOPIC: color RULE: Use semantic color for intent rather than decoration. DESCRIPTION: Success, warning, danger, information, primary action, and neutral state must keep distinct meanings.

RULE-ID: color.raw-hue SCOPE: hue-as-data TYPE: MAY TOPIC: color RULE: Use a raw palette hue when hue itself is data or a user choice. DESCRIPTION: Charts, swatches, and chosen tag colors are valid examples; pair the hue with another signal when meaning matters.

RULE-ID: color.intent-vs-hue SCOPE: design-system TYPE: MUST TOPIC: color RULE: Keep semantic color intent distinct from direct hue as data or choice. DESCRIPTION: Use the consuming product's established vocabulary for semantic intent, direct hue, and structural variation rather than forcing one platform's option names onto another.

## Forms and validation behavior

RULE-ID: forms.action-scope SCOPE: forms TYPE: MUST TOPIC: layout RULE: Place an action affecting one field beside that field within the same labeled row; place actions committing or cancelling the whole form after the complete form. DESCRIPTION: Determine placement from the action's scope, not its button type; field-specific actions remain with their field even inside a larger form. Preserve this grouping when a narrow layout requires wrapping, using the consuming product's supported composition.

RULE-ID: forms.horizontal-layout SCOPE: forms TYPE: SHOULD TOPIC: layout RULE: Arrange form controls as horizontal labeled rows by default. DESCRIPTION: Keep labels in one stable leading column with their controls beside them so related fields scan quickly; use the consuming product's established labeled-row pattern when it exists. EXCEPT: Stack a label above its control when the product explicitly requires a vertical form or a documented narrow-layout constraint makes the horizontal row unreadable.

RULE-ID: forms.label SCOPE: form-control TYPE: MUST TOPIC: forms RULE: Give every form control a persistent accessible label. DESCRIPTION: The control must remain understandable when empty, populated, focused, or reporting an error.

RULE-ID: forms.choice-label-scope SCOPE: checkbox-radio-switch TYPE: MUST TOPIC: accessibility RULE: Give each individual choice its own adjacent label and label a collection separately only when the collection needs a group name. DESCRIPTION: A checkbox, radio option, or switch label explains that control and shares its activation target; a group label names the decision represented by multiple options and must not duplicate a standalone control label.

RULE-ID: forms.submit-validation SCOPE: forms TYPE: MUST TOPIC: validation RULE: Validate the whole form when the user takes the action that moves it forward, and show every known error without competing messages for one field; if the first invalid field is offscreen, scroll it into view and focus it. Let users correct errors in any order. DESCRIPTION: Submit-time feedback reveals all areas needing attention without forcing a correction sequence or showing every competing message for one area.

RULE-ID: forms.local-error SCOPE: form-control TYPE: MUST TOPIC: validation RULE: Show a field-specific error directly below its field whenever possible, otherwise in the nearest clearly associated location, and expose that association to screen readers. Put failures affecting the whole form at the top of the form. DESCRIPTION: An empty required field needs the same local correction guidance as another invalid value. Request, permission, conflict, timeout, or service failures belong at form level only when they do not belong to one input; `accessibility.color-independent` and `copy.errors.problem-fix` govern perceivable meaning and recovery wording.

RULE-ID: forms.submitting SCOPE: forms TYPE: MUST TOPIC: feedback RULE: After validation passes and the form is sent, visibly show processing and prevent duplicate submission until the request finishes. DESCRIPTION: Use the action's supported loading state under `system.component-state-contract`; failure recovery preserves entered values under `interaction.preserve-work`.

## Loading and feedback behavior

RULE-ID: feedback.sufficient SCOPE: feedback TYPE: MUST TOPIC: feedback RULE: Count existing control, content, browser, and operating-system feedback; add a message only when that feedback leaves a user need unanswered. DESCRIPTION: Count perceivable feedback already provided by the control, resulting content, browser, or operating system. Do not repeat clear success or add reassurance for hypothetical uncertainty; retain truthful activity, actionable failures, and necessary recovery when existing feedback does not cover them.

RULE-ID: feedback.measured-progress SCOPE: loading TYPE: MUST TOPIC: feedback RULE: Use determinate progress only when progress is measured. DESCRIPTION: The displayed value must come from real completed work and a known endpoint.

## Navigation and information order

RULE-ID: navigation.current-location SCOPE: navigation TYPE: MUST TOPIC: navigation RULE: Make current location obvious. DESCRIPTION: Active navigation must be perceivable through more than a tiny color shift.

RULE-ID: data.user-importance SCOPE: data-display TYPE: MUST TOPIC: data-display RULE: Order information by user importance rather than storage order. DESCRIPTION: Lead with the human-recognizable name or label, current state, or signal that changes what the user should do now. Keep opaque internal identifiers secondary unless people genuinely use them for lookup, disambiguation, support, audit, or communication.

RULE-ID: content.truncation SCOPE: content-display TYPE: MAY TOPIC: hierarchy RULE: Choose intentional truncation or wrapping for secondary or supporting text according to the context and what people need to read. DESCRIPTION: Keep the full content accessible. Treat truncation as a defect only when it hides task-primary information, an action, state, consequence, required recovery, or otherwise harms task success or accessibility.

RULE-ID: data.missing-state SCOPE: data-display TYPE: MUST TOPIC: state RULE: Distinguish absent, pending, unavailable, and failed data. DESCRIPTION: Empty space or a broken placeholder must not force the user to guess which state occurred.
