# Component rules

Every rule carries its semantic component-family name so `rg 'COMPONENT: buttons'` returns the applicable role rules directly. A `COMPONENT:` value describes a user-facing role, not an implementation name. Resolve that role through the consuming product's own design system by applying `RULE-ID: system.component-terms` and `RULE-ID: system.component-resolution` in `03-ux-rules.md`. Exact user-facing wording belongs in `05-copy-and-microcopy.md`.

> **Normative language:** `TYPE: MUST` is mandatory; `TYPE: SHOULD` is the default unless a concrete product reason justifies departure; `TYPE: MAY` is optional. `DESCRIPTION` is `[NOTE]`; `[NOTE]` is non-normative and cannot override a rule. A marker governs only its paragraph or list item and any unmarked entries in one list, table, or code block it directly introduces; it never crosses a paragraph or heading boundary. Unlabelled prose with no inherited marker is `[NOTE]`. See `00-start-here.md` for the canonical definitions, precedence, and conflict handling.

## Banners

RULE-ID: banners.earned SCOPE: component COMPONENT: banners TYPE: SHOULD TOPIC: feedback RULE: Reserve banners for important time-sensitive information. DESCRIPTION: Use quieter inline or page-level treatment when the message does not need broad immediate attention.

RULE-ID: banners.position SCOPE: component COMPONENT: banners TYPE: SHOULD TOPIC: layout RULE: Place a banner at the top of the affected surface. DESCRIPTION: Its position should make scope and urgency apparent without covering unrelated navigation.

RULE-ID: banners.no-obstruction SCOPE: component COMPONENT: banners TYPE: MUST TOPIC: accessibility RULE: Keep banner content from obstructing essential controls or page content. DESCRIPTION: Whether a banner is dismissible must not decide whether important functionality becomes unreachable.

RULE-ID: banners.dismissal SCOPE: component COMPONENT: banners TYPE: SHOULD TOPIC: interaction RULE: Let users dismiss transient banners and acknowledge persistent ones. DESCRIPTION: A genuinely unresolved critical state may remain visible, but it still needs a clear action or acknowledgement path.

## Utility bars

RULE-ID: utility-bars.internal-only SCOPE: component COMPONENT: utility-bars TYPE: MUST TOPIC: components RULE: Use utility bars only for explicit internal prototype, administration, or operator tooling. DESCRIPTION: They must never appear in public-facing interfaces or be visible to ordinary users.

## Action areas

RULE-ID: action-areas.explicit-only SCOPE: component COMPONENT: action-areas TYPE: MUST TOPIC: components RULE: Use an action area only when the product scope explicitly requires one. DESCRIPTION: Never introduce an action-area component or pattern as a default wrapper, automatic enhancement, or substitute for ordinary inline actions, entity menus, section content, or navigation; when action-area use is not explicitly requested, omit it.

## Action bars

RULE-ID: action-bars.active-selection SCOPE: component COMPONENT: action-bars TYPE: MUST TOPIC: state RULE: Show a selection action bar only while at least one item is selected. DESCRIPTION: The bar represents a current selection and must leave no empty toolbar, zero-selection count, or persistent selection chrome after the selection clears.

RULE-ID: action-bars.selection-scope SCOPE: component COMPONENT: action-bars TYPE: MUST TOPIC: interaction RULE: Offer only actions that apply to the current selected set. DESCRIPTION: Derive the action collection from the selected items and the owning content region; hide irrelevant commands and explain a temporarily blocked command only when the user can understand or resolve its blocker.

## Buttons

RULE-ID: buttons.primary SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: interaction RULE: Reserve primary treatment for the main forward action in one action region. DESCRIPTION: Separate regions may have separate local hierarchies; peer actions in one region must not compete as primary.

RULE-ID: buttons.destructive SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: interaction RULE: Give destructive actions treatment and friction proportional to consequence. DESCRIPTION: Irreversible or costly actions need stronger intent than reversible low-risk changes.

