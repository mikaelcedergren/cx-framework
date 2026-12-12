# Copy and microcopy

This file owns portable user-facing language rules. Search by `RULE-ID:`, `SCOPE:`, `TYPE:`, `TOPIC:`, or keyword. Product truth, local terminology, and known behavior always outrank a portable wording default.

> **Normative language:** `TYPE: MUST` is mandatory; `TYPE: SHOULD` is the default unless a concrete product reason justifies departure; `TYPE: MAY` is optional. `DESCRIPTION` is `[NOTE]`; `[NOTE]` is non-normative and cannot override a rule. A marker governs only its paragraph or list item and any unmarked entries in one list, table, or code block it directly introduces; it never crosses a paragraph or heading boundary. Unlabelled prose with no inherited marker is `[NOTE]`. See `00-start-here.md` for the canonical definitions, precedence, and conflict handling.

## Prose and interface copy

RULE-ID: copy.prose-scope SCOPE: copy-classification TYPE: MUST TOPIC: scope RULE: Identify prose by its explanatory, narrative, editorial, or persuasive purpose, regardless of location or length; treat each passage as a whole and respect explicit prose designations. Exempt prose from interface-specific brevity and style constraints unless a rule explicitly includes prose, while retaining truth, linguistic correctness, clarity, and necessary consequence information. Apply the exemption only to the passage, never automatically to surrounding controls. When classification is uncertain, do not report a violation of an interface-specific style rule on that basis. DESCRIPTION: Labels, action text, validation, errors, and status messages remain operational interface copy even when written as sentences. Prose may use natural contractions, developed explanations, and purposeful repetition; copy.truth, copy.linguistic-correctness, copy.concrete-meaning, copy.first-read-understanding, and rules expressly governing prose such as copy.paragraph-flow still apply.

## Truth, voice, and terminology

RULE-ID: copy.truth SCOPE: copy TYPE: MUST TOPIC: trust RULE: Preserve known product behavior and consequence in the words. DESCRIPTION: Never invent capability, guarantee, policy, terminology, recovery, or outcome to make copy sound complete.

RULE-ID: copy.unknown-behavior SCOPE: copy TYPE: MUST TOPIC: trust RULE: Treat unknown behavior as a product question. DESCRIPTION: Do not hide unresolved meaning behind generic or confident wording.

RULE-ID: copy.terminology SCOPE: copy TYPE: MUST TOPIC: copy RULE: Use one established term for one concept and apply copy.sentence-case when placing it in a sentence. DESCRIPTION: Prefer the consuming product's approved terminology for the target language and do not switch synonyms unless they represent different things. Preserve the concept while allowing inflection and agreement required by the language; neither a fixed word form nor the initial capital of a standalone label overrides grammatical context.

RULE-ID: copy.remove-delete SCOPE: action-label TYPE: MUST TOPIC: copy RULE: Use `Remove` when the action takes an item out of a group or context and the item continues to exist. Use `Delete` when the action deletes the item itself. When an icon accompanies the action, pair `Remove` with a cross (×) and `Delete` with a trash can. DESCRIPTION: Removing a photo from an album leaves it in the library. Deleting the photo from the library is still `Delete`, even if the product offers Undo.

RULE-ID: copy.linguistic-correctness SCOPE: copy TYPE: MUST TOPIC: trust RULE: Check and correct spelling, grammar, agreement, punctuation, and word formation according to the intended language and locale before handing over copy. DESCRIPTION: Linguistic errors damage trust and are defects, not optional polish. Preserve established names, protected literals, and intentional quotations. Use available language tools and authoritative references where useful, but do not treat a clean automated result or model confidence as proof; disclose specific unresolved uncertainty.

RULE-ID: copy.translation-natural SCOPE: translation TYPE: MUST TOPIC: localization RULE: Preserve the source's intended meaning and product truth while writing natural target-language copy that reads as though it was originally written for that audience. DESCRIPTION: Translate the action or thought in its interface context, not isolated words or source-language syntax. Use familiar phrasing, idiomatic word combinations, and connected prose; retain necessary professional terminology without needless formality or forced slang. Read the target text on its own for naturalness, then compare it with the source for omissions, additions, and changed meaning. Language-specific spelling, grammar, address, and punctuation follow the target locale; do not import English or Swedish conventions into another language.

