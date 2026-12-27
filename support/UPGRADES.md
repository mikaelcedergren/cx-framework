# Upgrade notes for cx-framework consumers

## 0.18.20

Personal AI workers can use the Node-only `server/ai` entrypoint. Register
each feature with the local coordinator and submit work from its durable
worker. Select API billing only through explicit operator settings. See
the Node runtime guide for the new contract. Existing consumers without
this capability require no changes.

## 0.18.19

Masthead chapter links show their labels immediately on hover or keyboard
focus. Existing chapter navigation needs no changes.

## 0.18.18

Natural gallery previews retain the original width and height ratio during
responsive lazy loading. Specify both dimensions when using automatic sizes.
Explicit crops remain independent for desktop and phone.

## 0.18.17

Use CxImageGalleryComponent to browse a group of images in a responsive grid
or masonry layout. Supply images in reading order with unique full-size src
and alt text. A preview, srcset, sizes, width and height let the browser load
smaller images before enlargement. Use motion="settle" with editorial styles
to opt into the gentle entrance. Each gallery owns its own lightbox. Pass
translated image ariaLabel values and gallery navigation labels as needed.

## 0.18.16

Mark a containing block with data-cx-reveal-section to replay cxReveal only
after the whole block leaves view. Text rises on the way down and drifts down
on the way back. Unmarked content still plays once. Use cxReveal="settle" on
a stationary frame around one direct image to ease its crop without fading.
Keep captions outside that frame. Use none for static entries in a mixed gallery.

## 0.18.15

Use CxRevealDirective with the editorial stylesheet for a one-time entrance.
Apply cxReveal="rise" to individual headings or paragraphs and cxReveal="fade"
to each photograph’s stationary frame. Set cxRevealOrder to lead (default),
follow or last to stagger nearby elements. These entrances finish even if
scrolling stops. Keep the existing cx-reveal and cx-reveal-rise classes for
continuous scroll-linked effects. Choose one behaviour per element.

## 0.18.14

For an immersive cover, set `fullHeight` on a cover hero. Enable `parallax` and choose
`parallaxStrength` from subtle, default, strong or dramatic. Existing covers retain their
current crop. On a decorative layer inside a clipped frame, use `cxParallaxStrength`
with `cxParallax` and reserve 114% height centred on its frame. Apply `cx-reveal` or
`cx-reveal-rise` from the editorial stylesheet to stationary content as it enters view.
Reduced motion keeps it visible and still.

Enable `chapterNavigation` on a masthead with ordered page links. Match each item's
id to the target section and end its href in that fragment. Leave 56px clear at the
reading edge on desktop. Compact layouts retain the menu.

`cx-framework-skills` now links the shared AI skills into `.claude/skills` for Claude Code as well
as `.agents/skills` for Codex. Run it once after upgrading. If the project ignores `.claude/skills`,
allow the five linked skill folders so they can be committed.

Compact Steps now shorten their connecting lines before the row scrolls, so long wizards keep every
step in view when there is room. Rows that already fit look the same.

Query Field fills in the only enabled operator and goes straight to its values.
Backspace skips that operator too. Set `quickFilter.anyOfOperatorId` to let a
shortcut replace an equivalent list selection shared across all OR branches.

Status Tag now supports `variant="plain"` for a colored icon and regular text
without a background. Existing tags keep their default appearance.

Hover the Table’s `+N` tag to see the hidden labels in order, separated by commas.
The list updates as the column width changes.

Context Dialog can follow its invoking control or row with `placement="auto"`.
Use top, right, bottom or left to prefer a side when it fits. The existing inline placement remains the default.
Use the optional `[body]` slot for a compact choice and `confirmDisabled` until it can be saved.
The content and actions use the menu frame and group spacing. The right action now defaults to primary. Set `mood="danger"` for destructive actions.
Cancel stays neutral on the left. Alt+Enter activates the enabled confirmation in the topmost Context Dialog.

Query Field accepts optional `quickFilter` on a local options field. Set
`{ operatorId: "is", order: 1 }` using a single-value operator from that field.
Choose a value from the shortcut submenu to filter each OR branch. It updates a matching
choice shared across the query and preserves unrelated conditions.

Button supports an inline or stacked layout and a link variant.
Action Bar displays up to four stacked buttons, then moves the remaining
actions into More in their original groups. Give every item a `name`.
Remove `priority` and `transparent` from action items. Put frequent commands
first and set `disabled` for unavailable actions.

Button and Icon Button accept `variant="subtle"` for a colored icon or
label over its matching translucent fill. The default mood stays neutral.
Table shortcuts use this variant. Existing buttons retain their appearance.

Table and Table View rows accept `quickActions`, a map of menu IDs to button moods.
Choose frequent commands from `menuItems` that have a `prependIcon`.
Their shortcuts appear beside
the menu on hover or keyboard focus and stay visible on touchscreens.
Both paths emit `rowMenuItemSelect`. The full menu stays available.

The full heading cell now opens its column menu, with separate targets for
reordering and resizing. Comfortable headers use eight fewer pixels of height.
Row spacing and compact headers keep their previous sizes.

Table View can now keep filters and column headings in view as the page
scrolls. Enable `stickyFilterBar` and `stickyHeader`. If a page header
already sticks to the top, pass its element as `stickyAbove`.
Pass `summaryItems` for clickable filter cards that fold into a compact row
on scroll. Pagination follows the last result. Handle `summarySelect`
with the same filters as the toolbar.
For a standalone Table inside a scrolling parent, enable `scrollInParent`
to keep pinned cells anchored to that parent. Set `stickyHeaderOffset` to the
height in pixels of any pinned controls above the table. Table View measures
that space automatically. Existing layouts need no changes.

The `--link` token now follows `--ink` across themes. Ordinary links stay
underlined, including links inside muted text, articles and Markdown.
In a clearly identified navigation list, use
`class="cx-link-quiet"` on anchors to underline only on hover and keyboard
focus. Existing `cx-text-link` text also takes the theme's ink colour.

For pages that scroll inside a fixed shell, add `cx-scroll-smooth` to the
scrolling container. Anchor links then glide to their sections and jump
instantly when Reduce Motion is on. The base styles include this behavior.

Sidebar layout keeps its 280px column and divider by default. Set
`fitContent` to fit short sidebars to their contents on wide screens.
Set `[divider]="false"` to remove the line in both arrangements.
Existing layouts need no changes.

Design guidance can match a saved reason, transfer example or exception.
When adding a reason, keep the original event ID for retries and use a new
event for new feedback. Changing an established exception requires the
current revision. Hosts that persist design guidance must preserve the optional
`retired` list of event hashes so delayed retries cannot restore removed guidance.
No changes to application code or styles are needed.

## 0.18.13

With Reduce Motion enabled, the masthead now measures the full brand before
deciding whether to show the symbol alone. The name stays accessible and
returns when space allows. No template changes are needed.

## 0.18.12

Cookie notice places the primary action on the right, including **Save choices**.
The optional `initiallyChecked` input defaults to false. It affects only unanswered boxes
in the Settings draft. Saved choices always take precedence. Opening Settings does not
grant consent. Leave this option off where active opt-in is required. No migration needed.

## 0.18.11

The two-purpose cookie notice places **Accept all** at the right edge as the primary
action. **Reject all** remains available alongside it. In Settings, the Back arrow discards
unsaved edits and returns to the notice or the opening page without changing consent.
No template changes are needed.

## 0.18.10

With both purposes, the initial notice offers **Reject all**, **Accept all** and **Settings**.
Settings opens individual choices without changing consent. **Save choices** applies the
selection. The footer and policy link reopen those choices directly.
Single-purpose notices and existing preferences are unchanged. Keep your current
`cx-cookie-notice` markup. Update tests for both purposes to use the new action
labels and open Settings before interacting with the checkboxes.

## 0.18.9

Explorer rows are 32px tall with 2px of padding above and below their content.
Pinned items, root items, folders and nested items share that height, including
while renaming a folder. No consumer changes are required.

## 0.18.8

Nested bullet and numbered lists now have 8px of space above and below them in
document editors and rendered editorial text. Spacing between items at the same
level is unchanged. No consumer changes are required.

## 0.18.7

`cx-chart` now updates its axes, legends, tooltips and series colours when the
document theme changes. No consumer changes are required.

## 0.18.6

`cx-password-field` now accepts an optional `placeholder`. Existing forms need no
changes. For a compact sign-in, pair `label=""` with `ariaLabel="Password"` and
`placeholder="Password"`. Large password fields now match large text field corners.

The detail panel now closes from the X at the top right of its header. Remove
any duplicate Close button from custom footers. An empty footer now collapses automatically
and gives its space back to the panel body.

Use `iconShape`, `iconMood` and `iconSize` on `cx-list-item` to style its leading
icon. The defaults give you a plain, muted 16px icon.

Filled accent buttons use `--on-accent` for their labels and icons. It defaults
to the theme’s `--on-emphasis` color.

Use `size="large"` on `cx-menu` for spacious actions with bold labels and
24px leading icons. Set a menu item's `prependIconColor` to a named palette
color for category identification. The same input is available on `cx-option`.

In `cx-side-nav`, place account controls in `[account]`. Use `[footer]` for
actions or other content above the account area. The sidebar draws the divider
above the populated account area and hides empty slots.

## 0.18.5

The site gate accepts the password `dev` on a numeric loopback development listener when
`NODE_ENV` and `CX_EXECUTION_SCOPE` both equal `development`, `HOST` equals `127.0.0.1`,
and release validation is unset. Consumers select this password explicitly in their personal
preview configuration. The signing secret still needs its full strength. Owner sign-ins can
use `isLocalDevelopmentPassword(password, environment)` from `server/configuration` together
with an exact `dev` username. Deployed services continue to use their configured credentials.

## 0.18.4

Add `cx-cookie-notice` to a site footer and supply its cookie-policy URL and purposes.
The notice inherits the site theme and page language. English, Swedish, German, French,
Spanish, Italian and Polish copy ships with the framework. Unmatched and absent site
languages use English. Regional variants such as French Canadian use their base language. Set
`statisticsProvider` to the actual provider name and `enquiries` to false for sites
that measure visits alone. Configure tracking to start **off** and respond to every
`consentChange`, including initial preferences, withdrawals and changes in another tab.

```html
<cx-cookie-notice purposes="both" [policyHref]="cookiesUrl" [policy]="cookiePolicy"
  statisticsProvider="Google Analytics" (consentChange)="applyTracking($event)" />
```

For one optional purpose, **Accept** allows it and **Reject** turns it off in one click.
For both purposes, visitors tick the categories they want before choosing **Accept**.
Set `[expiryDays]="180"` to remember each new decision for 180 days, including refusals.
Without a lifetime, choices stay saved until changed or cleared. Revisiting a page never
renews the expiry. The site's tracking integration still owns the lifetime of its analytics cookies.

A policy-page button can reopen the same mounted notice using a template reference:

```html
<cx-button text="Change cookie settings" (click)="notice.openSettings($event)" />
<cx-cookie-notice #notice purposes="statistics" [policyHref]="cookiesUrl"
  [policy]="cookiePolicy" [expiryDays]="180" (consentChange)="applyTracking($event)" />
```

When replacing an existing site notice, migrate valid earlier decisions and their original
deadlines before mounting the component, including refusals. Use the root export
`cxImportCookiePreferences(storage, { statistics, marketing, expiresAt })`. Supply only
known boolean decisions and each original absolute expiry in milliseconds. Existing
framework records take precedence. Remove the site's legacy keys after a successful call.
When browser storage is unavailable, catch the storage error and keep tracking off. Do not treat the initial
`consentChange` event as a new decision or restart a site's existing retention period.

Derive `cookiePolicy` from the hosting provider's trusted region using
`cxCookiePolicyForRegion(region)`. It defaults to opt-in for the EEA and UK.
Other or missing regions stay quiet with optional tracking off unless a visitor explicitly
opts in. A site can supply its own `{ optIn, optOut }` lists of uppercase country or
subdivision codes to reflect its practices. An opt-out region permits the configured
purposes by default and always honours a saved refusal. Handle any applicable browser
opt-out signal in the site's tracking integration before loading services. The pattern
never requests location or loads tracking services. Preferences are stored per origin.

## 0.18.3

Cards and other content regions now render during server-side generation without starting
browser-only focus observers. This restores complete static page content for search engines
and visitors without JavaScript. Browser keyboard behavior and public APIs are unchanged;
consumers only need to update the package and rebuild.

## 0.18.2

Use the dropdown footer when someone needs to create a missing item and select it immediately.
The README includes a style preset example. The shared design instructions now guide agents
through learning from concrete corrections during active work, including fixes the owner
makes directly.

Top-level bullets and numbered lists in the Markdown editor's document mode now have an
extra 8px of left indent. Existing consumers can adopt this release without code changes.

## 0.18.1

Backspace in an empty heading immediately after a list removes the heading and returns the
cursor to the final item. The writer can continue that item or press Enter to start the next one.

## 0.18.0

### Markdown list alignment and Backspace

Numbered lists use the same indentation as bullets. Multi-digit numbers reserve extra marker
space only when needed. Backspace on the blank paragraph after a list returns to its final
item. If the item ends with a divider, Backspace selects it. Pressing Backspace again removes
the divider and keeps the cursor in that item. Undo and Redo preserve the transition.
No consumer migration is required.

### Form dialogs open ready for input

`cx-dialog` focuses the first editable field in its body when it opens.
Remove local first-field focus handlers and redundant `cdkFocusInitial` markers.
Keep an explicit marker only when the task calls for a different starting point.

### Popovers in zoomed layouts

`cx-popover` retains its owner's effective CSS zoom when its surface moves to the document
body. Content, spacing, and corners therefore keep the trigger's scale, including nested zoom
and changes while open. The shared floating-surface controller measures in that logical space
and continues to supply viewport-pixel positions and measured dimensions. Pass the existing
`owner` element for anchored surfaces; otherwise the popover's host supplies its zoom.
`maxWidth` remains a logical content cap. No new input or consumer migration is required.

### Live dropdown labels

`cx-dropdown` now updates its visible label, accessible name, and automatic selection prompt
when `label` or `ariaLabel` changes after rendering. Clearing the label removes its header;
explicit accessible names and placeholders keep their existing precedence. Selected values,
search, and open state are preserved. No consumer migration is required.

### Spinner icon removed

The `spinner` icon and `cx-icon` spinning animation are removed. Replace loading
icons with `cx-spinner`, or use the owning control's public `loading` state.
Spinner sizes are `small` (16px), `default` (24px), `large` (32px), `xlarge`
(64px), and `auto`. Keep the existing mood. When surrounding status text already
announces the work, mark the spinner `aria-hidden="true"` to avoid a second announcement.

### Structured pasting in the Markdown editor

Normal paste recognizes common visual bullet and checkbox characters as real lists. A short
standalone label directly above a plain-text list becomes a level-three section heading; full
sentences, separated introductory paragraphs and explicit Markdown keep their existing meaning.
Soft-wrapped plain-text prose joins into paragraphs. Rich HTML keeps headings, links and emphasis;
visual lists made with paragraphs or line breaks become lists, and double line breaks become
paragraph boundaries. Deliberate single HTML line breaks remain intact for addresses and verse.
Nested items, numbering, checkbox state, inline spaces and active formatting survive conversion.
Internal editor copies, code blocks and explicit paste-as-plain-text keep their literal structure.
This is local structural conversion, with no AI call or wording changes. No consumer migration.

### Predictable Markdown editing

The Markdown editor keeps adjacent bullet lists as one list and joins consecutively numbered
lists. Explicit numbering restarts and real paragraph, heading or divider boundaries remain.
Simple items save compactly; items with multiple paragraphs retain the required blank lines.
Backspace and Delete at sibling-item boundaries join the text without extra hidden paragraphs.
Enter splits paragraphs and items without carrying separator spaces into the new block. Undo,
checkbox state, nested content and active formatting remain intact. Existing values normalize
inside the editor; consumers continue to store the emitted plain Markdown string.

### Document ingress

Document blockquotes now use the shared 22px editorial lead size, normal weight and upright
text, with the normal text color and no quotation rule or indentation. In the editor, type
`>` followed by Space to begin one. The Markdown remains a standard blockquote. Compact
UI Markdown retains its existing quotation styling.

### Markdown editor divider selection

Selected dividers now use the primary color. Click a divider and press Backspace or Delete
to remove it; the editor’s existing Undo restores it. No consumer changes are required.

### Mural picker

Mural thumbnails no longer show visible captions, including preset gradients. Image labels remain
accessible button names. Opening the picker focuses its search field; cancelling or applying
returns focus to the settings control as before.

### Moving Explorer items and document spacing

`cx-explorer` adds `movable` (false by default) and `itemMove`. Enable it on an editable
Explorer to move items using folder-header drop targets or the keyboard-accessible **Move to**
menu. Closed and empty folders accept drops. Persist `{ itemId, fromFolderId, folderId }`,
append the item to the destination, and echo `folders`; selection and pinned identity stay intact.
Existing within-folder and pinned reordering are unchanged.

Shared editorial typography now uses progressively smaller top gaps for H1–H4 and no added
top gap for the first heading. Heading bottom spacing is unchanged. List-item spacing is tighter,
including paragraph-wrapped bullets in document editors.

### Optional toast timer

`cx-toast` accepts `timed: boolean | undefined`. Leave it omitted for existing behavior:
plain non-dismissible notifications close after five seconds, while actionable or dismissible
notifications persist. Set `timed` to `true` for a five-second countdown even with actions, or
`false` to keep a notification open. Hover and keyboard focus pause the remaining time. Handle
`openChange` for timer expiry as well as manual dismissal. Use timed actions only where expiry
is safe and recovery remains available elsewhere.