RULE-ID: buttons.reachable-validation SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: feedback RULE: Keep a button reachable when pressing it is how the user receives recovery guidance. DESCRIPTION: Do not replace useful submit-time validation with an unexplained disabled state.

RULE-ID: buttons.loading SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: feedback RULE: Use the button's supported loading state while its action is processing. DESCRIPTION: The component owns duplicate-activation prevention and its complete activity presentation; consumers activate the state as-is without rewriting its label, replacing its content, or adding parallel loading treatment.

RULE-ID: buttons.order SCOPE: component COMPONENT: buttons TYPE: SHOULD TOPIC: consistency RULE: Keep repeated action groups in a consistent order. DESCRIPTION: Stable ordering supports scanning and motor memory while allowing locale-aware layout.

RULE-ID: buttons.icon-only SCOPE: component COMPONENT: buttons TYPE: MUST TOPIC: accessibility RULE: Use the consuming product's supported icon-only button form only for a familiar compact action. DESCRIPTION: The role may be fulfilled by a dedicated component or by the ordinary button component configured with only an icon; give it a specific accessible name, preserve the local button's target and interaction states, and use visible text when the action is unfamiliar or needs explanation.

## Context menus

RULE-ID: context-menus.relevant SCOPE: component COMPONENT: context-menus TYPE: MUST TOPIC: state RULE: Show actions relevant to the current object and user. DESCRIPTION: Hide actions that never apply or cannot be influenced in the current context.

RULE-ID: context-menus.temporary SCOPE: component COMPONENT: context-menus TYPE: MUST TOPIC: state RULE: Disable only temporarily blocked actions the user can understand or resolve. DESCRIPTION: Pair the unavailable state with an explanation when the reason is not obvious.

RULE-ID: context-menus.opposites SCOPE: component COMPONENT: context-menus TYPE: MUST TOPIC: interaction RULE: Show the next available action for a two-state command. DESCRIPTION: Present Enable when disabled and Disable when enabled rather than showing both with one unavailable.

RULE-ID: context-menus.groups SCOPE: component COMPONENT: context-menus TYPE: SHOULD TOPIC: layout RULE: Group related commands and keep separators rare. DESCRIPTION: A separator marks a real conceptual boundary, not every individual item.

RULE-ID: context-menus.destructive-last SCOPE: component COMPONENT: context-menus TYPE: MUST TOPIC: interaction RULE: Put destructive commands last in a distinct group. DESCRIPTION: Position and danger treatment should make consequence visible before activation.

RULE-ID: context-menus.invocation SCOPE: component COMPONENT: context-menus TYPE: MUST TOPIC: interaction RULE: Open a context menu without activating its object. DESCRIPTION: Pointer, keyboard, and other locally supported context-menu gestures reveal the same actions without triggering navigation, selection, or another object command.

## Menus

RULE-ID: menus.declared-meaning SCOPE: component COMPONENT: menus TYPE: MUST TOPIC: state RULE: Declare whether every menu item is an action or a choice. DESCRIPTION: Actions never acquire selected state; single and multiple choices expose their chosen state with the matching menu semantics.

RULE-ID: menus.real-trigger SCOPE: component COMPONENT: menus TYPE: MUST TOPIC: accessibility RULE: Put trigger behavior and menu state on the real button. DESCRIPTION: The actual focusable control owns disabled state, popup relationships, activation, and focus restoration rather than a generic wrapper.

## Dropdowns

RULE-ID: dropdowns.create-and-select SCOPE: component COMPONENT: dropdowns TYPE: SHOULD TOPIC: interaction RULE: When someone choosing an item can create a missing one for immediate use, put the create action in the dropdown footer and label it with the kind of item it creates. Select the new item after a successful save and preserve the previous selection on cancel. DESCRIPTION: A style picker can offer “Add preset” below its choices. In a preset library, creating a preset is a page-level task and can have a page-level action.

## Dialogs

RULE-ID: dialogs.contained-task SCOPE: component COMPONENT: dialogs TYPE: SHOULD TOPIC: components RULE: Use a dialog for a contained decision or task that benefits from keeping background context. DESCRIPTION: A large multi-destination workflow belongs on a page rather than inside an oversized interruption.

