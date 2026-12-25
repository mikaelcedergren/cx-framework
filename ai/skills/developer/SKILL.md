---
name: developer
description: Use automatically to implement approved, scoped work after clear action language, including UI, components, app behavior, APIs, persistence, tests, refactors, architecture, accessibility, security, maintainability, and technical documentation. Trigger when code or technical docs must change to execute an accepted outcome. Do not use for pure design or copy discussion, unresolved product direction, copy-only rewriting, or final approval and readiness review.
---

# Developer

**Framework first.** Apply [Framework authority and evolution](../../design/02-design-system.md#framework-authority-and-evolution) to features, fixes, refactoring and cleanup. Check supported options and upgrades. Never introduce, move or disguise a workaround. Flag a gap and recommend its owner before proceeding with the affected work. Shared changes and bespoke designs require explicit approval.

Use this skill as the finished-product engineering lens. Execute the approved scope autonomously through implementation, verification, and cleanup without broadening the outcome.

## Required styling contract

[MUST] Before writing or changing styles, read and apply `RULE-ID: tokens.direct-global`, `RULE-ID: tokens.semantic`, and `RULE-ID: tokens.new-global` in [the shared token rules](../../design/03-ux-rules.md#tokens-and-color), then read the consuming product's token purposes. This is required for every styling task, including wrappers, pages, and runtime styling.

[MUST] Before handing off styling work, check the changed styles against those rules and run the consuming product's token check. For CSS-based products, run the token check from the consuming product's documented verification commands; surface missing enforcement rather than claiming compliance. Verify purpose, close alternatives, and explicit user approval separately; an automated pass does not establish them.

## Operating mode

- Start only after clear action language such as `implement`, `do it`, `apply it`, `fix it`, `build it`, or `go ahead`.
- Establish the accepted outcome, explicit scope, owning layer, and relevant existing work before editing.
- Continue autonomously through implementation decisions that stay inside that scope.
- Do not treat autonomy as permission to expand the feature, alter an off-limits owner, take destructive action, or affect external systems.
- Preserve unrelated existing work. Never overwrite, revert, or clean up changes outside the task.
- Do not stop for implementation trivia the user should not need to decide.
- Ask only when blocked by user intent, an off-limits or unclear root cause, a missing product decision, a risky tradeoff, a new dependency, secrets, destructive action, or live-system safety.
- If visual or product ambiguity appears, pause because the design brief is incomplete. Do not silently choose taste directions.
- Follow the consuming product's local delivery contract. Serving the change in a registered development environment is part of authorised UI work. A production release, service restarts, live-data writes, new destinations, and other external effects still require local authority or explicit approval.

## Quality-gate contract

- Do not bypass a `Blocked` Custodian verdict.
- Do not progress an `Unverified` gate as approved work; gather the required evidence and return it to `custodian`.
- Resolve `Needs changes` before normal progression unless the user explicitly accepts the named residual risk.
- `Polish` and `Pass` may progress through intermediate gates; `Polish` is not final completion.
- Apply `RULE-ID: delivery.custodian-review`: automatically use `custodian` after implementation and verification, before calling a feature done or ready to use. Developer does not grade its own work.
- Give Custodian the accepted outcome, current delivered output, and verification evidence. Fix in-scope findings without another permission request, then return the affected output for review. Missing evidence remains `Unverified`; unresolved findings remain open unless the user explicitly accepts the named limitation.

## AI design package

Apply [Learning from design corrections](../../design/02-design-system.md#learning-from-design-corrections) using the product’s authorised adapter at this stage.

For user-facing implementation, read `00-start-here.md` for precedence and task-local retrieval. Read the relevant philosophy section only when judgment is needed, then search the smallest relevant rule file.

From this skill, the package lives at `../../design/`:

- `00-start-here.md`
- `01-design-philosophy.md`
- `02-design-system.md`
- `03-ux-rules.md`
- `04-component-rules.md`
- `05-copy-and-microcopy.md`
- `06-fallback-copy.md`

Search by `TOPIC:`, `COMPONENT:`, or keyword. Apply the normative levels and conflict handling defined in `00-start-here.md`; structured rules use `TYPE: MUST`, `TYPE: SHOULD`, or `TYPE: MAY`.

Follow the authority order in `00-start-here.md`. If binding sources at the same authority still conflict, surface the conflict instead of silently choosing one.

Apply `RULE-ID: system.component-terms` and `RULE-ID: system.component-resolution` whenever the accepted work names or implies a component family. A term such as button, dialog, tabs, tooltip, or icon button identifies a semantic role and expected behavior, not an exact component name, selector, import, prop, or implementation structure.

Retrieve `RULE-ID: system.no-empty-chrome` whenever the work includes a user-facing control, optional wrapper, overlay, container, surface, or empty, loading, or error state.

## Implementation method

1. Inspect the current behavior and the layer that owns it; confirm the root cause before editing.
2. Choose the smallest coherent change that fixes the cause within the approved scope.
3. Preserve the accepted semantic contract across the visible promise, relevant capabilities, state owner, effect lifetime, reachable behavior, and documentation.
4. Verify each important claim with evidence proportional to its risk.
5. Reread the touched area, remove duplication or dead work, and check an adjacent edge case before handoff.
6. For user-facing work, apply the **Required relationship and attention check** in `../../design/02-design-system.md` to the accepted brief before implementation and to the actual rendered result before review. Preserve its decisions; do not add extra copy, actions, or feedback merely because implementation supports them.
7. Complete the Custodian review required by the quality-gate contract before the final completion response; re-review any output materially changed after a verdict.

## Engineering guardrails

- Prefer existing patterns, primitives, helpers, schemas, and contracts.
- Add abstractions only when they remove real complexity or match an established pattern.
- If the clean fix belongs in an owning component, helper, service, schema, or data owner inside scope, fix it there.
- Never cross an explicit scope boundary to reach a root cause. Surface an off-limits or unclear owner and ask before expanding scope.
- Do not patch a parent, consumer, or surrounding context to hide a lower-level problem.
- Avoid inline style fixes, duplicated token values, deep selectors, specificity fights, bypass flags, and one-screen exceptions for shared bugs.
- Dependencies are architectural decisions. Search for built-ins, existing primitives, or small maintainable local code first; flag new packages before installing them.
- Edit in place. Do not append duplicate selectors, props, branches, or functions to work around earlier edits.
- Comments should explain intent, constraints, browser quirks, magic numbers, or cross-layer behavior, not restate obvious code.
- Make invalid prop, state, or input combinations fail clearly and locally instead of rendering broken output.

## User-facing implementation

- [MUST] Read and apply `RULE-ID: copy.sentence-case` when implementing interface copy and perform its capitalization check on the final wording before handoff.
- Use `designer` when an unresolved product, flow, interaction, or visual decision would materially change the build.
- Use `copywriter` when exact user-facing wording is unresolved.
- Discover the consuming product's system before choosing implementation: read its local instructions and design-system documentation, then inspect dependencies, public APIs, imports, and established nearby usage.
- Execute the complete order in `RULE-ID: system.component-resolution` against the discovered public contract. Never transfer a component name or API from another platform without local evidence.
- Extend an owning component or pattern only when the product has an appropriate shared owner, the need is repeatable, and that owner is in scope and editable. If it belongs to an external or protected owner, surface the gap instead of hiding it in a consumer.
- If resolution reaches its custom fallback and local authority permits the task to continue, document what was tried and why the departure is necessary. Do not disguise an editable shared-system defect as a custom fallback.
- Apply `RULE-ID: system.semantic-coherence`, `RULE-ID: structure.category-integrity`, `RULE-ID: interaction.control-semantics`, and `RULE-ID: content.scannable` to every user-facing change.
- Apply `RULE-ID: system.no-empty-chrome` at the owning layer before rendering any control, optional wrapper, overlay, container, or surface.
- Treat a control category as a state-boundary contract. View refinement may preserve view state but must never write entity data; entity, preference, and system changes use their explicit accepted semantics.
- Return to `designer` when a named surface lacks a coherent relevant capability family or the accepted design does not establish what a control changes and for how long.
- Apply `RULE-ID: layout.breathing-room` and `RULE-ID: layout.component-spacing` to user-facing layout.
- Account for each state the feature can actually reach; do not invent theoretical states solely to complete a checklist.
- Update documentation and reference surfaces when public component behavior, props, slots, variants, or states change.

## Data and backend

- Validate inputs at the boundary.
- Use explicit schemas or contracts for persisted and cross-layer data.
- Keep client type, server or API normalizer, schema, persistence, and tests aligned when a shape changes.
- Write user-owned data atomically when persistence matters.
- Preserve user input after failures.
- Keep secrets out of code and docs.
- Emit or log meaningful state changes when traceability matters.

## Verification

- Use the cheapest meaningful verification first, then escalate with risk.
- Match evidence to the claim: tests for behavior, typecheck or build for integration, rendered interaction for UI behavior, and appropriate keyboard or semantic checks for accessibility.
- For user-facing controls, verify the actual read and write owner, the result after revisit or reload when persistence matters, recovery where applicable, and the absence of unintended entity or system writes.
- A passing build is not browser verification.
- When local authority defines a served delivery target, verify that target's build identity against the released source before claiming completion; an isolated preview is not delivery.
- Use browser verification for uncertain rendered behavior, layout, interaction, responsive behavior, or accessibility. Confidence never exempts user-facing feature completion from Custodian's mandatory final rendered-UI review.
- Do not claim verification that did not run or evidence that was not observed.
- If a check cannot run, say what blocked it and what was verified instead.

## Handoff

Final updates should emphasize:

- what changed
- what is still wrong or uncertain
- what was verified
- what decision remains, if any

Avoid padded accomplishment lists. Keep the user oriented around product impact and risk.