RULE-ID: copy.us-english SCOPE: english-copy TYPE: MUST TOPIC: copy RULE: Use US English spelling, grammar, and vocabulary for English-language copy. DESCRIPTION: Keep established proper names and quoted source text intact; this language choice does not override explicit date, time, unit, or other formatting contracts.

RULE-ID: copy.contractions SCOPE: english-copy TYPE: MUST TOPIC: voice RULE: Write English interface copy in full forms, including validation, errors, status messages, and fallback patterns. DESCRIPTION: Use `do not` instead of `don't` and `cannot` instead of `can't`; the rule does not depend on word count. EXCEPT: Prose identified under copy.prose-scope may use natural contractions.

RULE-ID: copy.plain-language SCOPE: copy TYPE: SHOULD TOPIC: copy RULE: Use the plainest accurate words. DESCRIPTION: Remove business jargon, technical leakage, marketing gloss, and decorative phrasing.

RULE-ID: copy.concrete-meaning SCOPE: copy TYPE: MUST TOPIC: copy RULE: Ask “Is this clearly understood, or is it too vague?” and identify what the reader learns from the words in their surrounding context; replace vague claims with known facts, remove text that adds nothing useful, and ask when missing facts prevent accurate wording. DESCRIPTION: Plain words can still say almost nothing. Name the relevant object, action, state, consequence, or useful fact when context does not already establish it. Never invent specifics to make a claim sound meaningful; copy.truth and copy.unknown-behavior govern product uncertainty.

RULE-ID: copy.first-read-understanding SCOPE: copy TYPE: MUST TOPIC: copy RULE: Ask “Will the intended reader understand this on the first read, without having to translate, reread, or infer missing connections?” Judge understanding from the whole interface, including its labels, surrounding context, and conventions familiar to that audience; apply copy.no-convention-explanation before adding instructions. If wording remains hard to understand, rewrite with familiar words, a logical order, and explicit connections between ideas; explain necessary unfamiliar terms and use a concrete example when it makes an abstract point easier to grasp. Keep the words needed for understanding even when that makes the text longer. DESCRIPTION: Specific, accurate wording can still demand too much effort. Judge understanding from the reader's knowledge, not the writer's familiarity; never make the reader untangle compressed explanations. This applies at every text length and preserves product truth.

RULE-ID: copy.no-convention-explanation SCOPE: product-interface-copy TYPE: MUST TOPIC: guidance RULE: Omit instructions that explain an established UI convention when the control, its label, and surrounding context already make its use clear to the intended audience. Add explanation only for a specific uncertainty, unfamiliar behavior, or consequence the interface does not communicate. If the control is hard to recognise or use, correct its presentation and interaction before adding instructions; preserve necessary labels, accessible names, and consequence or recovery information. DESCRIPTION: Ask “What uncertainty remains after looking at the interface?” Familiarity depends on the audience and the actual presentation, not merely the component's name. This rule governs copy inside the product interface, not an explicitly requested tutorial or component reference; design corrections remain subject to the accepted scope and owning component's authority.

RULE-ID: copy.reader-language SCOPE: copy TYPE: MUST TOPIC: copy RULE: Write for the reader instead of mirroring the underlying data model. DESCRIPTION: Convert field names, enum values, status tokens, and key-value structures into natural language. EXCEPT: Preserve structured representation when the surface intentionally presents data in that form.

RULE-ID: copy.component-guidance.reader-language SCOPE: component-usage-guidance TYPE: MUST TOPIC: guidance RULE: Explain when and how to use a component in plain language. DESCRIPTION: Write for a designer or product author choosing a component. Describe its purpose, suitable situations, and important user-facing behavior without selectors, properties, events, code structure, or implementation instructions; keep technical contracts in the API reference.

RULE-ID: copy.sentence-case SCOPE: copy TYPE: MUST TOPIC: copy RULE: Use sentence case for all interface copy. Capitalize the first word of each sentence or standalone label; keep ordinary words lowercase elsewhere, including feature, page, menu, tab, action, status, and content names. Preserve established proper names and brand spelling, conventional acronyms, and capitalization required by the language. Never infer proper-name status from a word's appearance in the interface or its existing capitalization. Before handoff, check every capital beyond sentence or label starts against these permitted reasons and correct unsupported capitals. DESCRIPTION: A menu label's initial capital belongs to its position, not to the thing it names. Referring to a control or destination does not create an exception. Established spelling also preserves a brand's internal capitals or lowercase initial.