RULE-ID: dialogs.explicit-outcomes SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: interaction RULE: Provide explicit completion and cancellation paths. DESCRIPTION: The user must understand whether closing applies, discards, or preserves their changes.

RULE-ID: dialogs.dismissal-risk SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: interaction RULE: Match outside-click and Escape dismissal to consequence. DESCRIPTION: Prevent accidental dismissal when work or a consequential decision could be lost; allow it for safe transient dialogs.

RULE-ID: dialogs.dismissal-request SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: interaction RULE: Resolve a cancellable user exit before closing begins. DESCRIPTION: Cancel and dismiss paths, including Escape when it maps to the same visible action, give the owning product a synchronous chance to keep the dialog's rendered surface, state, open state, and overlay registration intact and run no closing focus restoration or fallback. A nested confirmation may then take top interaction and focus ownership. Blocking the exit produces no dismissal outcome or close lifecycle; completion, programmatic closure, and destruction bypass this request.

RULE-ID: dialogs.focus SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: accessibility RULE: Move focus into an opened modal and restore it deliberately on close. DESCRIPTION: Modal focus remains within the topmost active dialog while it is open. After child teardown and parent focus maintenance settle, return focus to the exact invoking control when it remains connected, visible, and focusable; parent containment or initial-focus routines may not overwrite it, though a newly opened top overlay takes precedence. Otherwise move focus to the established deterministic target inside the owning surviving parent surface, never the document body, removed content, or behind another active modal.

RULE-ID: dialogs.form-focus SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: accessibility RULE: On opening a form dialog, focus its first visible, enabled, editable field in reading order. DESCRIPTION: Optional fields participate in order. Set the starting focus once per opening and preserve the user’s place while editing. EXCEPT: An intentionally designated starting control may take precedence for a specific task.

RULE-ID: dialogs.viewport SCOPE: component COMPONENT: dialogs TYPE: MUST TOPIC: layout RULE: Keep dialog content and actions reachable within the viewport. DESCRIPTION: Preserve edge space and provide an intentional inner scroll region when content is taller than the available area.

## Detail panels

RULE-ID: detail-panels.placement SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Own the available application frame beneath any explicit persistent utility bar. DESCRIPTION: Mount the panel in the top-level application frame so source tables, cards, split panes, and other content regions never determine its bounds; the component owns its edge treatment, responsive full-frame behavior, and stacking role.

RULE-ID: detail-panels.variants SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Let floating cover the canvas and fixed reflow it. DESCRIPTION: On wider layouts, floating overlays the application frame without changing its geometry and keeps a small tokenized inset with low elevation; fixed stays flush to the frame while the owning shell reserves its rendered width so the application body reflows beside it. At the consuming product's narrow-layout breakpoint, both variants cover the complete frame and the shell reserves no space.

RULE-ID: detail-panels.overlay-ownership SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Let the topmost child overlay handle dismissal before the detail panel. DESCRIPTION: Menus, pickers, popovers, and dialogs opened from the panel own Escape and outside interaction until they close; consumers never inspect child implementation details to guard the panel.

RULE-ID: detail-panels.dismissal-request SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Resolve a cancellable user exit before panel dismissal begins. DESCRIPTION: Close-button, Escape, and enabled outside-click paths give the owning product a synchronous chance to keep the panel's rendered surface, state, and overlay registration intact and run no closing focus restoration or fallback. A nested confirmation may then take top interaction and focus ownership. Blocking the exit produces no dismissal outcome or close lifecycle; programmatic removal and destruction bypass this request.

RULE-ID: detail-panels.entity-continuity SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: consistency RULE: Treat the detail panel as a deeper view of the invoking entity. DESCRIPTION: Preserve the entity’s identity, state, and already-visible facts before adding detail so opening the panel expands the same mental object instead of presenting a separate or reinterpreted one.

RULE-ID: detail-panels.information-depth SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: hierarchy RULE: Make the body a meaningful breakdown of the entity rather than a restyled summary. DESCRIPTION: After preserving source-visible facts for continuity, add the relevant context, evidence, timing, relationships, and history needed to understand the entity and its main state; omit unavailable information rather than inventing it, and never let an action area substitute for detail.