### Whole-site search exclusion

`noindexHeader("all")` from `server/security` explicitly marks every response `noindex, nofollow`.
Mount it before routes when the entire product should stay out of search. Existing path-list calls
and their defaults are unchanged; a `"/"` path entry remains invalid. This does not restrict access,
and crawlers must be able to fetch URLs to read the header.

### Thumbnail and file card

`CxThumbnailComponent` (`cx-thumbnail`) accepts a required `file` with `src` and `name`, optional `mimeType` and `alt`, an optional `previewSrc`, `variant` (default or page), `fit` (contain by default, or cover), `borderRadius` (default or none), and `loading`. Use none when an enclosing surface owns the corners. The page variant has a common top and side inset, rounded content corners and no bottom gap; it crops from the top. The default variant keeps an inset on every side and uses fit to preserve or crop images. It renders images, escaped text excerpts and bounded CSV/TSV previews; unsupported, empty and failed previews retain a stable footprint. Text fetches are capped at 1 MiB and PDFs at 25 MiB. Requests are cancelled on replacement or destruction.

For PDF first pages, provide `CX_THUMBNAIL_PDF_RENDERER` with a `CxThumbnailPdfRenderer`: an async function receiving bounded PDF bytes and an `AbortSignal`, returning an image `Blob`. The adapter owns its PDF engine and must honour cancellation and release its resources. Without a provider, supply `previewSrc` or accept the labelled fallback. Cortex uses its existing PDF.js dependency; the framework adds no PDF dependency.

`CxFileCardComponent` (`cx-file-card`) composes Thumbnail with the filename, optional `metadata`, a `[slot=meta]` content slot, `menuItems` and `thumbnailVariant` (default or page). The footer has no file icon. Small, discreet text beneath the filename shows the detected file format by default; metadata replaces it, and projected meta content takes precedence over both. Keep the slot read-only. The menu button uses its default size. One rounded border surrounds the preview and footer, separated by an opacity-low line; the filename truncates on one line with the shared full-name tooltip. It is passive by default; `interactive` exposes a button emitting `pressed`, and the separate menu emits `menuItemSelect`. Bind these to product-owned viewing and downloading. Files are structurally compatible with Lightbox. Compose with `cx-grid`; the File card Attachments example uses three columns at a constrained panel-sized width, with `thumbnailVariant="page"`.

### Assistant

`cx-assistant` provides an application-wide hairline, ribbon and answer window. Mount one per app. Supply `actions`, `quickActions`, `context`, and a `respond(request)` callback; handle `select` to perform actions. `query` actions prefill without sending. A `pick(element)` callback opts into contextual picking. `shortcut` defaults to true (Cmd/Ctrl+K); turn it off for additional embedded specimens. `open` supports two-way binding. `maxInputTokens` defaults to 512; UTF-8 byte length supplies a conservative token upper bound, and oversized questions stay editable without submission. The host must enforce its own request budget. Project additional answer content with `[cxAssistantAnswer]`. The component makes no network calls and owns no product data. Abort signals invalidate dismissed or superseded answers.

Cortex now uses Assistant for global navigation. Launcher remains a standalone list picker; it no longer owns Cortex's Cmd/Ctrl+K interaction.

This file records what changed about **using** the library, version by version, for the
agent working in a consuming product. Read the section for every version between the one
the product currently has and the one it is moving to.

Scope: public component APIs, defaults, required markup, portable working rules, and behaviour a consumer can
observe or must adapt to. Not internals, not visual refinement, not source-side tooling.
`components/guidance.json` remains the authority for how to use a component _now_; this
file only explains what moved and what to do about it.

Entries name the component, state the change, and give the action to take. Every shipped
version has a section, including one that only says nothing changed for consumers: a
forgotten note and a quiet release must not look the same from here. Packaging refuses to
apply a version whose section is missing.

### Additional component and token changes

- Lightbox places previous/next at the sides of the preview and file-specific controls in its header. Existing inputs and navigation behavior are unchanged.

- `cx-list-item` adds `padding="default|sm|md|lg|xl|2xl"`. Default preserves parent list density (compact uses sm, comfortable uses md) and standalone md spacing. Explicit presets apply to both the row and expanded content, overriding list density.

- `cx-lightbox` now previews files. Replace `[images]` with `[files]` and `CxLightboxImage` with `CxLightboxFile`; each item needs `src` and `name`, with optional `mimeType`, byte `size`, `alt`, and `caption`. Navigation and open/index bindings are unchanged. Defaults now say “File preview”, “Previous file”, and “Next file”. Images gain zoom/fit; PDFs use the browser viewer with open-in-new-tab fallback; audio/video use native controls; text, Markdown, CSV and TSV have bounded read-only previews. Other formats keep the original download available. Text fetches are limited to 1 MiB, PDFs to 25 MiB; text rendering stops at 2,000 lines or 200,000 characters, tables at 200 data rows and 40 columns. Bind `(download)` to handle authenticated or cross-origin downloads; otherwise the component uses a native download link. PDF/text fetches require same-origin access or CORS. No Office conversion, remote preview service, or compatibility alias is provided.

- `--outline-tab-offset` now defaults to `2px` instead of `-2px`, placing keyboard focus rings outside controls with a 2px gap when consumed directly. Components consume it directly. List rows and tree controls keep their outward rings visible; Cards and Detail panels preserve necessary content entry points without redundant stops. Resize handles use the existing visible info-colored line as focus feedback. Popover scrollbar thumbs no longer take keyboard or pointer focus; keyboard scrolling belongs to the content.

- Light and High contrast now use `#0000001a` for `--overlay-backdrop` (approximately 10% black per overlay); Dark and Night use `#00000026` (approximately 15%), replacing the heavy 80% dimming. Nested overlays add dimming progressively. Legacy inherits the lighter default; Aqua, Wireframe and Estuary are unchanged. Backdrop blur remains separate. Custom themes can keep their own opacity through the same token.

- Toasts now use layer `1400` and tooltips layer `1500`, so the tooltip role sits above transient notifications. Existing token names stay the same. Custom themes should preserve this order.

- Rename `--ease-out-in` to `--ease-in-out`. Its curve remains `cubic-bezier(0.4, 0, 0.15, 1)`; update custom theme definitions and references to the new name. No compatibility alias is provided.