RULE-ID: copy.concise SCOPE: operational-copy TYPE: SHOULD TOPIC: voice RULE: Keep operational copy short and scannable as accuracy allows. DESCRIPTION: Lead with the point and use the fewest words that preserve meaning, consequence, constraint, recovery, and the next useful action; a reading surface may remain long when reading is the task.

RULE-ID: copy.paragraph-flow SCOPE: body-copy TYPE: MUST TOPIC: voice RULE: For body text longer than 120 characters, write connected prose with a natural rhythm; use commas and connecting words to join closely related thoughts where this improves flow, vary sentence length, and retain sentence breaks when the thought changes or needs emphasis. Avoid a succession of clipped sentences and preserve grammatical sentence boundaries rather than creating comma splices or run-on sentences. DESCRIPTION: Apply the threshold to the body text block, including spaces, not to each sentence or to unrelated interface labels combined. Short sentences remain useful for emphasis; clarity does not require making every sentence short or joining every sentence into one.

RULE-ID: copy.warmth SCOPE: learning-copy TYPE: MAY TOPIC: voice RULE: Use restrained warmth on learning and first-use surfaces. DESCRIPTION: Onboarding, setup guidance, and first-use empty states may be kind and conversational without becoming cute, jokey, or vague.

RULE-ID: copy.no-blame SCOPE: copy TYPE: MUST TOPIC: trust RULE: Describe the state or required action without blaming the user. DESCRIPTION: Confusion and invalid state are product conditions, not evidence of personal failure.

RULE-ID: copy.opt-out-neutral SCOPE: opt-out-copy TYPE: MUST TOPIC: trust RULE: Keep refusal and opt-out wording neutral. DESCRIPTION: Never shame, guilt, threaten, or coerce someone into staying, consenting, subscribing, or enabling a feature.

RULE-ID: copy.no-filler SCOPE: operational-copy TYPE: SHOULD TOPIC: voice RULE: Remove filler, apology, and performative politeness. DESCRIPTION: Words such as `just`, `simply`, `easily`, `please`, `oops`, `sorry`, `rhythm`, and `silent` rarely improve operational clarity.

RULE-ID: copy.minimal-first SCOPE: copy TYPE: MUST TOPIC: copy RULE: Start every piece of interface text from the fewest words that satisfy copy.first-read-understanding; retain words needed for understanding, while optional elaboration remains an explicit product decision, never a default. DESCRIPTION: Applies to all UI copy — menu items, buttons, calls to action, dialog primaries, labels, headings, hints, and empty states. A necessary noun, qualifier, connection, or explanation earns its place by reducing the reader's effort; do not add optional detail speculatively or out of habit.

RULE-ID: copy.no-context-restatement SCOPE: copy TYPE: MUST TOPIC: copy RULE: Do not restate context the surface already establishes. DESCRIPTION: Applies to all UI copy. A row or card menu says `Edit` and `Delete` — the row is the object. A page-level call to action says `New` — the page heading names what is created. A form dialog's primary says `Add` or `Save` — the dialog heading names the entity. Labels, hints, and headings follow the same principle: never repeat what the page, section, or component around them has already said. Words survive only when they add information the surface does not carry: a different object or destination (`Open report`, `Move to pending`), a resulting state (`Create draft`), genuinely mixed targets (a global surface such as a command palette), or the final destructive commit, which copy.buttons.destructive governs. EXCEPT: A field label or picker placeholder naming its own value per copy.labels.object and copy.pickers.placeholder is establishing context, not restating it — a `Reminder` field label inside a `New reminder` dialog is correct.

RULE-ID: copy.ellipsis SCOPE: copy TYPE: MUST TOPIC: copy RULE: Do not write ellipses into authored messages; reserve them for indicating displayed text that has been truncated. DESCRIPTION: An authored `Loading...` is not truncation. Apply content.truncation to decide between wrapping and clipping and content.truncation-disclosure to preserve access to the full content.