RULE-ID: detail-panels.labeled-rows SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Present compact label-value facts as horizontal labeled rows by default. DESCRIPTION: Keep labels in one stable leading column with values beside them so the body scans as relationships rather than stacked fragments, and keep the orientation consistent across comparable detail surfaces. EXCEPT: Use a vertical label-value layout only when the product explicitly requires it or a documented narrow-layout constraint makes the horizontal row unreadable.

RULE-ID: detail-panels.header-order SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Keep the header order identity, main status, entity menu, then the panel close button. DESCRIPTION: When the entity has a main status, show exactly one status indicator at the right of the header immediately before the menu; never substitute severity, classification, or secondary metadata, never repeat the main status in the body, tabs, or footer, and omit the indicator rather than inventing a status for an entity without one.

RULE-ID: detail-panels.entity-actions SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Keep every entity action menu aligned to one shared action contract. DESCRIPTION: The table-row overflow menu, source context menu, other source menu, and detail-panel overflow menu must match exactly in action set, order, availability, disabled state, and danger treatment; opening details is source activation rather than an action-menu command, and consumers never define a panel-only copy.

RULE-ID: detail-panels.footer-default SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Keep the footer available for persistent task controls. DESCRIPTION: Show the footer only when it has content. An empty footer reserves no space. Place the close button at the end of the header in every footer mode, including when the footer is hidden. The panel owns spacing, alignment, and wrapping. Keep status in the header, supporting information in the body, and other actions in the entity menu.

RULE-ID: detail-panels.frame SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Use a quiet framing plane behind the panel's separate content surfaces. DESCRIPTION: The header, bounded content sections, and footer read as distinct surfaces while the frame creates one coherent vertical structure through the consuming product's semantic surface roles.

RULE-ID: detail-panels.tabs SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: navigation RULE: Render supplied peer-section tabs directly on the framing plane immediately beneath the header. DESCRIPTION: Tabs stay transparent, undivided, pinned, and free of surrounding padding or rounded island chrome above the panel-owned scrolling body; consumers never recreate a second tab bar.

RULE-ID: detail-panels.sections SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: layout RULE: Compose the scrolling body from explicit section surfaces. DESCRIPTION: Each section owns a raised content surface, discreet boundary, ordinary local internal padding, and a close relationship gap between direct children; consumers group related content into sections instead of inserting unsectioned content or independently choosing body padding.

RULE-ID: detail-panels.dismissal-scroll SCOPE: component COMPONENT: detail-panels TYPE: MUST TOPIC: interaction RULE: Keep the body independently scrollable and always provide close-button and Escape dismissal. DESCRIPTION: The panel body scrolls vertically only; content that genuinely requires horizontal movement owns a bounded local scroller. Outside-click dismissal remains optional because safety depends on whether closing can lose context or work.

## Labeled rows

RULE-ID: labeled-rows.scope SCOPE: component COMPONENT: labeled-rows TYPE: SHOULD TOPIC: layout RULE: Use the consuming product's established labeled-row component or pattern for forms or compact label-value rows that benefit from one stable leading label column. DESCRIPTION: It aligns related values for scanning and comparison; apply `RULE-ID: forms.horizontal-layout` to form orientation, and apply `RULE-ID: forms.choice-label-scope` when a row contains a checkbox, radio group, or switch. Do not wrap arbitrary page content or content without a label-value relationship.

## Form fields

RULE-ID: form-fields.optional-placement SCOPE: component COMPONENT: form-fields TYPE: MUST TOPIC: layout RULE: Place the optional-field indicator beneath the label in a horizontal form layout and at the far right of the label row in a vertical layout. DESCRIPTION: `copy.labels.optional` owns the wording and the distinction between optional and required fields; keep the indicator visibly associated with its label.