- Blur now has two independent roles. `--frost-softness` is the final glass-surface blur (`24px`); the new `--overlay-backdrop-blur` is the final blur behind overlays (`2px`). Consume each directly, without calculations. Custom themes that previously used frost softness to control overlay blur must now set the overlay token explicitly. `--overlay-backdrop` still controls only colour and dimming. Estuary and Legacy set both blur tokens to `0px`. See [Choosing the blur role](../tokens/README.md#choosing-the-blur-role) for usage.

## 0.17.16

Use the [complete core inventory](../tokens/README.md#complete-core-inventory) directly. Token definitions now include purpose comments; new shared roles still require explicit design approval. There are no compatibility aliases.

- All default definitions now live in `tokens/_core.scss`; named themes and the optional corner profile override them in `tokens/_themes.scss`. Keep loading `@mikaelcedergren/cx-framework/tokens` once from the application stylesheet. The former category partials are removed. For component media queries, import `tokens/breakpoints-scale`; for spacing iteration, import `tokens/spacing-scale`. These helpers emit no global token CSS.
- Rename `--radius-pill` to `--radius-full`, `--font-size-display` to `--font-size-hero`, and `--measure-sm`, `--measure-md`, `--measure-lg`, `--measure-xl` to `--content-width-sm`, `--content-width-md`, `--content-width-lg`, `--content-width-xl`. Existing utility class names remain unchanged.
- `--corner-softness` stays core and references `--radius-xs`. The six larger named radii now use explicit pixel values, with matching overrides preserving Estuary, Legacy and square-corner appearance. Custom corner profiles must set their intended named radii explicitly; changing only `--radius-xs` or `--corner-softness` no longer recalculates that scale. The hero font-size clamp and centered-gutter calculation are unchanged.
- Replace heading/small line-height tokens with `--line-height-tight` (1.2), and body-relaxed/editorial-body/editorial-lead with `--line-height-relaxed` (1.5). The former 1.4 relaxed text now has more breathing room. The unused body-lg line-height token is removed.
- The utility bar uses the new core semantic pair `--admin` / `--on-admin`, replacing `--utility-bar-surface` / `--on-utility-bar`. Use it for visibly distinct internal, admin or prototype controls. It does not add a component mood or control access.
- Choice fills use `--primary`, `--primary-alt` and `--on-ink` directly. Border hover/open/active colours use `--opacity-mid`. Field interaction outlines use `2px solid var(--opacity-low)`. Focus/active outline aliases are removed; components retain their direct `none` and `-2px` declarations. Keyboard rings still use `--outline-tab` and `--outline-tab-offset`.
- Disabled treatment, 16px choice geometry and exceptional 48px controls belong to their components. The global disabled-opacity, choice-size and large-control tokens are removed. Icon sizes belong to the public `cx-icon` size API; global icon-size tokens are removed. Standard and small controller sizes remain core.
- Transparent palette, neutral, backdrop and shadow colours use hex alpha. Alpha rounding is intentional. Neutral blue-tinted mixes are fixed theme hex colours now, so overriding blue no longer recalculates neutral structure. Semantic colours reference palette entries when appropriate; deliberate custom theme colours, including Estuary statuses, remain supported.

## 0.17.15

- `cx-masonry` keeps the first item in every column aligned to the top in Safari,
  while preserving natural item heights and the configured gaps. No consumer
  markup or API changes are needed.

## 0.17.14

- `cx-masthead` uses layout dimensions for brand fitting, keeping the same
  symbol-only threshold inside scaled previews and presentations. No consumer
  changes are needed beyond the custom-brand markers documented in 0.17.13.

## 0.17.13

- `cx-masthead` keeps only the brand symbol when the full brand cannot fit beside
  navigation and actions, restoring the name when space returns. The accessible
  name and home link remain unchanged. Built-in logo/heading brands need no changes;
  text-only brands remain named. Custom brand links opt in by marking their sibling
  symbol and plain-text name with `cxMastheadSymbol` and `cxMastheadName`. Omit the
  built-in brand inputs and keep the symbol decorative. No viewport breakpoint or
  consumer CSS override is needed.

- `cx-checkbox` retains a square silhouette with small rounded corners in browsers
  without `corner-shape` support, including Safari. Its API is unchanged; consumers
  need no overrides. Radius guidance now explicitly accounts for element size,
  perceived roundness and the control's semantic shape.

- `cx-drop-indicator` adds a visual landing marker for block reordering. Project
  an inert sizing copy through the default content slot to match the destination
  footprint; without content it reserves one standard control height. Render only
  the current valid destination. The collection still owns drag handling, sorting,
  cancellation and accessible announcements. No inputs or events are required.

- `cx-card` adds `iconShape`, default `none`, using the existing `CxIconShape`
  square and circle treatments. Card mood colors the icon and its shape through
  `cx-icon`. Bare icons retain their 20px size; shaped icons use a 32px frame
  with a 20px glyph. Existing cards keep their current presentation.

## 0.17.12

- The portable bootstrap now requires checking surface purpose, workflow ownership,
  and meaning conveyed by context before placing actions or adding interface copy.
  Keep each full workflow in its designated home and use contextual quick actions
  only for self-contained decisions. Read the updated bootstrap before product work.
  Classify prose separately from operational interface copy: English labels,
  validation, errors, status messages, and fallback patterns use full forms such as
  `do not` and `cannot`; explanatory, narrative, editorial, and persuasive prose may
  use natural contractions under `copy.prose-scope`.

- The portable `layout.no-page-horizontal-scroll` rule now explicitly covers
  component layouts as well as pages. Use supported wrapping and stacking by
  default; reserve bounded horizontal scrolling for content or established
  interactions that need it, and fix overflow instead of concealing it. Existing
  intentional scrolling patterns, including tabs, remain supported. Existing spacing
  rules now clarify that responsive gaps reuse the shared scale and breakpoint:
  components own internal changes, and layout primitives own surrounding gaps.
  Compact layouts do not require every gap to shrink.

- `cx-masthead` adds optional `menuGroups` for grouped navigation in its compact
  drawer and a `[menuFooter]` / `[cxMastheadMenuFooter]` slot for account or appearance
  controls. Groups use `id`, optional `label` and `collapsible`, and an `items` array
  of `CxMastheadItem`; empty groups are omitted. Desktop `items`, the existing flat
  menu, and header defaults stay unchanged. Compact navigation now uses the standard
  body text and control sizes with tighter spacing between items. Applications with a desktop sidebar
  can supply the same destinations to the masthead and remove consumer-owned mobile
  toggles, drawers, and responsive menu styling. The masthead owns disclosure,
  dismissal, keyboard focus, and compact-menu motion.
  Every navigation item must have a non-empty label; blank labels are now rejected.

- Tables, table views, disclosures, cards, metrics, page layout, and transient overlays now own
  their print presentation. Tables wrap without screen column widths; rendered disclosure content
  is included; interaction controls and overlays are omitted. Printing retains the current loaded
  rows rather than fetching additional pages. Remove consumer print overrides of component internals.
  Shared base styles preserve colour, settle motion, and keep headings with following content.
  Products still own paper margins, application chrome, titles, and print-theme selection.

- `cx-kpi` now fills the height allocated by its layout container, so stretched
  grid rows display equal-height cards. No consumer changes are required.

- `cx-markdown-editor` now indents across adjacent lists of the same kind with Tab,
  retaining nested children, checkbox state, cursor position and Undo/Redo.
  Shift+Tab moves an item back out. No consumer changes are required.

## 0.17.11

- `cx-assistant` now starts in its resting bar and plays the existing gradient
  sweep once. It opens the ribbon on hover instead of showing it automatically
  on page load. No consumer changes are required.
- `cx-image` now accepts `"none"` for `image.borderRadius`. It
  removes rounding from images and their loading/error surfaces. Existing defaults
  and other radius choices are unchanged.
- To make a site square, add `cx-corners-square` to the document root alongside
  its theme class (`--corner-softness: 0px`). Avatar and
  Launcher inset corners now honour zero as well. Explicit circle
  and pill modes remain round; no per-component overrides are needed.
- Framework authority and evolution is now explicit in the portable bootstrap.
  Consumer requests are evaluated for general fit; local feature work never
  authorizes a site-specific exception or substitute. Route repository agents to
  the packaged `ai/design/00-start-here.md` and its linked authority contract.

- Product manifests now accept `frontend.rendering: "ssr"` for hybrid sites and web apps
  whose public HTML is rendered per request. Static sites still require `ssg`. Use a
  product-owned Angular server renderer with the framework's existing HTTP, identity,
  storage and release primitives; no renderer or browser dependency is added to the
  portable Node runtime. Deploy changes affecting both rendering and browser code as
  a paired release.

## 0.17.10

- Interactive discreet cards now lift with a stronger shadow on hover and keyboard focus,
  using the slower motion token. Reduced-motion preferences suppress the lift. Keep using
  the existing `discreet` variant; no consumer markup or local styling is needed.
- Copywriter guidance now covers natural, faithful translation and terminology consistency.
  Use the packaged translation reference when reviewing multilingual product copy.
- Public component APIs and Node runtime contracts are unchanged.

## 0.17.9

- Dialogs opened from a menu now retain the menu trigger as a focus return target
  after the menu disappears. Closing a conditionally rendered dialog also restores
  focus before its ownership is torn down. Consumers need no new inputs or local
  focus handlers; keep using the dialog's open state and action outputs.

## 0.17.8

- The shared keyboard-focus tracker now recognises Option-Tab and Shift-Option-Tab,
  macOS WebKit's native link-navigation shortcuts. Keyboard focus rings remain
  visible during those journeys; pointer input still clears keyboard mode and
  Ctrl/Command-Tab does not enable it. Keep `provideCxKeyboardFocus()` installed;
  no consumer markup or styling change is required.

## 0.17.7

- Inline `cx-validation-message` text now uses the readable supporting-text token;
  its icon retains the semantic mood. Estuary's status palette is unchanged.
  Consumers need no markup changes and should not recolour message text locally.
- The isolated WebKit guard now permits reading transport globals and their
  prototypes during framework support detection. Calling or constructing those
  transports still fails closed, and the replacements remain immutable. Keep
  using the shared Playwright fixture adapter; no consumer workaround is needed.

## 0.17.6

- Estuary's `success`, `warning`, `danger`, and `info` now use Light's explicit
  status colours, including alternate shades and opacity tints. Its pastel hue
  palette, primary green, accent tangerine, surfaces, and foregrounds are unchanged.
  Use semantic roles for status and hue tokens for intentional pastel fills.
  No component API or markup migration is required.

## 0.17.5

- Designer now resolves experience decisions from the product's purpose, context, and existing
  system, with source-backed component guidance. Use the updated packaged skill for design work.
- Cleaner now handles `refactor` as a conservative web codebase audit with a strict evidence
  threshold, preserved UI and SEO, and deep isolated functional verification. Native applications
  and accessibility auditing are excluded by default. Use the updated packaged skill and retain
  the consuming product's own authority and operational boundaries.
- Browser and Node runtime APIs are unchanged; no application code migration is required for
  this release.

## 0.17.4

- Browser releases preserve Google's HTML ownership-verification files verbatim when
  the generated filename and plain-text token match. These files remain covered by
  the sealed artifact digest; normal HTML pages still require their build marker.
  Include the downloaded file in the browser build's root assets. Release operators
  and production servers must both update before selecting an artifact containing it.

## 0.17.3

- Assistant resolves its viewport dimensions before the first render, so its
  initial ribbon has a valid numeric width before the resize observer runs.
  Its border and halo now paint a synchronized conic gradient directly on their
  own surfaces, without rotating oversized child layers. Motion keeps its angle
  across state changes and stops in idle, static open, hidden-document and reduced-motion
  states. No consumer changes are required.

- Immediate follow-up answers clear the submitted text and keep keyboard focus in
  the input, including when a response arrives before the transition to the waiting
  state completes. No consumer changes are required.

- The shared E2E runner supports explicit macOS WebKit selection. WebKit suites
  must use the guarded test fixture described in [the platform contract](../platform/README.md#hermetic-e2e-modules).
  Chromium remains the default; existing Chromium suites need no migration.

## 0.17.2

- The shared E2E runner handles owned processes exiting during shutdown
  inspection. It still proves process death before removing temporary state,
  rejects unproven surviving processes, and authenticates every signal. No
  consumer configuration changes are needed.

## 0.17.1

- The web platform now requires exact Angular and CDK versions from
  `platform/web-standard.json` in every browser and authoring workspace.
  Update the matching runtime, compiler, CLI and build declarations and lockfiles
  together. Browser workspaces must also declare `@angular/forms`, required by
  the updated CDK; Node-only workspaces still declare no browser peers.

- `cx-markdown-editor` converts `->`, `<-`, `<->`, `=>`, `<=>`, `!=`, `<=`,
  `>=`, `+/-`, and `...` into Unicode symbols when followed by Space.
  Backspace immediately restores the literal pattern; Undo/Redo is supported.
  Code, link destinations, pasted text, and existing documents remain literal.
  Symbols persist through the existing Markdown value; no consumer changes are required.

- `cx-markdown-editor` supports Option/Alt+ArrowUp and Option/Alt+ArrowDown to
  move paragraphs and list items among siblings. Nested children, checkbox
  state, formatting and selection travel with the moved content. Boundaries do
  not change indentation. Each move supports Undo/Redo and emits the usual
  markdown value; no consumer changes are required.

- `cx-explorer` adds `itemOrderChange` (`{ folderId, itemIds }`) and
  `pinnedItemOrderChange` (`readonly string[]`). Editable folder items and pinned
  shortcuts support dragging and Alt+ArrowUp/ArrowDown. Persist and echo each
  order through `folders[].items` and `pinnedItemIds`; the orders are independent.
  Folder membership and content are unchanged. Consumers using editable items
  should handle these outputs to retain reordering.

- `cx-markdown-editor` fixes repeated Backspace after exiting an empty list
  item. The next Backspace deletes the blank paragraph and moves to the previous
  item's text instead of recreating an empty bullet. This applies to bullet,
  numbered, and checkbox lists; no consumer changes are needed.

- `cx-explorer` adds `pinnedItemIds` (default `[]`). Supply ordered IDs of
  existing folder items to render shortcuts above the hierarchy, separated by
  spacing without a visible heading. Persist pins in the consumer and supply its
  pin/unpin actions. `folders[].items[].menuItems` now optionally replaces
  `itemMenuItems` for an individual item and its shortcut; built-in actions
  remain. Existing consumers require no changes.

- `cx-alert` adds optional `expandable` (default false), `expanded` (default
  false), and `expandedChange`. Expansion reveals the existing description slot
  and action together; the heading and dismiss remain visible. The whole alert
  toggles except independent controls and text selection. Empty descriptions
  offer no toggle. Collapsed content preserves its state and is removed from
  keyboard and assistive technology access. Existing alerts keep their normal
  presentation.

## 0.17.0

- `cx-hero` separates composition from framing. Rename old `variant="cover|split|stacked"`
  to `layout="cover|split|stacked"`. The default is now `stacked`; existing cover
  heroes that omitted the old prop must explicitly set `layout="cover"`.
  New `variant="flush"` fills one half of a split hero, with `mediaSide="start|end"`
  choosing the desktop image side. Mobile remains copy-first. The optional
  `caption` slot stays beneath meaningful media and is unavailable on covers.
  Button sizes and existing alignment, overlay, fade and masthead options remain.
  Parallax travel increases modestly from 6% to 8%, retaining a static crop when
  reduced motion is requested.

- `cx-card` adds `variant="discreet"`: transparent at rest, with a soft shadow on
  interactive hover or keyboard focus and no scaling. The new `padding` presets
  `md`, `lg`, `xl`, and `2xl` give 16, 24, 32, and 64px outer insets across
  every variant. Omit it to keep existing spacing. Keep a visible action cue
  in interactive discreet cards, including for touch users.
- `cx-card.borderRadius` also accepts `xs`, `sm`, `md`, `lg`, `xl`, and `2xl`.
  Existing `default`, `none`, and custom pixel numbers remain supported. Inner
  clipping now subtracts padding and border from the outer radius instead of
  repeating it; projected elements still own their own corners.

- `cx-spinner` now represents indeterminate loading only. Replace countdown uses
  of `<cx-spinner [segments]="total" [value]="left">` with
  `<cx-countdown-ring [segments]="total" [remaining]="left">` and import
  `CxCountdownRingComponent`. Size, mood, and accessible label remain available.
  The ring defaults to six segments and zero remaining, owns no timer, and requires
  whole numbers: segments greater than zero and remaining between zero and segments.
  Pieces empty clockwise by default; set `direction="counterclockwise"` to reverse
  the order while keeping the same remaining count.

- `cx-table` content-sized columns now fit the widest complete header or cell,
  including its own spacing and controls. Manual resizing still takes priority,
  so users can narrow a column and keep that width through view updates.
  Double-click its divider or press Enter on it to fit again. No API changes.

- `cx-table-view` keeps column resize and reorder gestures active while the
  table updates. Column visibility, pinning and configuration still refresh
  when their inputs change. `cx-table` resize handles use their full hit area
  inside each header cell, including sticky headers and the final column.
  No API changes or consumer workarounds are needed.

- `cx-phone-field` now displays the supplied country code on first render and
  keeps selection aligned when the code or its available options change,
  including custom codes. No API changes; remove delayed country-code
  assignments or consumer selection workarounds.

- `cx-date-picker` and `cx-time-field` now fill their container width by default,
  like text fields and dropdowns. Use the containing layout to choose a narrow
  or wide field; remove fixed-width or internal stretch workarounds. Time
  segments stay together at the start and the clear action stays at the end.
  No new input or markup is required.

- `cx-avatar` now keeps its visible surface at the selected square size,
  including inside a badge. Initials, photos, and the fallback icon no longer
  shrink or change its shape. No API or consumer markup changes.

- `cx-account-control` with `collapsed=true` now owns a compact square trigger
  in both top bars and navigation rails. Hidden names and chevrons no longer
  reserve space. Remove consumer width workarounds; the tooltip and account
  menu remain available. No API changes.

- `cx-filter-bar` and `cx-table-view` now accept `[filter-bar-controls]` for
  quick filters, search, or other view controls beside the filter/query control,
  before active filter tags and the right-hand tools. Empty controls take no
  space, and `showFilterBar=false` hides them with the bar. The consumer owns
  their state and applies them to the rows. `cx-table-view` no longer accepts
  the leading `[actions]` / `[cxTableViewActions]` heading slot; move view
  controls to `[filter-bar-controls]` and collection actions to the existing
  trailing `[filter-bar-actions]` slot. The `actions` menu input is unchanged.

- In `cx-markdown-editor`, Backspace in an empty list item now leaves one list
  level, including numbered and checkbox lists. Backspace immediately after a
  Markdown conversion still restores its literal syntax. No API changes.

## 0.16.35

- Editorial content now fills its container. `.cx-editorial` no longer caps prose
  at the medium reading measure. When a composition needs a narrower reading
  column, constrain the containing layout explicitly. Document previews and
  editorial Markdown inherit this change without API or markup changes.

## 0.16.34

- Estuary's hue palette now uses pastel fills with slightly deeper pastel hover
  shades. Use the existing `ink` role for authored text on those fills; hues no
  longer provide readable text on the pale main surface. Primary actions use pastel green,
  accent uses pastel tangerine, and `on-ink` matches navy `ink`.
  The main surface and navy alternate surface are unchanged.
  Inspect component foreground choices when applying this palette.
- Filled accent buttons now use `on-ink` for their labels and icons, matching
  the other filled colour buttons in every theme. No API or markup changes.

## 0.16.33

- Adds `estuary` to the existing shared theme registry. Theme
  selectors using `CX_THEMES` discover it; consumers maintaining their own
  finite theme lists should include the new appearance before Legacy.
  Estuary is light-only, with a pale main surface and navy alternate surface.
  Use deliberate light foregrounds on navy compositions; existing components
  do not invert their text or controls automatically. No component APIs, layout
  or theme-scoping behaviour changes.

## 0.16.32

- Aqua's accent now uses the existing soft lime palette, including its hover and
  tinted states. Consumers using the accent role inherit the change without
  markup or API changes.

## 0.16.31

- `cx-skeleton-loader` adds `reserveText` for late-arriving text. Supply a localized
  representative string and keep the loader mounted across loading, success and
  failure. It reserves the same responsive text footprint in every state using
  inherited typography; larger results remain readable and can grow.
- In hero body or metadata slots, use this text reservation instead of inserting
  async rows after first paint. Parallax cannot prevent content-driven resizing.
  Existing block skeletons retain their presentation.

## 0.16.30

- Hero parallax now starts from the exact resting crop and uses a CSS scroll
  timeline, with no JavaScript handover. Movement begins as the hero scrolls past
  the top of its scroll container and reaches 6% at exit. Browsers without
  scroll-timeline support show the same cropped image without movement. No
  consumer markup changes are required.

## 0.16.29

- Hero parallax now reserves its cover crop from the first render, avoiding a
  delayed zoom when a page appears. Reduced motion disables scrolling movement
  while preserving that crop. No consumer changes are required.

## 0.16.28

- Editorial body text now uses a 1.5 line height through its dedicated
  `--line-height-editorial-body` token. Other typography roles are unchanged.
  No consumer changes are required.

## 0.16.27

- All `cx-hero` variants now align their content with a `cx-container` in the
  same available region. Cover backgrounds remain full width; centred copy and
  existing text measures are unchanged. Remove consumer wrappers that constrain
  a hero only to reproduce the page width or gutters. Keep deliberate containing
  regions only where the whole hero belongs in a smaller layout.
- `--gutter-centered` now matches the page container without an extra gutter.
  Remove offsets that compensated for that discrepancy in full-bleed sections.

## 0.16.26

- Editorial headings `h1`–`h6` no longer add top margins. Their bottom spacing
  is unchanged. This also applies to document-mode Markdown previews and editors.
  Remove consumer spacing overrides that only compensate for those top margins.
- Aqua's main and alternate surfaces are darker. No consumer changes are required.

## 0.16.25

- Aqua uses a slightly darker main surface, a closer alternate surface, and
  tangerine accents. No consumer changes are required.

## 0.16.24

- Parallax now uses image-relative travel from -6% to +6%, a 1.14 crop scale,
  and cubic-bezier(0.25, 0.2, 0.75, 0.8) pacing. Keep decorative layers sized to
  their clipping parent; remove fixed overscan. The directive owns the media
  transform animation. Existing boolean activation props are unchanged.

## 0.16.23

- `cx-hero` adds opt-in `[parallax]="true"` for cover media. It moves the image
  by 6% of its height in either direction with a 1.14 crop scale and steady
  cubic-bezier pacing, leaves foreground content still, and
  disables movement for reduced-motion preferences. Other variants reject it.
- Hero body text now stays within a measure slightly wider than the heading,
  instead of spanning the full copy region. No consumer override is needed.
- `CxParallaxDirective` exposes `[cxParallax]="true"` for decorative background
  layers outside heroes. Place the layer inside a stationary clipping parent,
  sized to fill that parent; keep foreground text as a sibling. The directive
  owns the media transform animation and cleans up when disabled,
  hidden, or destroyed. Do not apply it to foreground content.

## 0.16.22

- `cx-card` adds `variant="frosted"` for a theme-aware translucent surface with
  backdrop blur. Browsers without blur support and reduced-transparency settings
  use an opaque theme surface. Existing variants retain their appearance.
- `cx-card` adds `borderRadius`: use `'default'` (the unchanged theme radius),
  `'none'` (square), or a finite non-negative number in pixels, such as
  `[borderRadius]="24"`. The setting also controls content clipping and activation
  corners. No migration is required for existing consumers.

- `cx-wizard-dialog` now uses shared `cx-steps` and defaults `wizard.stepsDensity`
  to `auto`: full labels when they fit on one line, compact otherwise. Set
  `stepsDensity: 'default'` to always show labels or `'compact'` to always keep
  only the current label visible. No new setting is needed for automatic sizing.
- `cx-steps` adds `density="auto"`; its existing default remains `default`.
  Compact connectors can shorten as space tightens. Rows that still do not fit
  scroll horizontally and reveal the current step. Hidden labels retain tooltips
  and accessible names. `CxStep.status` also accepts `success` for explicit
  completion independently of the current index; `pending` still prevents
  automatic completion.

- `cx-big-checkbox` and `cx-big-radio` now fill their allocated height in
  stretching layouts, including the default `cx-grid` alignment. Content stays
  top-aligned; standalone cards and non-stretch alignment keep their natural
  height. No consumer changes are required.

## 0.16.21

- The editorial typeface now uses Literata with real weights 200–900 instead of
  DM Serif Display. Re-copy the package's `fonts/*.woff2` assets and remove
  `DMSerifDisplay.woff2`. Existing `--typeface-editorial` and
  `--font-family-heading` selections inherit the new face without markup changes.

- Editorial `h2` uses `--font-size-title-2`; `h3` through `h6` use
  `--font-size-title-3`. List-item spacing uses `--space-xs`. Consumers inherit
  this shared scale and should remove any local compensation for the previous
  relative heading sizes.

- `cx-filter-bar` and `cx-table-view` add the optional `[filter-bar-actions]` slot
  after Table properties and before the kebab. Project buttons or other controls
  directly; the bar owns spacing and wrapping, with no gap when empty. The existing
  `actions` menu input and table view's `[actions]` heading slot are unchanged.
  `showFilterBar=false` hides the new table-view slot together with the bar.

- `cx-detail-panel` adds `footerMode="default" | "custom"` (default: `default`).
  Default keeps the close arrow at the end. Custom replaces it with the supplied
  end controls. The existing `[detail-panel-footer]` slot remains the start group;
  use the new `[detail-panel-footer-end]` slot only in custom mode. Project controls directly
  so the panel owns grouping and wrapping. `footer=false` hides both slots.
- Custom footers must include a visible close control. Bind it to the panel's
  public `dismiss()` method, which preserves `dismissRequest`, Escape layering,
  closing animation, `dismissed`, and focus return. Do not remove the panel
  directly from a custom Close button. `dismiss()` returns whether closing began.

## 0.16.20

- Portable AI copy guidance: review interface wording against `copy.sentence-case` in
  `ai/design/05-copy-and-microcopy.md`. Menu, feature, and status terms no longer inherit
  their standalone label's initial capital inside sentences. The designer, copywriter,
  developer, and custodian skills now explicitly apply the rule before handoff.

## 0.16.19

- Modal overlays lock the document scroller without moving sticky navigation offscreen.
  `cx-masthead` keeps its mobile close button visible when opened after scrolling.
  No consumer markup changes are required.

## 0.16.18

- Toolchain: use Node 26.5.0 exactly on every Mac. Set `.nvmrc` and all `engines.node` declarations
  to `26.5.0`, require that version through root `devEngines.runtime` with `name: "node"` and
  `onFail: "error"`, and enable `engineStrict: true` in `pnpm-workspace.yaml`. The platform checker
  rejects drift, and pnpm stops before scripts on another runtime. Install the pinned Node before
  refreshing dependencies. This source update does not change or restart an installed service.

## 0.16.17

- `cx-masthead` overlay now starts above the following content from the first paint,
  including prerendered pages before JavaScript loads. It no longer shifts the page
  after measuring the header. Sticky positioning, scroll frost, and the mobile menu
  retain their behavior. No consumer markup changes are required.

## 0.16.16

- `cx-masthead` keeps its closed navigation drawer within the overlay bounds so
  frosted mobile headers cannot create horizontal page scrolling. No consumer
  changes are required.

## 0.16.15

- `cx-masthead` keeps its original mobile toggle above the navigation drawer and
  backdrop, animating it into the sole close button. The visible Menu heading is
  removed. Keyboard focus includes this toggle and the links; no markup changes
  are required.

## 0.16.14

- `cx-hero` removes its automatic cover scrim. The new `overlayOpacity` input is a
  percentage from 0 to 100, default 0: images are untreated unless explicitly chosen.
  It blends toward the active theme's surface, darkening in dark themes and lightening
  in light themes, without fading the content. Nonzero values require `variant="cover"`.
  Set an explicit percentage if an overlay is wanted; no consumer override is needed.
- `fadeBottom` remains independent: its smooth blend starts halfway down the image
  and reaches the background colour at the bottom.

## 0.16.13

- Ordinary link styles now have low specificity so button links retain their component colours
  and unadorned labels inside editorial and markdown content, including hover and active states.
  Prose links still inherit their surrounding colour and remain underlined. No API changes.

## 0.16.12

- `cx-image` adds optional descriptor fields `loading` (`eager` or `lazy`, default `eager`),
  `fetchPriority` (`auto`, `high`, or `low`, default `auto`), `srcset`, `sizes`, and positive
  integer `intrinsicWidth`/`intrinsicHeight`. These map to native image attributes; the existing
  token-sized width/height and boolean component `loading` spinner state keep their meanings.
  Set native lazy loading for below-the-fold content, retain eager loading for lead imagery,
  and supply source pixel dimensions to reserve aspect ratio. Existing consumers need no changes.

## 0.16.11

- `cx-masthead` menu items retain ink colour without underlines or hover backgrounds in all
  link states. The current destination stays bold, and keyboard focus remains visible. Brand
  links also retain their component-owned decoration. No consumer markup changes are required.

## 0.16.10

- `cx-store-button` adds boolean `disabled` and `comingSoon` inputs. Both remove navigation and
  keyboard activation; `comingSoon` also shows a localised note inside the component. `href` may
  now be omitted in either unavailable state. Supplied URLs remain validated, and available links
  still require a matching store URL. Use `comingSoon` for upcoming apps instead of proxy links.
- Ordinary text links now inherit their surrounding text colour in every theme and retain an
  underline across normal, visited, hovered, and active states. This includes editorial and
  compact/document markdown surfaces. Remove consumer colour resets intended to hide link colour;
  component controls keep their own semantic styles.
- The owner-approved 2.2em editorial level-two headings are retained, including document-mode
  markdown. No consumer markup changes are required.

## 0.16.9

- `cx-masthead` navigation now keeps the ink colour in normal, visited,
  hovered, and active states. Hover uses a quiet background; the current
  destination remains bold. No consumer changes are required.
- Transparent and frosted mastheads now ease the tint, border, and blur
  together in both directions. Reduced-motion preferences disable the
  transition. No consumer changes are required.
- The existing optional `actions` slot supports a primary CTA. Project
  `<cx-button actions mood="primary" text="Contact" href="/contact" />`
  with your own label and destination, or handle `pressed` for a command.
  It stays visible beside the mobile menu toggle. No new prop is needed.

## 0.16.8

- `cx-masthead` adds `variant="transparent"`, `overlay`, and `frostOnScroll`.
  Scroll frost includes sticky positioning and overrides `variant` until disabled;
  it follows the nearest scroll container, clearing the frost and visible border
  at the top. `overlay` overlaps the next sibling by the measured header height.
  Place `cx-hero` with `underMasthead` immediately after it, at the same width and
  without a gap, to reserve responsive navigation clearance inside the hero.
  Brand links now retain ink in their hover, active, and visited states.

- `cx-masthead` now caps its height at 80px on desktop and 64px on narrow
  screens. Keep projected branding and actions within the 48px content row.
  The frosted variant uses a 12% ink tint with stronger backdrop blur and
  foreground colours; check it over your page imagery in each supported theme.

## 0.16.7

- `cx-hero` adds `headingClass`, a space-separated string of utility classes
  applied directly to its h1. Use `headingClass="cx-font-regular"` for a regular
  heading. Omit it or pass an empty string to retain the existing default.
  Supporting copy and hero structure are unaffected.

## 0.16.6

- All utility declarations now use `!important` within the `cx-utilities` layer.
  Explicit utilities override ordinary component, editorial, and inline styles
  on the same element. Review existing utility classes that were previously
  overridden, including responsive visibility. Remove classes whose effects
  are not intended. Padding direction and explicit font-weight precedence remain
  unchanged within the utility layer. Utilities do not target internal children.

## 0.16.5

- `cx-hero` cover now pairs its image scrim and opaque text with the active theme's
  surface and ink. Light themes use a light scrim; dark themes use a dark scrim.
  This also keeps the optional surface fade and missing-image state coherent.
  Cover media also stays within the hero height when its intrinsic image is taller.
  No consumer changes are needed.

## 0.16.4

- `cx-hero` now lets its body use the full shared large reading measure instead of constraining that
  measure inside a narrower copy rail. No consumer changes are needed.

## 0.16.3

- `cx-hero` body content now uses the shared large reading measure, giving longer supporting copy
  more room before it wraps. No consumer changes are needed.

## 0.16.2

- `cx-hero` now gives its heading and body more breathing room and adds an opt-in `fadeBottom`
  cover treatment. The fade begins halfway down the background, blends smoothly into the default
  surface, and remains off by default.

## 0.16.1

- `cx-hero` now waits until projected content has rendered before validating required cover or
  split media. Server-rendered and prerendered consumers no longer receive a false missing-media
  error for valid heroes. No consumer changes are needed.

## 0.16.0

- Editorial and public-page headings now use bold weight consistently across every semantic
  heading level, from `h1` through `h6`.
- Added `cx-hero`, the shared page-introduction pattern for public, editorial, and marketing
  surfaces. Supply the required `heading`, choose `variant="cover"` (default), `split`, or
  `stacked`, and project optional context, body, actions, meta, and media. Split and cover require
  media; split requires start alignment. Cover treats media as decorative, adds its own readable
  scrim, and supports top, centre, or bottom crop positioning.
- Added `cx-store-button`, a standalone link using official App Store (default) or Google Play
  artwork. Supply a matching HTTPS app-listing `href`; choose `store="google-play"` for Android.
  Optional `size` is `default` or `large`, `language` is `en` or `sv`, and `appName` adds
  context for screen readers. Omitted language follows the page, with English for unsupported
  languages. It opens in the same tab and has no loading, disabled, or custom-label states.

## 0.15.0

- Editorial typography is now one explicit system for articles, marketing landing pages, and public
  information pages. Replace `.cx-article` and its `--lg` / `--start` modifiers with
  `.cx-editorial`; the single class now provides a fluid display heading, 18px reading body, 22px
  opening lead, and complete `h1`–`h6` hierarchy. Use semantic `small` for supporting text and
  `dfn` for explained terms. The content follows its container's placement; add the ordinary
  `cx-center-inline` layout utility only when a standalone reading column should be centred.
  Import `styles/editorial` instead of `styles/article`.
- `cx-markdown` renames `variant="article"` to `variant="editorial"` and removes `align`.
  Use normal container layout for placement. Default markdown remains application typography;
  document-mode Markdown authoring and preview now match the published editorial scale.
- Portable copy guidance now treats `rhythm` and `silent` as common filler in operational copy.
  Remove them when they do not add concrete meaning; authored editorial content is unaffected.

## 0.14.1

- `cx-development-favicon` wraps long generated icon links to match the shared HTML formatting
  contract. Regenerate development assets with `--apply`; icon appearance and configuration are
  unchanged from 0.14.0.

## 0.14.0

- `cx-development-favicon` now preserves the production logo and overlays a small amber dot at
  the top right. Replace `mark`, `favicon`, and `maskIcon` with an `icons` array containing each
  production `source` and development `file`/`href`; retain the `index` pair. Use the production
  artwork directly, including its original colors and transparency. Add `media` to variants that
  have a production media condition, such as Wargr's dark favicon. Remove obsolete development
  mask assets and any extraction-only source marks, then regenerate with `--apply`.
  Development pages no longer declare monochrome Safari mask icons. Production icons, touch
  icons, and manifests remain unchanged. See the development favicon contract in `README.md`.

## 0.13.1

- The web-platform toolchain now requires Playwright `1.62.0`. Update every JavaScript
  Playwright dependency and Cortex's Python binding together, refresh lockfiles, and install
  the matching Chromium binary in the default shared cache. This adopts the upstream Node 26
  loader fix for `DEP0205`. As of 2026-09-13, `1.62.0` is the newest release published for both
  bindings; JavaScript-only `1.63.0` cannot yet be the shared pin.
  Keep Playwright configuration and test imports consistently ESM: declare `"type": "module"`
  in their owning package when using `.ts` configuration files that import the framework's
  ESM-only helpers. Cortex now declares this explicitly at its root. The synchronous loader
  otherwise treats that unmarked TypeScript entrypoint as CommonJS.
  The shared E2E runner consumes the leading package-script `--`, keeping commands such as
  `pnpm test:e2e:polish -- tests/e2e/example.spec.ts` limited to the requested files. Playwright
  1.62 no longer treats arguments after its own `--` as test filters. Additional separators
  are rejected to avoid silently broadening a focused test run.

## 0.13.0

- `cx-masthead` now opens its mobile navigation in a right-side modal drawer over a
  dimmed page. It traps focus, locks page scrolling, and closes on Escape, backdrop,
  close button, destination selection, or a return to desktop width. The drawer is
  opaque for both header variants. Existing inputs, slots, and item outputs stay the same.

- `cx-sidebar-layout` adds `mobilePlacement="before" | "after"` (default `before`).
  Use `after` for a summary that follows primary content on narrow layouts. Document reading
  order follows this choice. Desktop placement, the 280px column and existing sticky behavior
  are unchanged; existing consumers need no changes.

- `aqua` is now a dark ocean theme with blue actions, turquoise accents, peach links, and
  dark labels on bright filled controls. Its complete palette and alternate shades are tuned
  for dark surfaces. Consumers using Aqua adopt this appearance automatically; use semantic
  tokens and review any image or logo that assumed a light background. No API changes are needed.

## 0.12.1

- `cx-lightbox`: images now use their natural size within responsive viewport margins, replacing the fixed 1120px width cap. Larger images scale down to fit; smaller images are never enlarged. Supply the full-resolution image source through `images`; no new inputs or consumer styling are required.

## 0.12.0

- `cx-masthead`: the mobile toggle now animates between a hamburger and an X and respects reduced motion. Escape from the toggle or open navigation closes the panel and returns focus to the toggle. Closed links are immediately inert. Leave `menuAriaLabel` empty for the default “Open menu” / “Close menu” labels, or supply a custom label used in both states. No additional markup or styling is needed.

- `cx-list-item`: rename `prependIcon` to `icon`. The centered header now contains the icon, heading, meta, actions, and a far-right expansion chevron. Descriptions span beneath the whole header and indent only when an icon is present. Disabled items also make slotted actions inert. No alignment overrides are needed.

## 0.11.0

- `formatCxDateTime` provides the shared activity, calendar, and absolute date-display contract.
  Angular views use `CxDateTimeService` for labels that refresh as time passes. Replace product-local
  relative-date formatters with these package-root exports; keep date controls and
  precision-dependent records absolute. See [date and time](DATE-TIME.md).

- `cx-text-area` accepts optional `[slot=header]` content inside the field above its writing area.
  Supply buttons, information, or editing controls through this slot; their actions stay consumer-owned.
  An omitted or empty slot has no header element, spacing, or divider, including when conditional
  content disappears. The field's `disabled` state also makes header controls inert.
  No visibility prop is needed. Formatting commands remain separate from the slot itself.

- `cx-state-message`: states no longer inject default headings, descriptions or actions. Supply content and recovery actions explicitly. State styling and indicators remain; empty content stays absent across every state.

- `cx-wizard-dialog`: `primaryDisabled` disables the primary action and its shortcut without blocking Back or Cancel. Recovery actions can remain inside a state message.

- `cx-table` adds `kind: 'custom'` cells with a plain `value` and a column-keyed `ng-template[cxTableCell]`. Import `CxTableCellDirective`; the context exposes row, column and cell. These templates also project through `cx-table-view`. Disabled rows make custom content inert.
- `cx-filter-bar` and `cx-table-view` replace filter-bar export/reset intents with consumer-owned `actions: CxMenuItem[]` and `actionSelect`. The default list is empty. Supply every desired entry, including Export, Reset view and any mode-switch action, and handle it in the page. There are no reserved ids. Call public `requestModeSwitch()` for the safe filter/query transition. The table's filtered-empty `resetTable` event remains a separate recovery intent.

- `cx-wizard-dialog` accepts optional `wizard.processing` with a unique `id` per attempt,
  `state: 'pending' | 'success' | 'danger'`, `heading`, and optional `description`.
  It shows a temporary screen outside `steps`, with a minimum two-second display on each occurrence.
  The app starts work immediately, updates only the matching attempt, and handles
  `processingComplete(id)` by clearing `processing` and advancing `index` (or showing final feedback).
  The completion event fires once after success and the minimum duration. Keep the same id while
  resolving an attempt; use a new id for every retry. Removing processing, closing, or destroying
  the wizard cancels its timer. Do not change the current step while processing is active.
  Failure shows immediately and never advances. Default recovery emits `retry` or `back` through
  `action`; retry starts a new attempt, and back clears processing without decrementing the index.
  Optional `[cxWizardDialogProcessing]` / `[slot=processing]` content replaces the built-in
  state message. Custom content owns its recovery actions and should keep `pending` visible even
  after work succeeds until `processingComplete`. Processing and final feedback are mutually exclusive.

- `cx-utility-bar` owns black link text for native links in its content and action slots in every
  theme and interaction state. Remove consumer colour overrides; keep ordinary link affordances.

- `cx-toast`: timed notifications keep their full width and centered position while only the
  countdown bar shrinks. Entry and exit use the normal slide motion. No consumer changes are needed.

- `cx-kpi` now uses the same corner radius as `cx-card`. No consumer changes are needed.

- `cx-shortcut-key` icons and text use the shared supporting-text opacity. No consumer changes
  are needed.

## 0.10.6

- `cx-server-artifact` accepts the published `cx-style-token-check` command introduced in 0.10.5.
  Self-contained server builds retain that command and the gate's compiled global-token stylesheet
  while continuing to reject unpublished framework source and build tools. Refresh the package
  before building a server artifact; no application API or visual changes are required.

## 0.10.5

- `cx-wizard-dialog` now hides its top-right close button by default. Set
  `wizard.dismissible: true` to show it. Cancel and Escape behavior are unchanged.

- `CxTableRow` adds optional `selectionDisabled` and `disabled` flags, both off by default.
  `selectionDisabled` keeps the checkbox visible but unavailable; activation and row menus still work.
  `disabled` dims the whole row and disables selection, activation, menus and keyboard focus.
  Select all changes only eligible visible rows and is disabled when none are eligible.
  Disabled and off-page selections remain untouched, including when already selected by the owner;
  changing either flag does not emit a selection change. Supply explanatory status as cell content.
  Disabling a row closes its open menus. Existing consumers need no changes.

- The shared AI styling contract now requires direct global token use. Developer reads it before
  styling and verifies it before handoff; Designer, Custodian, and Cleaner use the same rules.
  Read `tokens.direct-global`, `tokens.semantic`, and `tokens.new-global` in `ai/design/03-ux-rules.md`.
  Component, wrapper, literal, derived, and runtime intermediates have no automatic exception.
- `cx-platform-check` now includes the new `cx-style-token-check` command. Declare all owned UI
  roots and any product-owned global token definition files in `style-token-policy.json`; use
  `--base <change-start-commit>` for committed changes and `--all` for an existing-source audit.
  See `platform/README.md` for coverage and review responsibilities. The complete shared owner migration removes the old styling hooks; use the migration below.

### Direct global tokens: consumer migration

- All component, page, wrapper, and runtime styling custom properties have been removed. Do not
  recreate them in a consumer, add fallback aliases, or rename them into root tokens.
- Replace page-gap/page-measure and article-base/article-measure declarations with the final
  `gap`, `max-width`, `font-size`, or `max-inline-size` on the consumer-owned native content element,
  using an existing global token for its documented role. `.cx-article` uses the large-body token;
  its large editorial variant retains the fluid display heading. Use embed ratio classes or set
  `aspect-ratio` directly. Respect the default full-width product-page role.
- Remove icon-button color/background, shortcut color, tag padding, popover radius, and other
  component styling hooks. Use the owning component's supported semantic API and baseline.
  Transparent icon buttons and shortcut keys inherit ordinary text color; they expose no private
  style channel. Icon buttons offer `variant="emphasis"` with the default mood for opaque neutral
  controls over media; lightbox navigation uses it to preserve contrast. A native button fills
  its host, so containers can set normal host width.
- Detail-panel and explorer `width`, `minWidth`, resize behavior, and width outputs remain public.
  They now set actual width. Detail panels still fill mobile frames. Progress, tab and button-group
  indicators, toast timers, images, and badge masks set their final properties directly.
- `cx-query-element` accepts `size: 'small' | 'default' | 'large'` (default: `default`). Query fields
  forward their existing size automatically. Consumers composing query fields need no change.
- Disabled controls use `--opacity-disabled` once, including groups. Supporting text/icons use
  `--opacity-high`; `--opacity-mid` remains a structural color. Metric values retain their sizing
  directly because controller tokens do not describe typography. No new global tokens were added.
- The icon source index and Node access gate now receive CSS compiled from the canonical global
  token source. The gate's built `dist/server/global-tokens.css` must ship with its Node runtime;
  it requires no Angular imports or runtime Sass. Chart colors resolve the active global theme,
  without a second fallback palette.
- Run `cx-style-token-check --all` over every owned source root, then review token purpose and
  close literal matches manually. Verify affected controls, page widths, disabled states, themes,
  and responsive panels in the rendered product. A green change-only check does not clear old debt.

## 0.10.4

- `cx-labeled-row` keeps its label column when `label` is empty or whitespace-only.
  Content remains aligned in both standalone rows and row groups, including their narrow
  layouts. Use an empty label for continuation content; it no longer makes a row full width.
  Give projected controls their own accessible name when the visible label is omitted.

- `cx-language-selector` is a compact public-site language picker with flags and optional
  recommendations. Without a value, it matches the browser language and then falls back to the
  first supplied locale. Search appears automatically only when more than eight locales are
  available. It owns this experience independently from `cx-dropdown`.
- `cx-card` reserves the natural width of header metadata and the menu before allocating
  space to the heading. Short tags remain readable with their normal gaps; oversized
  metadata moves the action group to a separate row and stays within the card. Keep using
  the existing `meta` slot and `menuItems`; no consumer API or tag styling changes are needed.
- `cx-dropdown` now treats `searchable` and `creatable` as independent choices. A creatable
  dropdown no longer gains a search field unless `searchable` is also true. When both are on,
  the search text is still emitted with `create`; without search, `create` emits an empty string
  so the consumer can open an unfilled creation flow. Option descriptions now align at the far
  edge for easier scanning.

## 0.10.3

- Static servers record successful shutdown after the listener closes, once even when several
  callers request shutdown. Listener failures emit one sanitized fatal event and set exit status
  one without an additional raw uncaught stack. Synchronous configuration/startup errors still
  belong to the executable entrypoint's structured error boundary.

## 0.10.2

- The structured-log validator accepts sanitized `.py` source locations from Python producers.
  Error evidence remains limited to source basenames and numeric positions, with the same
  bounded cause chain and reproducible fingerprint. Unknown columns use zero. Python adapters
  must omit messages, paths, locals and arbitrary exception fields, and use the declared schema.

## 0.10.1

- The shared JSON error middleware is the terminal error boundary. When headers have already
  been sent, it records the sanitized cause and destroys the response without forwarding the
  private error to Express's default logger. HTTP response adapters and test doubles must
  implement `destroy()`; real Express responses already do.

## 0.10.0

- `cx-markdown-editor` now edits checkbox lists, dividers, and strikethrough, and
  formats pasted Markdown. Checkbox state is saved as `[ ]` / `[x]`; new items
  start unchecked. Paste as plain text keeps syntax literal, as do code blocks.
  Existing `value` / `valueChange` integrations require no changes.

- Import the structured logger and operation context from `server/logging`. Events accept only
  declared operational fields; arbitrary metadata and private error messages are not serialized.
  Inspect `logger.status()` for invalid/dropped events and transport failures. An accepted write
  is not proof of durable storage. Host capture and retention remain outside this package.
- `jsonErrorMiddleware` now requires `{ logger }`. Remove `onInternalError` callbacks and pass
  the product's `createRuntimeLogger` instance. Hidden failures, exposed 5xx errors, and failures
  after headers are recorded once per request. Keep product error codes within 128 characters.
- The static-site application creates its logger from the manifest, environment, execution
  scope and release identity, and exposes it in the result. Remove `onInternalError`; inject
  `logSink` only when the host or an isolated test owns transport. Lifecycle output is structured.
- Request context follows asynchronous handlers automatically. Replace `trustIncoming` with an
  explicit `trustedProxyAddress` only after the local gateway overwrites `X-Request-ID` on every
  proxy path. Direct dev/test servers leave this unset. Carry only opaque references into jobs
  with `runWithLogContext`; context replacement prevents unrelated work inheriting an old request.

## 0.9.31

- Durable jobs require an explicit `executionScope` when creating a store. Every enqueue,
  child job, claim, transition, recovery, and retention operation belongs to that store's scope.
  Queue idempotency, barriers, and concurrency are per scope. Keep product spending, provider
  limits, and deduplication of real external operations global.
- Append durable-job migration 5 after your product's issued migrations. Keep the first four
  issued migrations byte-stable; do not map the expanding array over old product version numbers.
  Preserve `rebuildReferencedTables: true` when mapping and fingerprinting migrations. The runner
  rebuilds referenced tables in a transaction and checks foreign keys before committing. Recreate
  any product-owned `cx_jobs` triggers in the same atomic product migration batch.
- Migration 5 preserves old jobs in the reserved `legacy` scope, which no worker may open.
  `assignLegacyDurableJobScopes` explicitly assigns terminal history or never-attempted queued
  work, with a synchronous transactional callback to align product request ownership. Attempted
  active work requires a product-specific outcome decision before reassignment; do not replay an
  ambiguous provider operation. Stop every old writer before migrating, prepare compatible web
  and worker artifacts for both environments, and never restart an old unscoped worker afterward.
- `resolveExecutionPolicy` requires trusted startup values for `CX_EXECUTION_SCOPE`, `CX_DATA_MODE`
  (`shared` or `isolated`), and `CX_SCHEDULE_OWNER` (`true` or `false`). Normal dev uses real data
  with scope `development` and schedules disabled; the production owner uses `production`.
  Tests and polish use isolated data; release validation uses isolated scope `validation`.
  Foundry keeps its independent owner-local scope `local`. Static products need no data policy.
  Shared-store startup must verify the existing schema; apply migrations only in a controlled
  storage upgrade. Only the declared owner starts schedules and global retention.

## 0.9.30

- Local verification replaces required GitHub Actions. Remove `.github/workflows/` after adopting
  this package; `cx-platform-check` validates product, toolchain, workspace, and local command
  contracts without requiring hosted workflows. Continue running `pnpm check` and `pnpm e2e`
  locally. This supersedes the workflow requirements in earlier upgrade entries.

- `cx-popover` now overlays its scrollbar without reserving content width. The thumb
  appears on hover, keyboard focus, or scrolling and supports dragging and keyboard
  navigation. Native wheel, touch, and focus scrolling remain available. No consumer
  changes are required.

- `cx-explorer` keeps Rename and inline renaming for folders only. Nested items
  are renamed in their open content heading; their menu retains Icon & color and
  Delete. `itemChange` now reports appearance changes only.

- `cx-explorer` no longer reserves an empty scrollbar gutter. Rows and the folder
  creation button keep equal side spacing when the content fits; native scrolling
  remains available when needed. No consumer changes are required.

- `cx-explorer` keeps its header alignment space and moves folder creation to a full-width
  plus below the folders. It appears while Explorer is hovered or the button has keyboard focus and stays visible on
  devices without hover. `folderCreate` and automatic renaming are unchanged.

- New `cx-launcher` provides a modal search-and-open collection with required item
  types (such as Page, Foundation, and Component), optional icons and keywords, ranked matching, keyboard selection,
  bounded scrolling, and focus restoration. Supply `items`, bind `open` /
  `openChange`, and handle `select`. Products own shortcuts, access, and navigation.
- `cx-text-field` accepts an optional `combobox` connection (`controls`, `expanded`,
  `activeDescendant`) for searchable composite controls. Ordinary fields are unchanged.
- `cx-option` accepts `controlId` and `tabIndex` for composite focus management,
  `size` for row scale, and `descriptionAlign="end"` for descriptions at the far
  edge. Ordinary option defaults are unchanged.

- `cx-explorer` now offers the complete icon library in a grouped popover: two full-width
  rows of rounded square color swatches, then a separate surface for icon search and results. The palette determines the popover width from
  the shared control-size and spacing tokens; filtering keeps that width stable. The top-right Reset action clears the icon and color
  together through `itemChange`, restoring the default appearance. Consumers need no changes;
  use `itemIcons` to restrict the available icons when that is a product requirement.

## 0.9.29

- The hermetic E2E runner permits an availability probe to close before a development
  server binds the same owned loopback port. Other ports and simultaneous listeners
  remain blocked. No consumer configuration changes are needed.
- Reloading a hot-update client closes interrupted proxy tunnels without terminating
  the test runner. The proxy still admits only the exact owned origin.

## 0.9.28

- `cx-tooltip` and `cxTooltip` now open after 500 ms on hover by default. Keyboard focus
  remains immediate. Consumers using the default delay need no changes.
- The hermetic E2E runner supports development servers that wrap their own listener,
  including Angular/Vite. The exact owned loopback port and single-listener limit
  remain enforced. No consumer configuration changes are needed.
- Portable date guidance uses `5 Sep 2026` or `5 Sep 2026 11:34` for human dates.

## 0.9.27

- `cx-tag-field` again accepts pointer clicks on option labels for selection and on
  “Create tag” to open its creation dialog. Keyboard interaction is unchanged. Consumers
  need no API changes.

## 0.9.26

- `cx-card` accepts optional footer content through `[slot=footer]` or `[cxCardFooter]`. The
  footer appears only when content is provided and gives quiet supporting context a consistent
  place below the card body.
- `cx-sidebar-layout` is a new two-region page layout. Project secondary content through the
  `[sidebar]` slot and primary content through the default slot; set `placement` to `start` or
  `end`. It keeps the secondary region sticky with one inward divider on wide layouts, then moves
  it into normal flow above the content with a horizontal divider below the mobile breakpoint.
  Use `--cx-sidebar-layout-width` and `--cx-sidebar-layout-offset` only when the page needs to
  override the 280px width or standard sticky inset.
- `cx-option` accepts optional `tooltip` text for brief explanations on available or disabled
  options. Empty or omitted text keeps the existing behavior. An explicit tooltip takes priority
  over the automatic clipped-text preview, and a disabled option with tooltip text remains
  focusable for explanation while activation stays blocked.
- `cx-option` now gives trailing text and trailing elements different space priority. Supporting
  text truncates before the primary label, while tags, switches, shortcuts, icons, and independent
  actions keep their natural width and make the primary label truncate around them. Consumers do
  not need to choose a layout mode.

- `cx-labeled-row` — project non-empty content with `[infoContent]` to add the fixed
  discreet info button beside the label. It opens on click or keyboard activation and accepts
  formatted or composed content. Existing rows need no migration.

- `cx-dropdown` options accept an optional `group` label. Options sharing a label render under one
  quiet, non-selectable header row; a header appears wherever the label changes while reading the
  list top to bottom, so keep grouped options adjacent and place ungrouped options before the
  first group. Search hides a group's header when none of its options match. Existing consumers
  need no change.
- `cx-card` now uses one `opacity-low` plane with no border by default and owns one consistent
  internal padding treatment. Set `variant="border"` to make the complete card transparent without
  changing its spacing. The `background`, `border`, `shadow`, and `padding` inputs are removed:
  delete those bindings and replace a true `border` binding with the border variant. Cards with
  `href` or `interactive` provide their own hover lift and shadow, while passive cards stay flat.
  Expandable cards fade without painting a backing tile, so bordered cards remain transparent
  while collapsed.
- `cx-card` top-position tabs now use the standard divided treatment automatically. Existing
  `tabs` consumers need no additional binding.
- `cx-card` headings now stay on one line and truncate with an ellipsis when needed. Existing
  headings need no adjustment.
- `cx-card` action menus now rest at low opacity and become fully visible when the card is hovered
  or focused. Existing `menuItems` consumers need no adjustment.
- `cx-kpi` now uses the quiet `opacity-low` fill without a border. Existing consumers need no
  change.

## 0.9.25

- `cx-server-artifact` now accepts the already-published `cx-development-favicon` command in an
  installed framework package. Server products that previously stopped while sealing that package
  should refresh the framework dependency and rebuild; no application change is required.

## 0.9.24

- `cx-expansion-panel` now animates only its disclosure shell and chevron. Projected content no
  longer runs a separate fade during expansion, so controls remain visually anchored while the
  panel opens and closes; consumers need no adjustment.
- `cx-filter-bar` and `cx-table-view` query mode now renders `cx-query-field`. Supply
  `queryFields` and controlled `queryConditions`, apply `queryConditionsChange` to the collection,
  and pass the resulting rows back. Existing `queryValue` consumers remain compatible through one
  default `Search contains` condition; remote value sources can use `queryValueSearch` and
  `queryValueRetry`.
- Filter/query mode changes can now preserve one canonical view instead of keeping stale hidden
  states. Supply `filtersToQueryConditions` for the direct filter-to-query representation and
  `queryToFilterTranslation` for the reverse representation. Lossless query translations switch
  immediately. A translation with issues opens a confirmation dialog that shows the real query,
  highlights the unsupported parts, and applies only the compatible filters after confirmation.
- `cx-table`, `cx-table-view`, and `cx-filter-bar` now default to Comfortable density. The Table
  properties control presents Comfortable before Compact. Set `density="compact"` or
  `displayMode="compact"` explicitly where a deliberately dense table should stay compact.
- `cx-filter-bar` now moves focus into the first usable filter control when an accordion opens,
  matching column-header and active-filter-tag entry. Choice filters should present radio options
  or checkboxes directly inside these surfaces; searchable checklists keep search above their
  independently scrolling option list.
- `cx-menu` items can now declare `trailingActions` for an independent kebab beside the row's
  primary action or choice. Use it for compact row management such as Update view and Delete view;
  do not combine it with the same item's `items` submenu.
- `cx-menu` now resolves prepend-icon alignment within each divider-separated visual group. This
  lets an iconless choice list sit above a distinct icon-led action such as Save view without
  reserving empty icon space in the choices.
- `cx-popover` entry motion now fades without translating the surface. Anchored popovers and nested
  menu actions therefore remain fixed from their first painted frame; consumers need no adjustment.
- `cx-state-message` is now exported from the feedback primitives package area instead of patterns.
  Root-package imports stay unchanged; consumers importing its internal source path must move to
  `primitives/feedback/cx-state-message`.
- `cx-table` and `cx-table-view` replace `emptyText` and `noMatchesText` with structured
  `emptyState` and `noMatchesState` inputs. Use `emptyStateAction` plus
  `emptyStateActionSelect` for an unfiltered empty-state action. Filtered-empty tables use Reset view
  for recovery. Loading now keeps the real header and uses the shared table skeleton.
- `cx-table` now emits `resetTable` when its filtered-empty Reset view recovery is selected, without
  clearing an isolated filter slice first. Restore one owner-defined default state across quick and
  toggle filters, column filters, queries, visible and pinned columns, grouping, sorting, density,
  and pagination. `cx-table-view` relays the same event from both the table and filter bar.
- `cx-table` no longer applies active-row highlighting to folder rows. With
  `rowActivation="active"`, activating a folder clears the item highlight and emits
  `activeRowIdChange` with `undefined` before emitting the folder activation event.
- `cx-table` rows now use Arrow Up and Arrow Down for row-to-row keyboard movement, Space for
  item selection when multiple selection is enabled, and Enter for the row's primary activation.
  Folder rows remain focusable when navigable but never become selected or active-highlighted.
- Popover and menu headings now use small, regular-weight `opacity-high` text directly on the
  floating surface, without a separate background tile. Existing `heading` inputs inherit the
  quieter hierarchy.
- `cx-column-filter-editor`, `cx-table`, `cx-filter-bar`, and `cx-table-view` now accept
  `single-select`, `number-span`, and `range` filter definitions. Multi-select definitions can set
  `presentation: 'dropdown'` for long searchable sets; existing checklist behavior remains the
  default. Values remain controlled and JSON-safe.
- `cx-table` rows can now use additive `person`, `progress`, and `tags` cells. These compose the
  existing avatar, progress bar, and tag components inside table-owned cell layout.
- `cx-table` now auto-fits the column marked `key` instead of assuming the first column owns row
  identity, and respects an explicit fixed or `content` size on that key column. Tables without a
  declared key retain the first-column fallback.
- `cx-table` column-action popovers now place the column label in the shared popover header rather
  than repeating it inside the filter editor. Active filters expose Clear in that header.
- `cx-table` selection checkbox cells now mirror their row's default, zebra, hover, and active
  surfaces while pinned, so selection and row state read as one continuous treatment.
- `cx-table` folder rows are now always excluded from selection. In multiple-selection tables they
  keep the shared selection-column alignment without rendering a checkbox; select all, partial
  selection, selected counts, and bulk selection operate on item rows only.
- `cx-table` person cells now use the standard close-content gap between the avatar and name so the
  two values remain visually distinct at compact table density.
- `cx-table` progress cells now place the compact track and a small percentage on one line. Existing
  progress cells inherit the denser scan pattern automatically; no row-data change is required.
- `cx-table` tags cells now preserve whole tags that fit and replace the hidden remainder with a
  passive `+N` tag. Continue passing the complete ordered tag collection; do not truncate it in the
  consumer.
- `cx-filter-bar` now opens `+N` active-filter overflow as a focused list of only the hidden active
  filters. Each row uses only the filter title and expands the shared filter editor inline; the
  main filter button remains the complete filter browser.
- `cx-filter-bar` filter entries can now set `recommended: true`. The filter browser separates the
  curated subset from the complete catalog with Recommended filters first and selected by default,
  followed by All filters. Search continues to refine the selected view.
- `cx-tag` dismiss actions no longer reserve a trailing lane. Dismissible and non-dismissible tags
  now have the same footprint, and the action overlays the label when revealed. Consumers inherit
  the quieter layout automatically; no markup or input change is required.
- `cx-tag-field` now renders each selected value directly through dismissible `cx-tag`. The field no
  longer reserves a private remove lane or recreates tag dismissal; empty-query Backspace removes
  the last value, and standard keyboard navigation reaches each tag's dismiss action.

## 0.9.23

- `cx-top-bar` descriptions now use the small body typography role and its matching line height.
  Consumers using the component inherit the quieter supporting-text hierarchy automatically; no
  markup or input change is required.

## 0.9.22

- Development favicons — added the dependency-free `cx-development-favicon` command. Public
  websites can now generate one fixed amber, notched development favicon plus an identical Safari
  mask and a development-only index derived from the production index. Add
  `cx-development-favicon.json`, generate the files with `--apply`, select the derived index only in
  the local Angular configuration, and run the read-only command from the canonical `check` gate.
- `cx-text-area` fill layout — `layout="fill"` now claims the remaining space in a bounded
  vertical flex layout, ignores line-based sizing and user resizing, and keeps long text scrollable
  inside the field. The parent still owns the bounded height and vertical composition.
- `cx-explorer` persistent selections — added the additive `rootItems` input (default `[]`).
  Use it for stable, browse-only collection destinations that must remain above the folder
  hierarchy, such as an inbox or pending list. Root and nested item ids must be unique across the explorer.
- `cx-explorer` search — added the opt-in `searchable`, `searchValue`, and `searchAriaLabel`
  inputs plus `searchValueChange`. Enable it instead of projecting a locally assembled search
  field; apply the emitted query to the consumer-owned view and echo it back through `searchValue`.
- `cx-explorer` folder creation — a default-size, standard plus icon button now sits at the top right.
  After `folderCreate`, echo exactly one new folder through `folders`; that row immediately enters
  rename mode so the user can name it and press Enter.
- `cx-explorer` folder disclosure and order — folders now start closed. Pass a stable
  `persistenceKey` to remember the one last-opened folder in browser-local storage. Editable folder
  rows can be dragged directly without a visible handle; persist `folderOrderChange` and echo the
  ordered folders back through `folders`.
- `cx-explorer` width — the rail is resizable from its end edge by default. Use `width`, `minWidth`,
  and `resizable` to constrain the behavior, and bind `widthChange` when the chosen size should
  survive recreation. Double-click resets to the supplied width or the 260px default. The resize
  indicator now sits directly on the rail boundary without adding extra inline content spacing.
- `cx-explorer` row labels — clipped root, folder, and nested item labels now truncate quietly;
  Explorer no longer opens overflow tooltips for them.
- Navigation rail rhythm — `cx-side-nav` and `cx-explorer` now use an exact 32px header followed by
  16px of space; Explorer search uses the same 16px space below it. Remove vertical padding from
  projected header content so its contents stay centered within the shared row.
- `cx-side-nav` active state — active rows no longer carry a resting background. Their stronger
  label and primary icon mood now communicate location without adding another filled surface.
  No consumer markup or styling change is required.
- `cx-detail-panel` motion — opening and closing now use translation only. The panel remains fully
  opaque throughout both slides.
- Dark theme surfaces — `--surface-alt` is slightly darker, giving recessed and grouped regions
  clearer separation from `--surface`. Consumers using the semantic token update automatically.
- Portable AI rule precedence — clarified that explicit product-owner decisions override applicable
  defaults only in the context they address, while every unaffected design rule remains in force.
- Ordinary production favicons, styles, and Node runtime behavior are unchanged in this
  version.

## 0.9.21

- Heading typefaces — the additive `slab` option resolves to Zilla Slab with real normal weights
  from 300 through 700. Select it with `--typeface-slab` or the public `CxTypeface` value `slab`.
  The existing `friendly` option now resolves to variable Raleway 100–900 instead of Rubik; products
  already selecting `friendly` change appearance without source changes. Re-copy the package's
  `fonts/*.woff2` assets and remove the retired `Rubik.woff2` file.
- Other Angular components, tokens, icons, styles, portable AI guidance, and Node runtime behavior
  are unchanged in this version.

## 0.9.20

- Mastheads — `[sticky]="true"` now pins the `cx-masthead` host, so it remains at the top of its
  scroll container instead of being constrained by its own one-row host. Remove positioning
  wrappers or CSS overrides added for the old behavior. The additive `variant="frosted"` surface
  uses theme-aware translucency and backdrop blur with an opaque fallback; the default remains
  unchanged, including for the collapsed mobile panel.
- Other Angular components, tokens, icons, styles, portable AI guidance, and Node runtime behavior
  are unchanged in this version.

## 0.9.19

- Operational roots — new shared `resolveOperationalRoot()` server primitive. Dynamic Node
  products must replace local `CX_RUNTIME_ROOT`/working-directory resolvers with this function so
  environment files, databases, browser releases, and logs share one canonical real directory.
- Single-page browser serving — new `createSinglePageApplicationMiddlewareStack()` server
  composition. Products with an API plus an SPA fallback must mount this ordered stack instead of
  hand-composing static files, retained assets, missing-asset handling, and `index.html`. The
  shared fallback forwards synchronous file errors to the product's error middleware.
- Other Angular components, tokens, icons, styles, and visual defaults are unchanged in this
  version.

## 0.9.18

- Current architecture wording — documentation-only: the SQLite ledger and durable-job contracts
  now describe their ongoing ownership directly, without completed-adoption terminology. No
  consumer source change is required.

## 0.9.17

- SQLite migration ledgers — breaking cleanup: removed the unused one-time
  `adoptSqliteMigrationLedger` API and its adoption types. Every current product already owns a
  canonical framework ledger. Keep applying immutable append-only definitions through
  `applySqliteMigrations()` or `applySqliteMigrationsAtomically()`; do not recreate an adoption or
  compatibility path.

## 0.9.16

- Browser serving — breaking and required: `resolveBrowserDirectory()` and
  `createBrowserServing()` now take `defaultBrowserDir` instead of the retired
  `legacyBrowserDir` name, and the corresponding selection mode is `default` instead of `legacy`.
  Rename the option and any explicit mode checks; there is deliberately no compatibility alias.

## 0.9.15

- Cleaner working method — completed migrations and replacements now require forward-only closure:
  remove proven superseded implementations, compatibility surfaces, one-time operators, stale
  instructions, jobs, generated artifacts, and rollback targets, while retaining authoritative
  data, required schema history, current-architecture backups, and current recovery safeguards.
  Cleaner also performs a fresh purpose-and-ownership anti-drift audit after its planned work.
  Refresh the package so repository agents receive the current portable skill.

## 0.9.14

- `cx-explorer` browse mode — added the `editable` input (default `true`). Set it to `false`
  when the explorer is a read-only category browser; built-in create, rename, style, and delete
  controls disappear while selection, collapse, and consumer-supplied menus remain available.

## 0.9.13

- `cx-dropdown` typeahead — corrected: while a multi-character query is being extended, the
  currently focused matching option remains active instead of cycling to a longer sibling that
  shares the same prefix. Rebuild browser consumers; no markup or input change is required.
- Web-platform checks — required toolchain declaration: the root must declare exact `pnpm`
  `11.23.0` in `devDependencies`, matching the integrity-qualified `packageManager` locator. This
  gives sealed server-artifact builds a repository-contained pnpm CLI. Add the dependency, refresh
  the lockfile, and run the canonical check.
- Other Angular components, tokens, icons, styles, and server-runtime behavior are unchanged.

## 0.9.12

- Owned SQLite startup — corrected without an API change: the configured busy timeout now applies
  to the native database connection before an established database runs its read-only pre-write
  verification. This prevents legitimate lock contention from bypassing the product's declared
  wait policy during startup. Refresh the framework package and rebuild the server artifact;
  product source and migration definitions require no change.
- Angular components, tokens, icons, styles, and visual defaults are unchanged in this version.

## 0.9.11

- Server artifacts — deploy hardening with one required local-validation change: refresh the
  framework package.
  Products already using a Git or published framework dependency need no source or release-command
  change. Shared-lock deployment now consumes the existing store without writing side-effects,
  trusts only pnpm's generated deploy lock projection,
  makes dependency lifecycle execution fail closed by disabling pnpm's internal shell emulator and
  using a builder-owned absent external script shell, and rejects byte changes to every canonical
  package, workspace, lock, and product manifest input.
  Every dependency deploy freezes the store. Framework overrides now fail before any package
  command because pnpm 11.23.0 cannot materialize a physical tarball's rewritten path identity
  without opening the whole dependency graph for writes. Remove any temporary override, use the
  framework's Git or published package identity directly, and refresh the frozen lockfile. The
  existing framework-package containment and offline build boundaries remain unchanged.

## 0.9.10

- Server artifacts — breaking and required: keep using the same release-artifact command and add
  exact `pnpm: 11.23.0` to the product root's development dependencies. `cx-server-artifact`
  validates and runs that contained local CLI directly, so an isolated release build never depends
  on a Corepack home-directory cache. The existing framework-package containment and offline build
  boundaries remain unchanged.

## 0.9.9

- E2E network isolation — corrected without an API change: the inherited network guard now
  recognizes Node 26/Undici's own `path: undefined` connection option as the absence of a Unix
  socket while continuing to reject every non-nullish socket path and every destination outside
  the exact runner-owned origin. Consumers require no source change; refresh the package and run
  the canonical hermetic E2E suite through `scripts/run-e2e.mjs`.

## 0.9.8

- Production worker readiness — strengthened without an API change: a retained
  `acquireServerWorkerReadinessLease()` now keeps an otherwise-idle listener-free production worker
  on the event loop without a timer or network listener, while continuing to pin the exact release
  identity descriptor. Existing workers already retaining and closing the lease require no source
  change; refresh the package and rebuild the server artifact. Development and isolated release
  validation behavior is unchanged.

## 0.9.7

- Site gate presentation — validation tightened: `createSiteGatePresentation()` now parses the
  complete shell as a bounded, strictly nested passive HTML document before accepting it. Custom
  shells must keep the one form slot inside ordinary visible flow containers, use quoted
  attributes and unique non-framework IDs, and avoid inert/hidden/popover ancestry, browser
  reparsing contexts, comments, active attributes, and character-reference URL or ID aliases.
  Conforming default and branded gate presentations require no source change; rendered form markup,
  headers, and authentication behavior are unchanged.
- Site gate verification — additive: Node operations tooling may consume the frozen
  `SITE_GATE_CONTENT_SECURITY_POLICIES` and `SITE_GATE_SECURITY_HEADERS` exports from
  `server/gate` instead of duplicating the framework's exact default/presented content-security and
  shared security/noindex response-header values. Product runtimes require no change;
  `createSiteGate()` now uses these same exported values as their single source.

## 0.9.6

- SQLite exclusive first allocation — additive: a product-owned first-selection initializer that
  must create a wholly absent database family may pass `requireAbsent: true` to
  `openOwnedSqliteDatabase()`. The framework proves the main, rollback-journal, WAL, and
  shared-memory paths absent, then allocates each exclusively; a path that appears during that
  allocation is rejected rather than adopted. Existing web and worker runtimes require no change:
  keep `requireExisting: true` for an established authority, and do not use `requireAbsent` for
  ordinary multi-role startup or disposable release validation.

## 0.9.5

- Typography authority — breaking: the obsolete `--font-family-fancy` compatibility alias is
  removed. Use `--font-family-heading`; all current framework consumers already use that semantic
  token, so only an older external consumer requires a text-only migration.
- Static-site startup — breaking and required: pass `entrypointUrl: import.meta.url` to
  `createStaticSiteApplication()` or `createStaticSiteServer()`. Ordinary production and
  `CX_RELEASE_VALIDATION=1` now require the exact selected server release identity and prove that
  the executing module is its declared web entrypoint before browser resources, Express
  construction, or listener startup. Ordinary production also requires a complete validated
  browser snapshot; release validation remains browserless. Do not substitute a working-directory
  path or a parsed identity object.
- Runtime modes — tightened: all shared web and worker startup policy now treats an absent
  `NODE_ENV` as `development` and otherwise accepts only exact `development`, `test`, or
  `production`. Empty, padded, case-changed, and invented values fail before private-file,
  production, release-validation, browser, or worker-readiness branches. Use exact
  `NODE_ENV=production` with exact `CX_RELEASE_VALIDATION=1`; remove product-local NODE_ENV
  normalizers and consume `nodeEnvironmentValue()` from `server/configuration`.
- Private role environment authority — breaking and required: pass the exact mode returned by
  `privateEnvironmentFileStartupMode()` to `loadPrivateEnvironmentFile()`. Ordinary production now
  requires the role-owned mode-0600 file and makes its complete allowlist authoritative: ambient
  allowed keys are replaced, and an ambient key omitted by the file is removed. A production
  `*_LOAD_ENV_FILE=false` bypass and malformed bypass values fail closed. Development retains the
  optional ambient-precedence workflow, exact test startup skips file I/O, and
  `CX_RELEASE_VALIDATION=1` must remove both owned and foreign private keys without reading a file.
- SQLite owning-open boundary — breaking and required for every long-lived file-backed product
  runtime authority:
  replace product-local directory creation, `DatabaseSync` opening, SQLite configuration, and
  filesystem ownership checks with `openOwnedSqliteDatabase()` from `server/sqlite`. Pass the
  explicit canonical operational root, the normalized absolute database path contained by that
  root, and WAL configuration; use the returned database and aggregate-safe close handle for the
  connection lifetime. Web and worker roles that share one database pass the same operational
  root and may open it concurrently. A caller that must verify a sealed pre-existing authority
  before any write sets `requireExisting: true` and supplies the synchronous read-only
  `beforeWrite` callback; the callback runs on the exact connection that later remains writable.
  SQLite `query_only` plus a native fail-closed authorizer enforce that read phase, and its scoped
  query surface expires immediately when the callback returns or throws. Do not retain the callback
  database or its methods for later use.
  Keep product schemas, migrations, capacity settings, and data policy in the product. A bounded
  one-shot cutover tool may retain a specialized read-only or staged rollback-journal connection
  only when its atomic publication proof cannot use the long-lived WAL lifecycle; document and test
  that migration-only exception, keep it unreachable from ordinary web or worker startup, and close
  it before activation. A deliberate `:memory:` test or schema fixture may continue to use an
  in-memory driver. No long-lived file-backed runtime path may bypass this boundary.
- E2E isolation — required: every browser product now launches Playwright through the canonical
  `node scripts/run-e2e.mjs` entrypoint and the Node-only
  `@mikaelcedergren/cx-framework/platform/e2e-runner` contract. Configure a repository-owned
  controller and let the runner select both dynamic listener ports; do not launch Playwright directly, allocate runtime
  roots from its config, inherit the operator shell, or use a host-wide loopback allowance. The
  runner owns exact-environment Playwright/controller process groups, an exact-origin allow-proxy,
  fixed `/healthz` readiness, bounded teardown, port-closure proof, and private runtime-root
  cleanup. Product configuration is synchronous, build subprocesses pin package-manager config to
  `/dev/null`, and fixed product E2E ports are rejected. Automatically selected app and proxy listeners stay within the
  lightweight `platform/e2e-contract` entrypoint's inclusive `49152..65535` E2E range, which the
  operating-layer port registry keeps free of active and prepared services. Configure Playwright
  through `createHermeticPlaywrightUse()`, declare the exact `testDirectory` in the product runner,
  and use the shared manual browser/API-context helpers when a fixture cannot provide the context.
  The runner pins the browser launch and context proxy, disables QUIC and non-proxied WebRTC UDP,
  blocks service workers, and rejects source-level network-control overrides before launch.
  Browser transport is forced through the exact-origin proxy, and Node test-process fetch, TCP,
  TLS, DNS, Unix-socket, and datagram transport fail closed outside the exact owned HTTP origin.
  The proxy accepts HTTP `CONNECT` only to that same owned authority for managed Playwright API
  requests. Dependency-created Angular build workers retain the guard while admitting only
  Angular's packaged render hook, the localhost host fence, source maps, and a Node compile-cache
  directory contained inside the private per-run runtime root; arbitrary worker environment and
  Node flag overrides remain blocked.
  This is a trusted-repository-source harness, not an operating-system sandbox: a deliberately
  malicious same-user process or a native non-Node subprocess can bypass JavaScript guards. The
  prelaunch source audit therefore rejects test-owned process/worker creation, while the thin
  repository controller remains reviewed trusted source. The root package that owns
  `scripts/run-e2e.mjs` must declare cx-framework directly, even when browser and server child
  workspaces already declare it; the runner supplies nested package scripts with a private
  per-run `pnpm` launcher bound to the integrity-pinned CLI rather than an ambient `PATH` command.
- pnpm workspace execution — breaking and required: set the exact root
  `pnpm-workspace.yaml` values `enableGlobalVirtualStore: false` and
  `verifyDepsBeforeRun: error`. The first keeps each product's dependency projection
  repository-owned; the second stops a stale or missing install before any package script instead
  of letting pnpm install implicitly. CI must assert both effective values before dependency
  installation. The hermetic E2E runner also pins the exact lowercase
  `pnpm_config_verify_deps_before_run=error` value in framework-owned child environments; remove
  product-owned pnpm/npm configuration from E2E subprocess environments, apart from the two exact
  `/dev/null` `NPM_CONFIG_*CONFIG` fences used by a reviewed nested build.
- Server artifacts — defense in depth: `cx-server-artifact` now accepts only the declared
  installed cx-framework package surface beneath direct and pnpm virtual-store dependency trees.
  It rejects raw framework source, build controls, unapproved scripts, lookalike package paths,
  and escaping or ambiguously targeted direct-package links even if a future package transport
  were to expose them. Products keep using the same release-artifact command; no source migration
  is required.
- Platform package boundary — no change for conforming consumers: the broad `platform/*` export is
  removed. Public platform resources are now exactly `README.md`, `cx-product.schema.json`, and
  `web-standard.json`, alongside the named `platform/e2e-contract` and `platform/e2e-runner`
  entrypoints. This prevents encoded or query-suffixed package paths from exposing runner internals;
  consumers already using the named entrypoints require no change.
- Component authority — additive: packed installs now expose the generated, self-contained
  `support/components/authority.json` resource through
  `@mikaelcedergren/cx-framework/support/components/authority.json`. Tooling that needs exact
  selector, public input/output, projection-slot, default/transform, or source-evidence facts should
  consume this path-free, schema-bounded catalog instead of reaching into raw component source;
  those raw source trees remain excluded from installs. No component-template migration is
  required.
- Angular component runtime APIs, icons, styles, and visual defaults are otherwise unchanged in
  this version.

## 0.9.4

- Continuous integration — required: add or align `.github/workflows/ci.yml` with the canonical
  action identities in `platform/web-standard.json`. Reference every external GitHub Action by an
  immutable 40-character commit, use the exact standard-owned `actions/checkout` and
  `actions/setup-node` revisions, and set `persist-credentials: false` on every checkout step.
  `cx-platform-check` now rejects missing workflows, mutable external action refs, non-canonical
  checkout/setup-node revisions, and persisted checkout credentials.
- Angular components, tokens, icons, styles, server-runtime entrypoints, and visual defaults are
  unchanged in this version.

## 0.9.3

- Private role environment files — additive: replace product-local dotenv filesystem loaders with
  `loadPrivateEnvironmentFile()` from `server/private-environment`. Pass one absolute role-owned
  filename, that role's non-empty allowed-key set, and its startup environment. Only an initial
  `ENOENT` is optional; every other unsafe file condition fails closed. The shared primitive
  requires an owner-owned single-link mode-0600 regular non-symlink file, performs a bounded
  race-checked fatal-UTF-8 read, rejects NUL, `NODE_OPTIONS`, and unsupported keys before merging,
  and preserves ambient-value precedence. Keep role filename selection, cross-role ambient-secret
  removal, and product configuration outside the framework helper.
- Production worker readiness — additive: after an ordinary production worker has completed inert
  composition and bound shutdown signals, but before it starts recovery, maintenance, scheduling,
  claiming, or provider work, call `acquireServerWorkerReadinessLease()` with the exact release
  identity object returned by startup loading and the worker's declared key. Retain the returned lease for
  the worker lifetime and close it before runtime teardown. The lease reopens and verifies the
  configured immutable identity file, then keeps its descriptor open so shared operations can
  prove the listener-free process still runs the current release. Development acquires no lease;
  isolated `CX_RELEASE_VALIDATION=1` startup remains IPC-only. A parsed copy or identity loaded from
  another file is deliberately rejected.
- Angular components, tokens, icons, styles, and visual defaults are unchanged in this version.

## 0.9.2

- Site gate presentation — additive: use `createSiteGatePresentation()` with exactly one
  `SITE_GATE_FORM_SLOT` when a product needs a branded login shell. Pass the returned frozen value
  to `createSiteGate`; do not render from the request or fork the authentication flow. The
  framework inserts and escapes the only password form, pre-renders initial/error states, and keeps
  ownership of methods, cookies, rate limits, redirects, no-store/noindex, and CSP. Unlocked
  protected documents now remain `no-store`; shared static delivery preserves that stronger policy
  while cacheable assets retain their normal cache contract. Templates are
  bounded passive HTML: scripts, inline styles/handlers, embedded content, extra form controls,
  raw-text/RCDATA/table parsing contexts, malformed slot/document structure, external asset URLs,
  and URL character references fail at startup. List every exact same-origin
  stylesheet/image/font path needed while locked in `publicPaths`; presentation assets never
  become public implicitly.
- Server HTTP typing — fixed: framework middleware now remains directly assignable to Express 5
  under `exactOptionalPropertyTypes`; products should compose the published middleware without
  casts or local adapter wrappers.
- Worker validation lifecycle — fixed: `signalServerWorkerReadiness()` now references its validation
  IPC channel before publishing readiness, so a worker with no validation-time scheduler or other
  active handle cannot race from a valid receipt into natural process teardown before the
  validator's `SIGTERM`. Install graceful signal handlers before calling the helper and exit or
  disconnect cleanly from that handler. Ordinary development/production workers remain unchanged,
  and a failed IPC send releases the lifecycle reference before rejecting.
- Server testing — additive: clean-checkout tests that exercise browser-release switching may use
  `activateSyntheticBrowserReleaseFixture()` from `server/testing`. It creates one immutable,
  reader-valid release inside a caller-owned disposable repository and activates it without an
  operational `server-ops` checkout. Supply only safe relative fixture files and a new release ID
  for each switch; the helper refuses release reuse, unsafe filesystem layouts, traversal, and
  framework-owned metadata files. It is a test fixture, not a production publisher.
- Durable jobs — append-only replacement guard: append
  `durable_job_replacement_guard` after the three previously issued durable-job schema entries.
  It rejects insert and update conflicts on the job ID, type/idempotency pair, non-null lease
  token, and SQLite row ID before `OR REPLACE` can delete queued, running, or terminal history.
  It deliberately does not depend on recursive triggers. SQLite row IDs become framework-owned:
  retained rows must have positive row IDs, new inserts must leave numeric allocation to SQLite,
  and no `rowid`, `_rowid_`, or `oid` alias may change after enqueue. During upgrade it validates
  that rule and all retained recovery reserves against their job class and status without updating
  job rows or activating product update triggers; any pre-existing inconsistency aborts without
  repair or deletion.
- Angular components, tokens, icons, styles, and visual defaults are unchanged in this version.

## 0.9.1

- Runtime product manifest — additive: web and worker startup should load the sealed absolute
  `cx-product.json` through `server/product-manifest`. The strict bounded loader rejects duplicate
  or unknown fields, invalid UTF-8, symlinks, and incompatible profile/capability combinations,
  then returns one deeply frozen typed snapshot. Delete product-local manifest parsers; keep the
  immutable artifact path separate from mutable operational data paths.
- Server process roles and worker readiness — additive: versioned web and worker entrypoints should
  use `server/process-role` to prove the executing module matches the exact role declared by the
  sealed release identity. Declared workers should use `server/worker-readiness` to emit the exact
  identity-bound IPC readiness receipt after real initialization when
  `CX_RELEASE_VALIDATION=1`. Normal development and production startup do not require an IPC parent
  or a mutable environment role label.
- Durable jobs — additive transaction surface: use the new synchronous
  `store.withTransaction()` callback when a product write and its required durable enqueue must
  commit or roll back together. Perform product writes through the same injected database adapter
  and enqueue only through the callback-scoped transaction surface; asynchronous callbacks are
  rejected.
- Durable jobs — additive job-local delay: return the `delay` disposition when a leased job is
  waiting on its own prerequisite and unrelated work may continue. The store restores the consumed
  attempt, persists the retry time and safe reason, and returns the job to ordinary queued state.
  Continue to use `defer` only for queue-wide resource barriers where later work must not overtake
  the blocked job.
- Durable jobs — append-only schema history and bounded barrier recovery: replace use of the former
  current-schema statement list with `DURABLE_JOB_SCHEMA_MIGRATIONS`. Keep the initial entry in the
  product migration where it was first adopted, then add each later framework entry as a new
  product-owned migration without changing any applied name, version, or statements.
  The current suffix seals the enqueued job ID, type, payload, idempotency key, execution class,
  attempt ceiling, original schedule, and creation time against direct SQL mutation, and prevents
  deletion of active obligations while continuing to allow bounded terminal pruning. Apply this
  suffix before using the current job store; do not recreate its triggers locally.
  `executionClass: 'barrier-recovery'` is an explicit exception for an obligation that can release
  a waiting queue-wide capacity barrier; enqueue it only in the same transaction that materializes
  bounded product state and product-owned recovery reserves. The framework reserve is rearmed on
  every nonterminal transition and cleared on terminal transition. All ordinary jobs remain
  `standard` and cannot pass a barrier.
- SQLite verified cutovers — additive: use `applySqliteMigrationsAtomically()` when a pending
  migration suffix transfers ownership of copied product data. Its required `captureState`
  callback records caller-owned evidence under one `BEGIN IMMEDIATE` lock before the first pending
  statement, and `verifyFinalState` may complete the caller-owned copy and sealing writes before it
  proves the complete result. A failed or asynchronous proof rolls back those writes, the entire
  pending suffix, and its ledger rows. Keep `captureState` read-only; keep both callbacks
  synchronous and deterministic so every process proves the same cutover before startup.
- HTTP rate limiting — additive: `server/rate-limit` now includes framework-owned Express-compatible
  middleware on top of the bounded limiter. Products should supply the request-key policy and use
  the shared JSON error contract instead of adding a separate rate-limit package.
- Dynamic health readiness — additive: products with an essential local dependency may pass a
  synchronous, side-effect-free readiness probe as the third argument to `healthMiddleware`.
  Exactly `true` preserves the standard successful payload; `false` or a thrown probe error returns
  the fixed no-store `503 { ok: false }` response. Keep remote, paid, asynchronous, and mutating
  work out of this probe.
- External provider responses — additive: use `server/bounded-response` to stream every untrusted
  Fetch body through an explicit byte ceiling before text or JSON decoding. Pass the active effect
  abort signal, then validate bounded domain fields and record counts in the product before writing
  them. Overflow, abort, invalid Content-Length, malformed UTF-8, malformed JSON, and stream errors
  fail with stable `BoundedResponseError` codes and cancel the upstream body.
- Angular components, tokens, icons, styles, and visual defaults are unchanged in this version.

## 0.9.0

- Package delivery — breaking install-contract change: the generated GitHub package now commits
  verified `dist/lib` and `dist/server` output and runs no install, postinstall, pack, or prepare
  lifecycle build. Under pnpm 11, remove the legacy `package.json#pnpm` build configuration, move
  the real dependency build permissions into the root `pnpm-workspace.yaml` `allowBuilds` map, and
  keep every exact, versioned, Git/tarball, and glob form of `@mikaelcedergren/cx-framework` absent
  from that map. Keep `strictDepBuilds`, `strictStorePkgContentCheck`, and `verifyStoreIntegrity`
  true; never enable `dangerouslyAllowAllBuilds`. Refresh the GitHub dependency lock and keep
  lifecycle scripts disabled in clean-install verification. Generated-package CI proves the
  checked-in output is usable before build, byte-identical after a fresh rebuild, and tracked
  without Git drift. The
  generated repository retains raw source for that CI proof, while packed and Git dependency
  installs now contain only immutable output, public resources, and runtime commands; do not import
  or inspect framework TypeScript through `node_modules`.
- Browser runtime ownership — breaking dependency-contract change: every Angular browser workspace
  must declare the complete cx-framework peer set directly in production dependencies: Angular
  CDK, Angular common/core/router, `ag-charts-community`, `marked`, all published `prosemirror-*`
  peers, RxJS, and `tslib`. The package keeps these peers optional at install time so a Node-only
  workspace declares none of them and receives no UI dependency closure. Do not reduce the browser
  list based on current component use: the single public Angular entrypoint re-exports the complete
  surface, and `cx-platform-check` enforces compatible majors. `cx-qr-code` uses its built-in
  encoder, so `qrcode` is not a framework peer; retain it only where product code imports it.
- Node web runtime — additive: the package now publishes strict Node 26 ESM entrypoints under
  `@mikaelcedergren/cx-framework/server/*` for configuration, health, security and caching,
  request IDs, safe JSON errors, cookies, origins, bounded rate limiting, full pre-launch gate,
  gate policy, graceful shutdown, cryptographic signing, opaque sessions, SQLite migrations,
  durable jobs, atomic
  browser-release reads, static files, static sites, and isolated server probes. These subpaths
  deliberately do not resolve through CommonJS or browser-oriented TypeScript resolution. Server
  code should import the smallest owning subpath, compile with NodeNext plus Node 26 types, and
  keep product routes, identity policy, data schemas, secrets, and external effects local.
  The complete browser peer set described above is optional at package-install time, so Node-only
  operational consumers install none of it; Angular products must still declare the full set
  directly, as the product contract requires.
- HTTP listener — additive: dynamic Express 5 entrypoints should await
  `listenHttpApplication()` from `server/listen` before announcing readiness or starting work that
  assumes the process is reachable. The promise rejects both a synchronous listen failure and an
  asynchronous bind error delivered through Express's callback. Close any product-owned resources
  opened before the await when it rejects.
- Private API caching — additive: mount `noStoreHeader()` from `server/security` before a sensitive
  API router so its success and error responses carry `private, no-store`. Do not apply static asset
  caching policy to dynamic user or product data. The site gate preserves an upstream header that
  already contains `no-store`, including `private, no-store` on a locked API response.
- Durable jobs — breaking configuration and additive runtime change: every
  `createDurableJobStore` call must now set the database-wide `maxConcurrentJobs`. Use `1` when
  strict queue order or an attempt-neutral resource-capacity barrier is required, and configure the
  same value in every claim-capable store sharing `cx_jobs`. The new `blocked` status and `defer`
  disposition persist that barrier across restart without charging an attempt; later claims remain
  stopped until the blocked job succeeds or terminally fails. Retryable failures and expired leases
  preserve the barrier while charging the real failed attempt; repeated explicit deferrals remain
  attempt-neutral. `createDurableWorker` now schedules lease heartbeats automatically, aborts the
  active handler when ownership is lost, and propagates that loss without letting a stale attempt
  complete or fail the current claim. Products still own deterministic schedule keys and
  idempotency for email, payment, or other external effects.
- Static-site server — new shared entrypoint: `server/static-site` reads and validates an explicitly
  selected `cx-product.json`, requires the `static-site` capability profile, binds locally, injects
  the consumer's existing Express/compression implementations, serves one immutable browser-release
  snapshot per request, retains safe hash-addressed assets, owns standard health/security/cache/
  404 behavior, and installs removable graceful-shutdown signal bindings. Static consumers should
  replace sibling `server-ops/lib/site-server.mjs` imports with this published entrypoint after
  upgrading. Pass a required absolute `manifestFile` derived from the compiled entrypoint's
  `import.meta.url` (`server/dist/index.js` uses `../../cx-product.json`) so it selects the manifest
  sealed in the server artifact; keep `repoRoot: process.cwd()` separate for operational browser
  releases. There is no working-directory compatibility fallback.
- Server release identity — additive: `server/server-identity` strictly validates and pins one
  versioned server artifact at process startup. Configure its absolute metadata path once through
  `CX_SERVER_RELEASE_IDENTITY_FILE` (or the explicit static-site option); the static-site server
  then exposes the pinned identity as no-store JSON at `/cx-server.json`. A changed deployment
  pointer does not make an old process claim to be the new release: the endpoint changes only
  after the replacement process starts from and validates the selected artifact.
- Product contract — additive: `platform/cx-product.schema.json` and the dependency-free
  `cx-platform-check` command define the shared Node 26, integrity-qualified pnpm 11.23.0, Angular
  22, TypeScript 6.0.3, Playwright 1.60, canonical-command, and capability/profile contract. The
  complete Corepack identity must match exactly. Move non-auth pnpm settings from `.npmrc` and all
  `package.json#pnpm` settings into `pnpm-workspace.yaml`; replace the removed dependency-build
  settings with one explicit `allowBuilds` map. Keep `strictDepBuilds`,
  `strictStorePkgContentCheck`, and `verifyStoreIntegrity` true, and never enable
  `dangerouslyAllowAllBuilds`. Every web repo should keep its product choices in `cx-product.json`
  and run `cx-platform-check` through its canonical `check` command.
- Angular components, tokens, icons, styles, and visual defaults are unchanged in this version.

## 0.8.7

- `cx-mural` — new pattern: a decorative image pane that fills the container the consumer
  sizes and lets the user swap the picture in place. `images` (`CxMuralImage[]`) offers the
  browsable catalog; `value` is the picture on display — a whole `CxMuralImage | null`,
  painted from its own `src`, so it need not be present in `images`; null keeps a quiet
  empty frame. Hovering reveals a transparent settings control (held visible on touch and
  while no picture resolves) that swaps the pane into an in-place picker: it browses the
  catalog while its search field is empty, and typing streams the debounced query out
  through `search` (`''` included on clear) for the consumer to answer with `results`
  (`CxMuralImage[]`), `searchLoading`, and `searchError` — the component never fetches
  anything itself, and a consumer with no remote source should supply a standing
  `searchError` saying search is unavailable there. Apply commits the picked image through
  `valueChange` only when the choice changed; Cancel or Escape leaves it untouched, so wire
  `valueChange` straight to persistence. `CxMuralImage` carries optional `thumb` (picker
  preview) and `attribution` (`CxMuralAttribution`: `name`, `href`, `source`, `sourceHref`),
  rendered as a quiet credit on the pane with the settings control's reveal. A displayed
  picture that fails to load returns the pane to the empty frame and emits `imageError`, so
  the consumer can swap in a locally resolvable fallback. The pane contributes no intrinsic
  size (`contain: size`) and renders its picture decorative (empty alt): the container owns
  width, height, and placement outright — size it explicitly, and a tall picker scrolls
  inside the pane rather than inflating an auto-sized row.

## 0.8.6

- `cx-side-nav` — additive: `collapsible` renders a collapse toggle at the end of the
  header row, and `collapsed` (two-way via `collapsedChange`) switches the nav into an
  icon-only rail: instant right-side tooltips carry the labels, badges become a tone dot
  on the icon corner, an iconless top-level row shows its first letter, and clicking a
  parent row opens its section as a flyout menu beside the rail — headed by the section
  label, marking the active destination, navigating on select while the nav stays
  collapsed. Flyout rows are menu commands, not anchors, so in-flyout selection has no
  cmd-click/new-tab semantics; the expanded menu keeps real links. A collapsible nav
  clips labels to a single line to keep row geometry stable between states, and the nav
  fades slotted `[header]` content out itself while collapsed; slotted `[footer]` content
  must follow the state through its own API. Existing navs change nothing without opting
  in.
- `cx-account-control` — additive: `collapsed` shrinks the control to its avatar and
  moves the username into an instant tooltip on the right; the menu keeps working from
  the avatar. Bind it to the surrounding navigation's collapsed state.
- `cx-menu` and `cx-popover` — additive: `placement` (`'auto' | 'top' | 'right' |
`'bottom' | 'left'`, default `auto`) chooses which side of the anchor a menu surface
opens on; explicit sides are honored and viewport-clamped, with `left`/`right`falling
back to the opposite side only when the requested one has no room. A context
presentation may now carry an`owner`element: tooltips on it stand down while the
menu is open, focus returns to it on close, and a side placement hugs its rect.`cx-popover`accepts`left`/`right`in its`placement` input and animates the surface
  in along the matching axis. Menus that pass no placement keep their exact previous
  behavior; the root surface merely gained the same entry-origin treatment submenus
  always had.
- `cx-dialog` — the default size now grows with its content up to 640px instead of
  capping at 512px, and the built-in `description` paragraph caps its own line length
  for readability. Dialogs whose body content wants more room (chip rows, forms) get
  wider on their own; remove any consumer workaround that forced `size="large"` or
  patched dialog width to win space. Text-only confirms stay compact.
- `cx-labeled-row-group` — new pattern. Wrap a set of `cx-labeled-row` elements in it
  to share one label column sized to the longest label instead of each row reserving a
  fixed 160px. Rows must be direct children of the group; other direct children span
  the full width, and the group owns the vertical gap between rows. Standalone
  `cx-labeled-row` behavior is unchanged, so existing markup needs no migration.
- `cx-explorer` — new pattern. A content-management rail for one-level collections:
  folders hold items, and rows are created, renamed, restyled (icon and color from the
  shared `CxTagColor` palette), and deleted in place. The rail owns no data — it emits
  intents (`folderCreate`, `itemCreate`, `folderChange`, `itemChange`, `folderDelete`,
  `itemDelete`) for the consumer to persist and echo back through `folders`, and deletes
  are intents only, so the consumer owns confirmation. It is not navigation; `cx-side-nav`
  keeps app destinations. No existing markup is affected.
- `cx-icon` — breaking: the public `name` input is now `icon`, matching the thing the
  control chooses and the icon APIs used by the rest of the framework. Replace
  `name="settings"` with `icon="settings"` and `[name]="value"` with `[icon]="value"`.
  The old input is removed rather than retained as an alias.
- `cx-dropdown` — keyboard typeahead and Home/End now work reliably on virtualized lists
  (more than 80 options). The scroll jump no longer strands keyboard focus on the page
  body, and Enter or Space on the closed-looking field commits a pending single-select
  typeahead choice instead of silently discarding it. No consumer change is required.
- `cx-option` — `focus()` now accepts an optional standard `FocusOptions` argument
  (for example `{ preventScroll: true }`). Existing no-argument calls behave exactly as
  before; no migration is required.
- Fonts — the `elegant` heading voice now resolves to Plus Jakarta Sans;
  `fonts/Raleway.woff2` is replaced by `fonts/PlusJakartaSans.woff2` (variable 200–800).
  Products pointing `--font-family-heading` at `--typeface-elegant` render the new face
  with no markup change. Re-copy the package's `fonts/*.woff2` into the app's public
  assets and delete any stale `Raleway.woff2`.

## 0.8.5

- `cx-tooltip` — a visible tooltip now stays available while the pointer crosses the
  narrow placement gap or rests over the bubble, while both the bubble and its overlay
  hit area remain pointer-inert so the element underneath stays the native pointer target.
  Any pointer press dismisses a pending or visible tooltip before that underlying action
  continues. This completes click-through behavior without losing hover retention; no API
  or markup migration is required.
- `cx-state-message` — horizontal layout now remeasures the icon's ink offset when a
  heading appears or disappears dynamically, so the mark remains aligned with the heading
  cap line without requiring an icon or layout change. No API or markup migration is
  required.

## 0.8.4

- `cx-dialog`, `cx-wizard-dialog`, `cx-fullscreen-dialog`, and `cx-detail-panel` — gained
  the additive synchronous `dismissRequest` output for user Cancel and dismiss routes. Its
  `CxDismissRequest` carries semantic reason `cancel` or `dismiss`; call
  `preventDefault()` before the handler returns to keep the original surface's DOM, state,
  open value, and overlay stack entry intact and run no closing focus restoration or
  fallback. A prevented request emits no legacy action, `openChange`, or `dismissed`. The
  handler may open a nested confirmation, which then becomes the top surface and may own
  focus. An
  unhandled request keeps the previous close behavior. Programmatic `[open]=false`,
  destruction, and completion routes do not emit this request. Use it where changed work
  may need confirmation; no migration is required otherwise.

## 0.8.3

- All overlays coordinated by `CxOverlayStateService` — including `cx-dialog`,
  `cx-context-dialog`, `cx-fullscreen-dialog`, `cx-lightbox`, `cx-loading-overlay`,
  `cx-popover`, `cx-detail-panel`, `cx-wizard-dialog`, and direct integrations — now settle
  focus restoration after the closing child has torn down and the surviving parent's focus
  maintenance has finished. A newer top overlay still takes precedence; otherwise the exact
  connected, visible, and focusable invoker is the final focus target. If that invoker is no
  longer valid, focus moves to the established target inside its owning surviving parent.
  Remove close timers, manual parent refocus, and focus-containment workarounds; no API
  migration is required.

## 0.8.2

- `cx-tooltip` — the rendered bubble stopped receiving pointer events and hovering it no
  longer held the tooltip open. The surrounding overlay hit area could still intercept an
  underlying target at this version, so 0.8.2 did not yet guarantee complete click-through.
  No API migration was required; 0.8.5 completes pass-through and restores hover retention
  through pointer geometry.
- `cx-tooltip` — focus raises a tooltip only when it is keyboard focus (`:focus-visible`).
  Clicking a trigger no longer opens or pins its tooltip; Tab still does.
- `cx-tooltip` — a tooltip now closes, and stays closed, while its own trigger has an overlay
  open (dropdown, menu — anything that registers an overlay `owner`). The stale trigger
  tooltip that used to sit over the first options of a freshly opened menu is gone; nothing
  to adapt unless a consumer relied on it staying open.
- `cx-popover` — gained `owner`, the element that opened the popover. Anchored surfaces
  (dropdown, menu) pass their trigger; pass it on direct popover use too so tooltips on the
  trigger stand down while the popover is open. Omitting it keeps the old behaviour.
- `cx-option` — overflow tooltips sit to the right of the clipped label instead of below the
  row, so a tooltip never visually covers the next options in a list. No API change.
- `cx-card` — gained `tabs`, `selectedTabId`, `tabsAriaLabel`, and `selectedTabIdChange`. Passing
  `tabs` (the same `CxTabItem[]` the tabs component uses) renders a flush tab row between the
  header and the content island — no content padding around it, matching the detail panel — and
  the content region becomes the accessible tab panel. The consumer switches the projected
  content on `selectedTabIdChange`. Tabs inside the content still work and keep the padded
  treatment. Do not combine `tabs` with `href` or `interactive`: the card reports a console error
  and ignores them. Replace consumer-side tab rows wedged into card bodies with this when the
  tabs belong at the top.
- `cx-card` — gained `expandable` and `previewHeight` (default 240). An expandable card clamps
  content taller than `previewHeight` behind a fade and a full-width chevron footer control that
  toggles the card between the preview and its natural height (announced as "Show more" / "Show
  less" to assistive tech); keyboard focus entering the clipped region expands it automatically.
  The control renders only when content actually overflows, so short content stays a completely
  normal card. Do not combine it with `href` or `interactive`: an activatable card cannot host an
  inner control, and the card reports a console error and ignores `expandable`. Replace
  consumer-side "show more" clamps around card content with this.
- `cx-side-nav` — a collapsible group or nested parent that holds the active route now
  starts open, so entering or reloading a sub page keeps its section unfolded. Everything
  else still starts closed, groups still collapse each other accordion-style, and an
  explicit toggle still wins. No API change; remove any consumer-side code that reopened
  the active section manually.
- `cx-side-nav` — `CxSideNavItem` gained `queryParams` and `queryParamsHandling`, and
  `routerLink` now also accepts a typed `UrlTree`. Use `routerLink` plus `queryParams` for an
  internal query-driven destination; `routerLinkActiveOptions.queryParams` chooses exact or
  subset matching, and the component now derives the link, active treatment, group state,
  and `aria-current="page"` from that same destination. Replace internal `href` links, click
  interception, redirects, and active-state overrides with the supported router definition.
  A `UrlTree` is already complete, so combining one with `queryParams`,
  `queryParamsHandling`, or `fragment` now throws a clear framework error. Keep `href` for
  genuinely external destinations.
- `cx-state-message` — action objects no longer accept `transparent`. Every action renders
  as a solid button. Remove the property; use `mood` to separate a primary action from a
  secondary one.
- `cx-state-message` — each `state` now supplies the icon that matches it, so a state
  message no longer needs an `icon` at all. Pass `icon` only to override that mark. Binding
  `icon` to `undefined` no longer hides it; use `visual="none"` to render no mark.
- `cx-state-message` — in `layout="horizontal"` the icon and the text block are aligned to
  the top, and the icon is lifted so its ink starts on the heading's cap line. Remove any
  local alignment or offset that compensated for the old centring.
- `cx-labeled-row` — built-in input, textarea, and select content now receives the row's
  visible label as its accessible name. No consumer change is required; remove any
  duplicate screen-reader-only label added solely to compensate for the missing name.
- `cx-dialog`, `cx-context-dialog`, and `cx-wizard-dialog` — nested overlays now consume Escape from the top down,
  one overlay per keypress, and later-opened layers now paint above their parents regardless of
  template order. A top overlay that cannot dismiss, including a loading wizard, still consumes
  Escape before any lower overlay or page handler. Remove consumer document listeners, guards,
  z-index patches, or propagation workarounds added to coordinate nested dismissal.
- `cx-dialog`, `cx-context-dialog`, and `cx-wizard-dialog` — closing restores the invoking
  control when it remains focusable, or a meaningful target in the surviving parent surface
  when it does not. A wizard step change that removes the focused control moves focus into the
  destination step after it renders without disturbing persistent controls. Remove consumer
  focus timers, step targets, and close handlers added solely to recover focus.
- `CxOverlayStateService.capture` — direct overlay integrations should provide `surface`, plus
  `layerSurfaces` when a backdrop and surface paint as sibling roots, so logical and visual
  order remain aligned. An active capture without `onEscape` intentionally consumes Escape
  without invoking a callback, so that keypress does not reach lower overlays or page handlers.
- `cx-log-step` — `CxLogStep` gained `withLink`, which turns the step text into a link:
  `withLink({ routerLink })` for a destination inside the product, `withLink({ href, target })`
  for one outside it. The text keeps its colour and gains an underline. Use it when the step
  names something that has its own page; leave it unlinked otherwise.

## 0.8.1

- `cx-dialog` — projected `[body]` content now always sits inside the dialog's padded,
  scrollable content region, whether or not `description` is set; the description is a
  conditional paragraph inside that region rather than the condition for creating it.
  Remove padding, margins, or scroll containers added to the projected wrapper to make up
  for the old edge-to-edge, non-scrolling behavior. No other consumer contract changed in
  this release.

## 0.8.0

- `cx-top-bar` — breaking: the flat `heading`, `description`, and
  `editableDescription` inputs were replaced by the discriminated `pageTitle` input. Migrate
  a text title to `{ kind: 'heading', heading, description?, editableDescription? }`, or use
  `{ kind: 'breadcrumbs', items, currentId?, ariaLabel? }` when the trail is the title. The
  breadcrumbs form also emits `breadcrumbSelect` and `breadcrumbOptionSelect`; it renders a
  hidden current-page `h1`, while an empty editable description shows “Add a description”.
- `cx-side-nav` — breaking: `defaultExpanded` was removed from `CxSideNavItem` and
  `CxSideNavGroup`; groups and nested parents always started closed in this version, even
  when they held the active route, and the collapsed parent carried the active treatment.
  Remove `defaultExpanded` and any assumption that route activation opens a branch (0.8.2
  later changed the active branch to start open). Nested items may no longer carry `icon`,
  because a tree guide marks their hierarchy, and every collapsible group must have a label
  that can act as its toggle. Fix either invalid shape before upgrading.
- Collection and model validation — `cx-action-bar`, `cx-detail-panel`, `cx-dynamic-fields`,
  `cx-masthead`, `cx-null-controller`, `cx-process`, `cx-radio-reveal`, `cx-side-nav`,
  `cx-top-bar`, `cx-wizard-dialog`, `cx-tree-view`, `cx-toggle-chip-group`, `cx-breadcrumbs`,
  `cx-tabs`, and `cx-menu` now reject malformed public models instead of silently filtering
  or accepting them. Fix non-array collections, blank or duplicate IDs, duplicate labels
  where the model requires them to be unique, invalid counts, missing option matches, and
  missing or duplicate wizard step templates at the call site. `cx-option` likewise throws
  when `showCheckbox` and `prependIcon` are combined; choose one affordance. Valid models
  need no migration.
- Framework base styles — importing `styles/base` now removes the user-agent margins from
  `h1`–`h6` and `p`, gives body text the semantic body line height, enables smooth anchor
  scrolling except under reduced motion, and clips document-level horizontal overflow.
  Put UI rhythm on layout gaps, keep prose in `.cx-article`, and give genuinely wide content
  its own bounded scroller; remove duplicate app resets that did the same work.
- Typography and articles — `--font-family-heading` became the semantic heading face, with
  `--font-family-fancy` retained as an alias. The public `typeface.ts` API and the
  `editorial`, `friendly`, `elegant`, and `condensed` typeface tokens were added with their
  packaged fonts; `.cx-article` gained the `--cx-article-measure` override. The default face
  remains editorial, so no migration is required unless a product selects or names a
  heading face; use the semantic token rather than a font-family literal.
- Themes and responsive mastheads — `aqua` joined `CX_THEMES` and the theme token set, and
  `cx-masthead` now collapses below the shared 720px mobile breakpoint instead of 500px.
  Accept `aqua` in exhaustive theme handling and remove consumer breakpoint compensation;
  products that neither enumerate themes nor patch the masthead need no migration.
- Truncation and overflow tooltips — framework-owned clipped text and `cx-truncate` now use
  native ellipsis rather than the direction-aware fade. Tooltip overflow measurement ignores
  small block-axis font overshoot but still detects real clipping, and its state marker is
  now `cx-overflow-clipped`. Remove styling or tests tied to `cx-overflow-fade--clipped`; do
  not apply the new marker for presentation because it is an inspection hook only.
- `cx-expansion-panel` — a collapsed body is now `inert`, so its controls are absent from
  pointer, keyboard, and accessibility interaction until expansion. The default heading
  changed from product-specific “Severity” to “Details”. Provide the intended heading where
  that default is not the right label; remove any consumer code that disabled descendants
  solely while the panel was closed.
- `cx-steps` — compact density now gives each hidden step label a no-delay tooltip, and the
  whole step remains passive rather than implying that it can be clicked or edited. No API
  or markup migration is required.
- Tables and split headers — `cx-table-view` gained the `[actions]` /
  `[cxTableViewActions]` projection beside its heading and filter bar, and that combined
  header wraps instead of squeezing controls. `cx-table` and `cx-table-view` accept readonly
  column and row arrays; `cx-split` gained additive `[wrap]` (default `false`); and the final
  table resize handle no longer creates a permanent horizontal scrollbar. Replace local
  table-header or wrapping workarounds with these contracts; otherwise no migration is
  required.
- `cx-dialog` and `cx-context-dialog` — empty heading, description, or action regions are
  omitted and accessible naming follows the meaningful content that remains. A headingless
  `cx-dialog` must have a non-empty description to name it; action-only context dialogs need
  a specific action label rather than only the generic defaults. Remove empty-chrome
  workarounds; no input rename was required.
- Feedback actions — `cx-banner`, `cx-toast`, and `cx-state-message` now render an action
  that has a visible leading or trailing icon even when its text is blank. Supply an
  `ariaLabel` for an icon-only action. Existing text actions need no migration.
- Utilities — the additive escape-hatch layer gained start-aligned measures, semantic surface
  backgrounds, full bleed, semantic font-family and line-height helpers, balanced headings,
  radius helpers, anchor scroll targets, and screen-reader-only text. Prefer a component or
  layout primitive first; these classes require no migration by themselves.
- Package support files — the empty `support/validation/composition.rules.json` and
  `support/validation/placement.rules.json` placeholders were removed. Stop importing or
  inspecting either path; they had no runtime replacement or rules to migrate.

## 0.9.32 — verified SQLite journal transitions

Owned SQLite opening rechecks integrity after a journal-mode change. A restored rollback-journal
database can therefore be verified before writes, enter WAL mode, and complete its offline
checkpoint without retaining the earlier integrity check's pager lock. Existing schemas and
execution-scope APIs are unchanged. Explicit offline operators use `verifyOwnedSqliteSnapshot` for
a private, descriptor-pinned, immutable read with no sidecars and an expiring read-only callback.

## 0.9.33 — read-only schema metadata

Owned SQLite verification permits the read-only `table_list` pragma, including its SQL table
function. Product verifiers can prove STRICT table metadata before shared startup or during an
immutable offline inspection. Mutation pragmas and writes remain denied.

## 0.9.34 — parameterized schema inspection

Owned SQLite verification accepts table, column, index, and foreign-key metadata queries with
object-name arguments, including parameterized SQL table functions. These arguments select schema
objects; they do not change database settings. Setting changes and writes remain denied in both
before-write and immutable snapshot verification. No product API or schema migration changes.

## 0.9.35 — idle worker lifetime

`server/worker-readiness` exports `createWorkerLifetimeReference` for an initialized, listener-free
runtime that must remain supervised even when its work is disabled. It holds no timer, listener,
data handle, or provider operation; close it during shutdown. It is not a readiness proof.
Production workers continue using the release-bound readiness lease, which already owns this
reference. Development runtimes without that lease can now use the same lifetime primitive.
