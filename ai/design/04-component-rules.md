# Component rules

Every rule carries its semantic component-family name so `rg 'COMPONENT: buttons'` returns the applicable role rules directly. A `COMPONENT:` value describes a user-facing role, not an implementation name. Resolve that role through the consuming product's own design system by applying `RULE-ID: system.component-terms` and `RULE-ID: system.component-resolution` in `03-ux-rules.md`. Exact user-facing wording belongs in `05-copy-and-microcopy.md`.

> **Normative language:** `TYPE: MUST` is mandatory; `TYPE: SHOULD` is the default unless a concrete product reason justifies departure; `TYPE: MAY` is optional. `DESCRIPTION` is `[NOTE]`; `[NOTE]` is non-normative and cannot override a rule. A marker governs only its paragraph or list item and any unmarked entries in one list, table, or code block it directly introduces; it never crosses a paragraph or heading boundary. Unlabelled prose with no inherited marker is `[NOTE]`. See `00-start-here.md` for the canonical definitions, precedence, and conflict handling.

## Banners

RULE-ID: banners.no-obstruction SCOPE: component COMPONENT: banners TYPE: MUST TOPIC: accessibility RULE: Keep banner content from obstructing essential controls or page content. DESCRIPTION: Whether a banner is dismissible must not decide whether important functionality becomes unreachable.

## Action areas

RULE-ID: action-areas.explicit-only SCOPE: component COMPONENT: action-areas TYPE: MUST TOPIC: components RULE: Use an action area only when the product scope explicitly requires one. DESCRIPTION: Never introduce an action-area component or pattern as a default wrapper, automatic enhancement, or substitute for ordinary inline actions, entity menus, section content, or navigation; when action-area use is not explicitly requested, omit it.

## Buttons

RULE-ID: buttons.destructive SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: interaction RULE: Give destructive actions treatment and friction proportional to consequence. DESCRIPTION: Irreversible or costly actions need stronger intent than reversible low-risk changes.

RULE-ID: buttons.icon-only SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: accessibility RULE: Use the consuming product's supported icon-only button form only for a familiar compact action. DESCRIPTION: The role may be fulfilled by a dedicated component or by the ordinary button component configured with only an icon; give it a specific accessible name, preserve the local button's target and interaction states, and use visible text when the action is unfamiliar or needs explanation.

## Menus

RULE-ID: menus.real-trigger SCOPE: component COMPONENT: menus TYPE: MUST TOPIC: accessibility RULE: Put trigger behavior and menu state on the real button. DESCRIPTION: The actual focusable control owns disabled state, popup relationships, activation, and focus restoration rather than a generic wrapper.

## Dialogs

RULE-ID: dialogs.dismissal-risk SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: interaction RULE: Match outside-click and Escape dismissal to consequence. DESCRIPTION: Prevent accidental dismissal when work or a consequential decision could be lost; allow it for safe transient dialogs.

RULE-ID: dialogs.focus SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: accessibility RULE: Move focus into an opened modal and restore it deliberately on close. DESCRIPTION: Modal focus remains within the topmost active dialog while it is open. After child teardown and parent focus maintenance settle, return focus to the exact invoking control when it remains connected, visible, and focusable; parent containment or initial-focus routines may not overwrite it, though a newly opened top overlay takes precedence. Otherwise move focus to the established deterministic target inside the owning surviving parent surface, never the document body, removed content, or behind another active modal.

RULE-ID: dialogs.viewport SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: layout RULE: Keep dialog content and actions reachable within the viewport. DESCRIPTION: Preserve edge space and provide an intentional inner scroll region when content is taller than the available area.

## Detail panels

RULE-ID: detail-panels.placement SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Own the available application frame beneath any explicit persistent utility bar. DESCRIPTION: Mount the panel in the top-level application frame so source tables, cards, split panes, and other content regions never determine its bounds; the component owns its edge treatment, responsive full-frame behavior, and stacking role.

RULE-ID: detail-panels.entity-continuity SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: consistency RULE: Treat the detail panel as a deeper view of the invoking entity. DESCRIPTION: Preserve the entity’s identity, state, and already-visible facts before adding detail so opening the panel expands the same mental object instead of presenting a separate or reinterpreted one.

RULE-ID: detail-panels.information-depth SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: hierarchy RULE: Make the body a meaningful breakdown of the entity rather than a restyled summary. DESCRIPTION: After preserving source-visible facts for continuity, add the relevant context, evidence, timing, relationships, and history needed to understand the entity and its main state; omit unavailable information rather than inventing it, and never let an action area substitute for detail.

RULE-ID: detail-panels.labeled-rows SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Present compact label-value facts as horizontal labeled rows by default. DESCRIPTION: Keep labels in one stable leading column with values beside them so the body scans as relationships rather than stacked fragments, and keep the orientation consistent across comparable detail surfaces. EXCEPT: Use a vertical label-value layout only when the product explicitly requires it or a documented narrow-layout constraint makes the horizontal row unreadable.

RULE-ID: detail-panels.header-order SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Keep the header order identity, main status, entity menu, then the panel close button. DESCRIPTION: When the entity has a main status, show exactly one status indicator at the right of the header immediately before the menu; never substitute severity, classification, or secondary metadata, never repeat the main status in the body, tabs, or footer, and omit the indicator rather than inventing a status for an entity without one.