RULE-ID: field-hints.start-alignment SCOPE: component COMPONENT: form-fields TYPE: MUST TOPIC: layout RULE: Attach field-specific guidance to its field as a hint aligned to the field's start edge. DESCRIPTION: Use the field's supported hint and association instead of an independent page paragraph; preserve the relationship in horizontal and wrapped layouts, and include hints only when `RULE-ID: copy.helper.behavior` establishes their value.

## State messages

RULE-ID: state-messages.whole-region SCOPE: component COMPONENT: state-messages TYPE: MUST TOPIC: state RULE: Use a state message only when it describes a whole expected content region that is empty, waiting, completed, or unavailable. DESCRIPTION: A missing cell or individual value needs an inline state, not a takeover of the whole region.

RULE-ID: state-messages.faces SCOPE: component COMPONENT: state-messages TYPE: SHOULD TOPIC: components RULE: Model related region states as faces of one shared component. DESCRIPTION: No data, no results, unavailable, scheduled, success, and failure can share structure while preserving distinct meaning.

RULE-ID: state-messages.recovery SCOPE: component COMPONENT: state-messages TYPE: MUST TOPIC: feedback RULE: Pair an actionable state message with the next useful path. DESCRIPTION: Creation, reset, broader search, retry, or waiting guidance should match the real cause of the state.

## Notifications

RULE-ID: notifications.earned SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: feedback RULE: Send a notification only when the interruption is worth its attention cost. DESCRIPTION: Prefer a quiet status surface for predictable or non-urgent information.

RULE-ID: notifications.severity SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: state RULE: Match notification severity to consequence and required response. DESCRIPTION: Information, success, warning, and error must not be inflated into the same urgency.

RULE-ID: notifications.dismissible SCOPE: component COMPONENT: notifications TYPE: SHOULD TOPIC: interaction RULE: Make transient notifications dismissible. DESCRIPTION: An unresolved persistent state may remain, but it needs a direct action, acknowledgement, or explanation of why it cannot disappear.

RULE-ID: notifications.no-repeat SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: trust RULE: Do not repeat a dismissed notification unless the underlying state meaningfully changes. DESCRIPTION: A dismissal records that the current instance no longer deserves attention.

RULE-ID: notifications.action SCOPE: component COMPONENT: notifications TYPE: SHOULD TOPIC: interaction RULE: Put the required recovery action in or next to the notification. DESCRIPTION: Do not force the user to search the product for the state that interrupted them.

RULE-ID: notifications.actionable-persistent SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: accessibility RULE: Keep actionable notifications visible until the user dismisses them. DESCRIPTION: An action must never disappear on a timer while the user is reading or reaching it.

RULE-ID: notifications.timeout SCOPE: component COMPONENT: notifications TYPE: MUST TOPIC: accessibility RULE: Keep auto-dismissing notifications available long enough to perceive and pause. DESCRIPTION: Pause the exact remaining lifetime while pointer or focus is inside; important information must not vanish before a slow reader or keyboard user can reach it.

## Spinners and progress bars

RULE-ID: progress.unknown SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: SHOULD TOPIC: feedback RULE: Use a spinner or activity state when completion cannot be measured. DESCRIPTION: Activity feedback communicates ongoing work without claiming a percentage.

RULE-ID: progress.known SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: feedback RULE: Use a determinate progress bar only for measured progress toward a known endpoint. DESCRIPTION: The displayed amount must reflect real completed work.

RULE-ID: progress.no-fabrication SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: trust RULE: Never invent a head start or movement in a determinate progress bar. DESCRIPTION: Perceived speed must not come from false system state; use an indeterminate activity treatment when measurement is unavailable.

RULE-ID: progress.delay SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: SHOULD TOPIC: motion RULE: Delay a short-lived spinner enough to avoid flicker. DESCRIPTION: Fast actions may complete through direct state change without flashing an activity indicator.

RULE-ID: progress.location SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: SHOULD TOPIC: layout RULE: Put progress near the action or content it explains. DESCRIPTION: The user's attention should not move elsewhere to learn whether local work started.