### Sentence case examples

These examples illustrate `copy.sentence-case`; the same ordinary word changes case with its position, while established names and acronyms retain their spelling.

| Context                        | Use                  | Avoid                |
| ------------------------------ | -------------------- | -------------------- |
| Standalone menu label          | Brief                | brief                |
| Empty state for briefs         | No brief yet         | No Brief yet         |
| Action on a brief              | Create brief         | Create Brief         |
| Settings for briefs            | Brief settings       | Brief Settings       |
| Reference to the settings menu | Open settings        | Open Settings        |
| Report status                  | Your report is ready | Your Report is ready |
| Action changing a status       | Mark as done         | Mark as Done         |
| Established product name       | Open Foundry         | Open foundry         |
| Established company name       | Connect to Apple     | Connect to apple     |
| Brand with a lowercase initial | iPhone settings      | IPhone settings      |
| Conventional acronym           | Your API key         | Your Api key         |

### Meaning and flow examples

These examples illustrate `copy.concrete-meaning`, `copy.first-read-understanding`, and `copy.paragraph-flow`; concrete replacements assume the described behavior is known to be true.

| Vague                       | Concrete                        |
| --------------------------- | ------------------------------- |
| Stay on top of what matters | See tasks due today             |
| Manage your preferences     | Choose which emails you receive |

Accurate but harder to decode: “Folder permissions govern contained files.”

Easier to understand: “Files use the same access settings as their folder.”

Clipped body text: “Generate fake paragraphs for a design that needs text. They read like office emails I would send if I did not need the job. Pick how many you want, copy them, and keep me away from the send button.”

Connected body text: “Generate fake paragraphs for a design that needs text, written like office emails I would send if I did not need the job. Pick how many you want, copy them, and keep me away from the send button.”

An `Edit` action in an identified row already has a clear object. Repeating the row’s name adds no meaning; `copy.no-context-restatement` still applies.

For `copy.no-convention-explanation`, omit “Use the tabs to switch between sections,” “Select a checkbox to choose an item,” and “Click save to save your changes” when the labelled controls already communicate these actions. Keep “Changes apply to everyone in this workspace” when true and otherwise unclear, because the control alone does not communicate that consequence.

## Buttons and actions

RULE-ID: copy.buttons.action SCOPE: button-label TYPE: MUST TOPIC: copy RULE: Label a button with the action it performs, not a generic `OK`, `Submit`, or `Confirm`. DESCRIPTION: Button text names the result of activation rather than the current state. Use concise actions such as `Delete`, `Save`, or `Start scan`; copy.buttons.object governs when the object adds meaning.

RULE-ID: copy.buttons.object SCOPE: button-label TYPE: SHOULD TOPIC: copy RULE: Name the action's object only when it removes real ambiguity. DESCRIPTION: `Send invitation` earns its noun on a surface that could send several things; where the surface already names the object copy.no-context-restatement applies. Do not append a fixed output format or processing detail unless it distinguishes a user choice or a consequence needed before acting. Concise conventional actions such as `Cancel`, `Back`, and `Continue` never need invented objects.

RULE-ID: copy.buttons.destructive SCOPE: button-label TYPE: MUST TOPIC: trust RULE: Name the destructive action explicitly and make its target clear through the button and its surrounding context. DESCRIPTION: `Delete` is sufficient when the target is already unmistakable. Apply copy.buttons.object when the button needs an object to remove ambiguity; never require it solely because this is the final destructive action. Preserve the consequence information required by interaction.consequence.

RULE-ID: copy.buttons.pairs SCOPE: action-group TYPE: SHOULD TOPIC: copy RULE: Give paired actions distinct outcomes. DESCRIPTION: Use a safe exit plus the real action rather than ambiguous `No` and `Yes` labels.

RULE-ID: copy.buttons.loading SCOPE: button-label TYPE: MUST TOPIC: feedback RULE: Do not author alternate button copy for processing states. DESCRIPTION: Activate the button's supported loading state as-is; its component contract owns whether and how visible text changes.