RULE-ID: detail-panels.entity-actions SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Keep every entity action menu aligned to one shared action contract. DESCRIPTION: The table-row overflow menu, source context menu, other source menu, and detail-panel overflow menu must match exactly in action set, order, availability, disabled state, and danger treatment; opening details is source activation rather than an action-menu command, and consumers never define a panel-only copy.

RULE-ID: detail-panels.footer-default SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Keep the footer available for persistent task controls. DESCRIPTION: Show the footer only when it has content. An empty footer reserves no space. Place the close button at the end of the header in every footer mode, including when the footer is hidden. The panel owns spacing, alignment, and wrapping. Keep status in the header, supporting information in the body, and other actions in the entity menu.

## Form fields

RULE-ID: field-hints.start-alignment SCOPE: component COMPONENT: form-fields TYPE: MUST TOPIC: layout RULE: Attach field-specific guidance to its field as a hint aligned to the field's start edge. DESCRIPTION: Use the field's supported hint and association instead of an independent page paragraph; preserve the relationship in horizontal and wrapped layouts, and include hints only when they help prevent a plausible mistake.

## Notifications

RULE-ID: notifications.actionable-persistent SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: accessibility RULE: Keep actionable notifications visible until the user dismisses them. DESCRIPTION: An action must never disappear on a timer while the user is reading or reaching it.

RULE-ID: notifications.timeout SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: accessibility RULE: Keep auto-dismissing notifications available long enough to perceive and pause. DESCRIPTION: Pause the exact remaining lifetime while pointer or focus is inside; important information must not vanish before a slow reader or keyboard user can reach it.

## Spinners and progress bars

RULE-ID: progress.named SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: accessibility RULE: Give every progress indicator an accessible purpose. DESCRIPTION: A visible label names the indicator; an intentionally label-less indicator needs an explicit accessible name and any visible hint must be associated.

RULE-ID: progress.no-fabrication SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: trust RULE: Never invent a head start or movement in a determinate progress bar. DESCRIPTION: Perceived speed must not come from false system state; use an indeterminate activity treatment when measurement is unavailable.

## Steps

RULE-ID: steps.accessible-labels SCOPE: component COMPONENT: steps TYPE: MUST TOPIC: accessibility RULE: Keep every step name and status available when labels are visually suppressed. DESCRIPTION: Compact presentation may hide words from view but never removes current, completed, upcoming, pending, or needs-attention meaning from the accessibility tree.

## Switches

RULE-ID: switches.label SCOPE: component COMPONENT: switches TYPE: MUST TOPIC: accessibility RULE: Give every switch a persistent label and one combined activation target. DESCRIPTION: The label explains the setting and should activate the same control.

## Tables

RULE-ID: tables.column-input-parity SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: accessibility RULE: Make column reorder and resize available from pointer and keyboard. DESCRIPTION: Both input paths obey the same bounds, pinned partitions, cancellation, focus, and truthful commit behavior.

RULE-ID: tables.inner-controls SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: interaction RULE: Keep controls inside a clickable row independent from row navigation. DESCRIPTION: Buttons, links, form fields, editable content, checkboxes, and menus perform their own action without also opening or highlighting the row.

RULE-ID: tables.consequential-actions SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: interaction RULE: Put destructive or consequential row commands behind an explicit action control. DESCRIPTION: Do not turn a broad row target into a risky command.

RULE-ID: tables.findability SCOPE: component COMPONENT: tables TYPE: SHOULD TOPIC: data-display RULE: Give long tables appropriate search, filtering, or query tools. DESCRIPTION: The control set should match how users locate and compare rows.

## Tabs

RULE-ID: tabs.state SCOPE: component COMPONENT: tabs TYPE: MUST TOPIC: accessibility RULE: Expose selected tab, tablist, and panel relationships semantically. DESCRIPTION: Keyboard behavior and focus movement must follow the established tab pattern.

## Tooltips

RULE-ID: tooltips.shared-owner SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: components RULE: Resolve every user-facing explanatory tooltip through the consuming product's established tooltip component or pattern. DESCRIPTION: Attach tooltip behavior directly to the real trigger when the local system supports it or use its supported composition; automatic platform metadata tooltips and one-off tooltip implementations are not allowed. If no established tooltip capability exists, follow `RULE-ID: system.component-resolution`. EXCEPT: Document metadata titles, image accessibility titles, slider value feedback, and chart datum overlays are not explanatory tooltips.

RULE-ID: tooltips.trigger SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: accessibility RULE: Make tooltip content available from keyboard focus as well as pointer hover. DESCRIPTION: Hover-only information excludes keyboard and touch interaction. EXCEPT: A passive overflow preview may be pointer-only when it exactly duplicates complete text already available to accessibility services, adds no information, and is never task-critical; do not add mass focus stops to clipped values.

RULE-ID: tooltips.persistence SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: accessibility RULE: Keep an open tooltip visible while its trigger or surface is hovered or its trigger remains focused, and let Escape dismiss it. DESCRIPTION: Users need enough time to reach and read hover content without the surface vanishing across the placement gap.

## Wizard dialogs

RULE-ID: wizard-dialogs.step-focus SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: accessibility RULE: Move focus deliberately when an active-step change removes the focused control. DESCRIPTION: After the destination step renders, focus its established heading or first meaningful control when focus belonged to the outgoing main content or step-specific sidebar content; preserve focus on persistent controls and do not steal it for unrelated background state changes.

RULE-ID: wizard-dialogs.back SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: navigation RULE: Let users move back without losing entered information. DESCRIPTION: Revisiting an earlier choice must preserve compatible later input and clearly reset data that no longer applies.