RULE-ID: progress.skeleton SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: SHOULD TOPIC: feedback RULE: Prefer a stable skeleton when the shape of incoming content is known. DESCRIPTION: Skeletons should represent structure, not pretend that data already exists.

RULE-ID: progress.named SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: accessibility RULE: Give every progress indicator an accessible purpose. DESCRIPTION: A visible label names the indicator; an intentionally label-less indicator needs an explicit accessible name and any visible hint must be associated.

RULE-ID: progress.passive SCOPE: component COMPONENT: spinners-and-progress-bars TYPE: MUST TOPIC: state RULE: Do not present passive progress as a disabled control. DESCRIPTION: Progress communicates state and has no interaction to disable.

## Steps

RULE-ID: steps.exact-sequence SCOPE: component COMPONENT: steps TYPE: MUST TOPIC: navigation RULE: Present and index one exact step sequence. DESCRIPTION: The owner derives conditional branches before rendering; the indicator does not hide steps or reinterpret the index against another array.

RULE-ID: steps.accessible-labels SCOPE: component COMPONENT: steps TYPE: MUST TOPIC: accessibility RULE: Keep every step name and status available when labels are visually suppressed. DESCRIPTION: Compact presentation may hide words from view but never removes current, completed, upcoming, pending, or needs-attention meaning from the accessibility tree.

RULE-ID: steps.pending SCOPE: component COMPONENT: steps TYPE: MUST TOPIC: state RULE: Treat pending as an explicit waiting status independent of semantic intent and indexed position. DESCRIPTION: Pending overrides index-derived completion without moving the current index; add danger treatment when attention is needed, and keep the cause and recovery action outside the passive indicator.

RULE-ID: steps.passive SCOPE: component COMPONENT: steps TYPE: MUST TOPIC: state RULE: Do not disable a passive step indicator. DESCRIPTION: A non-interactive progress sequence describes state; it is not an unavailable control.

## Switches

RULE-ID: switches.label SCOPE: component COMPONENT: switches TYPE: MUST TOPIC: accessibility RULE: Give every switch a persistent label and one combined activation target. DESCRIPTION: The label explains the setting and should activate the same control.

RULE-ID: switches.state SCOPE: component COMPONENT: switches TYPE: MUST TOPIC: state RULE: Expose the switch's current on or off state semantically and visually. DESCRIPTION: State must remain understandable without relying on color alone.

RULE-ID: switches.effect SCOPE: component COMPONENT: switches TYPE: MUST TOPIC: feedback RULE: Make it clear whether a switch applies immediately or waits for a separate save. DESCRIPTION: Do not mix both behaviors without visible feedback.

## Tables

RULE-ID: tables.content-alignment SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: layout RULE: Align table headers and cell content to the reading start by default, including numbers, currency, percentages, and dates. DESCRIPTION: In left-to-right tables, the header and values in each column share a left edge. EXCEPT: Use right alignment for a specific column only when explicitly requested by the product owner.

RULE-ID: tables.row-navigation SCOPE: component COMPONENT: tables TYPE: MAY TOPIC: interaction RULE: Let a row open details when the row has a clear navigation affordance. DESCRIPTION: A row is not automatically clickable merely because detail content exists.

RULE-ID: tables.inner-controls SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: interaction RULE: Keep controls inside a clickable row independent from row navigation. DESCRIPTION: Buttons, links, form fields, editable content, checkboxes, and menus perform their own action without also opening or highlighting the row.

RULE-ID: tables.consequential-actions SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: interaction RULE: Put destructive or consequential row commands behind an explicit action control. DESCRIPTION: Do not turn a broad row target into a risky command.

RULE-ID: tables.findability SCOPE: component COMPONENT: tables TYPE: SHOULD TOPIC: data-display RULE: Give long tables appropriate search, filtering, or query tools. DESCRIPTION: The control set should match how users locate and compare rows.

RULE-ID: tables.sorting SCOPE: component COMPONENT: tables TYPE: SHOULD TOPIC: data-display RULE: Make meaningful columns sortable and choose a useful default order. DESCRIPTION: Preserve the user's chosen sort when the surrounding task continues.