RULE-ID: copy.confirmation.alignment SCOPE: confirmation-dialog TYPE: MUST TOPIC: trust RULE: Align the confirmation statement with the committing action. DESCRIPTION: State the decision or consequence directly, then label the primary action as its continuation; use a safe exit plus the explicit action instead of a question answered by `Yes`, `No`, `OK`, or `Confirm`.

## Labels, placeholders, and help

RULE-ID: copy.labels.object SCOPE: form-label TYPE: MUST TOPIC: forms RULE: Make a field label name the value or choice. DESCRIPTION: The label must keep the empty control understandable without turning into an instruction sentence. Prefer the familiar object name; omit entry mechanics or format qualifiers already made clear by the field and its useful hint. Keep any qualifier needed to distinguish actual values or choices.

RULE-ID: copy.labels.optional SCOPE: form-label TYPE: MUST TOPIC: forms RULE: Mark optional fields with the word `Optional` and leave required fields visually unmarked; do not use an asterisk or another required-field indicator. DESCRIPTION: Unmarked fields are required by default; preserve programmatic required state for assistive technology. `form-fields.optional-placement` owns indicator placement, `forms.label` keeps labels persistent and accessible, and `forms.local-error` governs feedback when required information is missing.

RULE-ID: copy.typed-fields.no-placeholder SCOPE: typed-field TYPE: MUST TOPIC: forms RULE: Keep visible labels by default and omit placeholders in typed fields. DESCRIPTION: A compact sign-in may use the field name as a placeholder for username and password when each field retains a persistent accessible name. Keep examples and constraints in helper text.

RULE-ID: copy.pickers.placeholder SCOPE: picker TYPE: MUST TOPIC: forms RULE: Write an empty picker placeholder as `Select [thing]`. DESCRIPTION: Use the clearest object, such as `Select severity` or `Select language`; use bare `Select` only when no object fits.

RULE-ID: copy.helper.behavior SCOPE: helper-text TYPE: SHOULD TOPIC: microcopy RULE: Add helper text only when it changes successful behavior. DESCRIPTION: Explain a non-obvious constraint, format, consequence, or example instead of repeating the label.

RULE-ID: copy.helper.prevent SCOPE: helper-text TYPE: MUST TOPIC: validation RULE: Put important known constraints before failure. DESCRIPTION: Range, format, length, and irreversible consequence should appear early enough to prevent avoidable errors.

## Validation and errors

RULE-ID: copy.errors.problem-fix SCOPE: error-message TYPE: MUST TOPIC: errors RULE: Explain what is wrong or what needs to change; include a next step only when it adds useful information, and suggest retrying only when known behavior supports it. DESCRIPTION: A direct correction such as `Enter a whole number.` can be sufficient. `Name is too long. Use 50 characters or fewer.` adds a useful known limit; appending `Shorten it.` merely repeats the obvious. Do not require a separate problem sentence or recovery sentence when the message is already understandable in context.

RULE-ID: copy.errors.specific SCOPE: error-message TYPE: MUST TOPIC: errors RULE: Name the real failed object or condition. DESCRIPTION: `Error`, `Invalid`, and `Something went wrong` are not sufficient on their own.

RULE-ID: copy.errors.field SCOPE: field-error TYPE: MUST TOPIC: validation RULE: Name the expected field value or correction. DESCRIPTION: Prefer `Enter a valid email address` to a bare judgment such as `Invalid email`.

RULE-ID: copy.errors.request SCOPE: request-error TYPE: MUST TOPIC: errors RULE: Describe request-level failure without pretending to know its cause. DESCRIPTION: Distinguish known timeout, permission, conflict, unavailable service, and unknown failure only when the product has that evidence.

RULE-ID: copy.errors.calm SCOPE: error-message TYPE: SHOULD TOPIC: voice RULE: Keep error copy calm and direct. DESCRIPTION: Errors are not the place for jokes, personality, alarmist prefixes, or apology.

RULE-ID: copy.errors.punctuation SCOPE: error-message TYPE: SHOULD TOPIC: copy RULE: End complete validation and alert sentences with a full stop. DESCRIPTION: Button labels, field labels, statuses, and picker placeholders are not sentences and do not inherit this rule.