RULE-ID: tables.column-order SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: layout RULE: Order columns by decision value: state first, entity second, supporting info next, time last. DESCRIPTION: When rows carry a wrong-or-right signal such as status or severity, that column leads the row; the entity it judges comes immediately after; remaining attributes follow; timestamps such as created or last seen close the row. The reading order always answers what is wrong or right, which entity it concerns, what else matters, and when it happened. This rule governs reading order; tables.column-space-priority governs which columns yield space.

RULE-ID: tables.column-space-priority SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: layout RULE: Allocate column space by information priority: protect compact leading state indicators, then primary identifying text, then a trailing date or time, then other supporting columns from left to right; shrink and truncate lower-priority columns first, and reserve only the space compact values need to remain readable. DESCRIPTION: A trailing date or time outranks supporting details, never the primary identifying text, so it yields first in a table containing only primary text and a date or time. Without a trailing date or time, text columns yield from right to left. Higher priority means greater protection from truncation, not an automatically wider column, equal widths, or a universal percentage. The trailing date or time is the last information column, even when row actions follow it; selection and action controls remain usable and do not participate in the information ranking. Apply content.truncation and content.truncation-disclosure to preserve task-critical information and access to clipped content; tables.status still requires important row state to remain recognizable.

RULE-ID: tables.status SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: state RULE: Make important row state visible at a glance. DESCRIPTION: Do not bury active, failed, scheduled, or archived state only in details.

RULE-ID: tables.pagination SCOPE: component COMPONENT: tables TYPE: SHOULD TOPIC: navigation RULE: Use pagination when position and systematic progress matter. DESCRIPTION: Infinite loading is better suited to casual browsing where exact position is unimportant.

RULE-ID: tables.column-input-parity SCOPE: component COMPONENT: tables TYPE: MUST TOPIC: accessibility RULE: Make column reorder and resize available from pointer and keyboard. DESCRIPTION: Both input paths obey the same bounds, pinned partitions, cancellation, focus, and truthful commit behavior.

## Tabs

RULE-ID: tabs.information SCOPE: component COMPONENT: tabs TYPE: MUST TOPIC: navigation RULE: Use tabs to switch between peer information views. DESCRIPTION: They preserve context while changing category, perspective, or subsection.

RULE-ID: tabs.task-flow SCOPE: component COMPONENT: tabs TYPE: SHOULD TOPIC: forms RULE: Avoid splitting one dependent form or task across tabs. DESCRIPTION: Hidden required fields and errors break the sense of one continuous action. EXCEPT: Tabs may contain independent self-contained forms with no shared validation.

RULE-ID: tabs.state SCOPE: component COMPONENT: tabs TYPE: MUST TOPIC: accessibility RULE: Expose selected tab, tablist, and panel relationships semantically. DESCRIPTION: Keyboard behavior and focus movement must follow the established tab pattern.

RULE-ID: tabs.divider SCOPE: component COMPONENT: tabs TYPE: SHOULD TOPIC: affordance RULE: Keep the neutral divider beneath tabs by default. DESCRIPTION: Disable the divider when the surrounding surface already establishes the boundary; the selected-tab indicator remains visible in either state.

## Tooltips

RULE-ID: tooltips.clarification SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: feedback RULE: Use a tooltip only for brief optional clarification. DESCRIPTION: Core understanding, instructions, and required state must remain available without it.

RULE-ID: tooltips.shared-owner SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: components RULE: Resolve every user-facing explanatory tooltip through the consuming product's established tooltip component or pattern. DESCRIPTION: Attach tooltip behavior directly to the real trigger when the local system supports it or use its supported composition; automatic platform metadata tooltips and one-off tooltip implementations are not allowed. If no established tooltip capability exists, follow `RULE-ID: system.component-resolution`. EXCEPT: Document metadata titles, image accessibility titles, slider value feedback, and chart datum overlays are not explanatory tooltips.

RULE-ID: tooltips.trigger SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: accessibility RULE: Make tooltip content available from keyboard focus as well as pointer hover. DESCRIPTION: Hover-only information excludes keyboard and touch interaction. EXCEPT: A passive overflow preview may be pointer-only when it exactly duplicates complete text already available to accessibility services, adds no information, and is never task-critical; do not add mass focus stops to clipped values.

RULE-ID: tooltips.delay SCOPE: component COMPONENT: tooltips TYPE: SHOULD TOPIC: interaction RULE: Use a short intentional delay before showing hover-triggered tooltips. DESCRIPTION: Avoid flashing incidental content while the pointer simply crosses the page.

RULE-ID: tooltips.placement SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: layout RULE: Place the tooltip near its trigger without covering the trigger or required content. DESCRIPTION: Placement may adapt to viewport space rather than obey one fixed side.

RULE-ID: tooltips.persistence SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: accessibility RULE: Keep an open tooltip visible while its trigger or surface is hovered or its trigger remains focused, and let Escape dismiss it. DESCRIPTION: Users need enough time to reach and read hover content without the surface vanishing across the placement gap.

RULE-ID: tooltips.overflow SCOPE: component COMPONENT: tooltips TYPE: MUST TOPIC: components RULE: Route useful clipped-text previews through the consuming product's established tooltip or overflow-disclosure pattern. DESCRIPTION: Show a preview only when text is actually clipped, use the complete text as its message, and keep direction-aware truncation treatment consistent; do not rely on automatic platform overflow or metadata-tooltip behavior. Task-critical text stays visible instead of moving into a tooltip.

## Wizard dialogs

RULE-ID: wizard-dialogs.fit SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: components RULE: Use a wizard for a genuinely sequential multi-step task. DESCRIPTION: Creation is common, but editing may also qualify when later steps depend on earlier decisions; a short independent form does not need a wizard.

RULE-ID: wizard-dialogs.required-only SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: complexity RULE: Ask only for information required for the current outcome. DESCRIPTION: Optional detail should not become a step merely to fill the sequence.

RULE-ID: wizard-dialogs.relevant-steps SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: state RULE: Show only steps relevant to the user's choices. DESCRIPTION: The owner derives the exact presented sequence and explicitly remaps the current step when a branch changes; the dialog never searches hidden steps for a replacement.

RULE-ID: wizard-dialogs.step-focus SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: accessibility RULE: Move focus deliberately when an active-step change removes the focused control. DESCRIPTION: After the destination step renders, focus its established heading or first meaningful control when focus belonged to the outgoing main content or step-specific sidebar content; preserve focus on persistent controls and do not steal it for unrelated background state changes.

RULE-ID: wizard-dialogs.progress SCOPE: component COMPONENT: wizard-dialogs TYPE: SHOULD TOPIC: navigation RULE: Show current position and remaining shape. DESCRIPTION: Keep the steps together at the leading edge, with connectors at their natural width. Condense the indicator when every step label would no longer fit or help.

RULE-ID: wizard-dialogs.back SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: navigation RULE: Let users move back without losing entered information. DESCRIPTION: Revisiting an earlier choice must preserve compatible later input and clearly reset data that no longer applies.

RULE-ID: wizard-dialogs.actions SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: navigation RULE: In a multi-step flow, place `Cancel` before `Continue` on the first screen, `Back` before `Continue` on intermediate screens, and `Back` before the actual committing action on the last screen. DESCRIPTION: The secondary action precedes the forward action in the footer; in a left-to-right interface they sit left and right respectively. Label the final action under copy.buttons.action, such as `Start scan` or `Create report`, rather than leaving a generic confirmation label.

RULE-ID: wizard-dialogs.finish SCOPE: component COMPONENT: wizard-dialogs TYPE: MUST TOPIC: interaction RULE: Make the final step's outcome explicit before commitment. DESCRIPTION: No additional hidden action should occur after the user completes the visible sequence.

RULE-ID: wizard-dialogs.missing-item SCOPE: component COMPONENT: wizard-dialogs TYPE: MAY TOPIC: navigation RULE: Create a missing required item in a contained nested flow. DESCRIPTION: Return to the same wizard step with the new item available and the prior wizard data intact.