RULE-ID: copy.errors.fallback SCOPE: error-message TYPE: MUST TOPIC: errors RULE: Use fallback wording only when tailored copy cannot be written from known behavior. DESCRIPTION: A fallback is a safety net, not permission to invent product policy.

## Empty, missing, and status copy

RULE-ID: copy.empty.cause SCOPE: empty-state TYPE: MUST TOPIC: empty-states RULE: Explain the actual kind of absence. DESCRIPTION: Distinguish first use, no data, no search results, unavailable content, filtering, and loading.

RULE-ID: copy.empty.next-step SCOPE: empty-state TYPE: MUST TOPIC: empty-states RULE: Give the next useful action when one exists. DESCRIPTION: The action may create, reset, broaden, retry, wait, or return depending on the real cause.

RULE-ID: copy.empty.no-bare-results SCOPE: empty-state TYPE: SHOULD TOPIC: empty-states RULE: Avoid a bare `No results` message. DESCRIPTION: Name what was not found and how the user can broaden, reset, or correct the search when possible.

RULE-ID: copy.missing.none SCOPE: missing-value TYPE: SHOULD TOPIC: data-display RULE: Use `None` when a known field has no value. DESCRIPTION: The word communicates deliberate absence rather than loading or failure.

RULE-ID: copy.missing.pending SCOPE: missing-value TYPE: MUST TOPIC: data-display RULE: Use `Pending` only while the system is still gathering the value. DESCRIPTION: Do not use it for absent, failed, or inapplicable data.

RULE-ID: copy.missing.not-applicable SCOPE: missing-value TYPE: MUST TOPIC: data-display RULE: Use `N/A` only when the field does not apply. DESCRIPTION: Prefer a contextual word over an unexplained dash.

RULE-ID: copy.status.success SCOPE: status-message TYPE: SHOULD TOPIC: feedback RULE: When success needs an additional message under `RULE-ID: feedback.sufficient`, confirm what completed in one short sentence. DESCRIPTION: Existing control, content, browser, or operating-system feedback may already establish completion; routine success does not automatically need authored copy.

RULE-ID: copy.status.waiting SCOPE: status-message TYPE: SHOULD TOPIC: feedback RULE: Name long-running work when the wait is meaningful. DESCRIPTION: Use the real activity, such as saving, syncing, importing, or deleting, without promising duration.

## Dates and time

RULE-ID: copy.dates.human-display SCOPE: human-date TYPE: MUST TOPIC: data-display RULE: Display absolute dates as `D MMM YYYY`, optionally followed by a space and 24-hour `HH:mm`, such as `5 Sep 2026` or `5 Sep 2026 11:34`. DESCRIPTION: Use an unpadded day, a three-letter English month (Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec), and a four-digit year. Never use numeric month dates, full month names, ordinal suffixes, commas, or an AM/PM suffix. The fixed order and named month make dates compact and unambiguous internationally; preserve the product's timezone contract.

RULE-ID: copy.dates.machine-format SCOPE: machine-date TYPE: MAY TOPIC: data-display RULE: Use ISO date formats for machine, storage, API, or explicitly technical contexts. DESCRIPTION: `YYYY-MM-DD` is unambiguous when the surface is intentionally technical; do not describe it as a localized human date.

RULE-ID: copy.dates.relative SCOPE: relative-time TYPE: MUST TOPIC: data-display RULE: Use relative labels for activity, updates, and scheduled-date summaries within seven days of now; use an absolute date outside that window. DESCRIPTION: Activity may say `Just now`, `12m ago`, or `4h ago`; calendar summaries may say `Today`, `Yesterday`, `Tomorrow`, `3d ago`, or `In 3d`, optionally followed by 24-hour `HH:mm`. Use one shared formatter and preserve access to an exact date wherever precision matters. EXCEPT: Date inputs, calendar grids, chart axes, transaction and audit records, exports, and other precision-dependent contexts retain absolute dates.

RULE-ID: copy.dates.calendar SCOPE: relative-time TYPE: MUST TOPIC: data-display RULE: Interpret Today, Yesterday, and Tomorrow as calendar days in the product's display timezone, not elapsed 24-hour periods. DESCRIPTION: Keep date-only values as calendar dates without inventing a time; handle past and future values symmetrically, show an explicit missing value for unknown dates, and refresh relative labels as time passes.
