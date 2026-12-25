// Portable policy over structured decisions. The authorised host owns identity,
// evidence provenance, storage and transport. No prompt or transcript parsing.
const DAY = 86_400_000;
const slug = /^[a-z0-9][a-z0-9._-]{0,62}$/;
const fingerprint = /^[a-f0-9]{24}$/;
const recentEventLimit = 4;
const fields = [
  "key",
  "kind",
  "terms",
  "when",
  "choice",
  "why",
  "unless",
  "check",
  "transfer",
];
const signals = ["accepted", "reasoned", "uncertain"];
const kinds = ["preference", "principle", "context"];

function requireValid(value, message) {
  if (!value) throw new Error(message);
}

export function only(value, keys) {
  requireValid(
    value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.keys(value).every((key) => keys.includes(key)),
    "Unexpected fields or invalid object.",
  );
}

function prose(text, field, limit = 200) {
  requireValid(
    typeof text === "string" &&
      text.trim() === text &&
      text.length > 0 &&
      text.length <= limit &&
      !/[\p{Cc}\p{Cf}<>]|https?:|@|[\\/]|\x60/iu.test(text),
    "Use a short, single-line design summary for " + field + ".",
  );
}

function normal(text) {
  return text
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function inspect(decision) {
  only(decision, [
    ...fields,
    "scope",
    "signal",
    "evidence",
    "updated",
    "revision",
  ]);
  const { key, kind, scope, signal, evidence, terms, updated, revision } =
    decision;
  requireValid(
    typeof key === "string" &&
      slug.test(key) &&
      words(key).size > 0 &&
      kinds.includes(kind) &&
      signals.includes(signal),
    "Invalid decision key, kind or signal.",
  );
  requireValid(
    typeof scope === "string" &&
      (scope === "*" ||
        (scope.split("/").length <= 2 &&
          scope.split("/").every((part) => slug.test(part)))),
    "Invalid scope.",
  );
  requireValid(
    typeof revision === "string" &&
      fingerprint.test(revision) &&
      Array.isArray(evidence) &&
      evidence.length >= 1 &&
      evidence.length <= recentEventLimit &&
      evidence.every((id) => typeof id === "string" && fingerprint.test(id)) &&
      new Set(evidence).size === evidence.length,
    "Invalid evidence.",
  );
  requireValid(
    typeof updated === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(updated) &&
      new Date(updated).toISOString().slice(0, 10) === updated,
    "Invalid decision date.",
  );
  requireValid(
    Array.isArray(terms) &&
      terms.length > 0 &&
      terms.length <= 8 &&
      new Set(terms).size === terms.length,
    "Use one to eight distinct retrieval terms.",
  );
  for (const word of terms) {
    prose(word, "terms", 35);
    requireValid(words(word).size > 0, "Invalid term.");
  }
  for (const field of ["when", "choice"]) prose(decision[field], field);
  for (const field of ["why", "unless", "check", "transfer"]) {
    if (decision[field] !== undefined) prose(decision[field], field);
  }
  if (signal === "reasoned")
    requireValid(
      decision.why && decision.check,
      "A reasoned choice needs a reason and a check.",
    );
  if (signal !== "reasoned")
    requireValid(
      !decision.why && !decision.transfer,
      "Never infer a reason from acceptance alone.",
    );
  if (scope === "*") {
    requireValid(
      kind !== "context" &&
        signal === "reasoned" &&
        decision.unless &&
        decision.transfer &&
        normal(decision.when) !== normal(decision.transfer) &&
        normal(decision.when) !== normal(decision.unless) &&
        normal(decision.transfer) !== normal(decision.unless),
      "Sharing needs a reason, check, transfer and exception.",
    );
  } else {
    requireValid(
      !decision.transfer,
      "Keep transfer evidence with shared decisions.",
    );
  }
}

function identity(d) {
  return d.scope + ":" + d.key;
}

export function validate(book) {
  only(book, ["version", "decisions", "retired"]);
  requireValid(
    book.version === 1 && Array.isArray(book.decisions),
    "Unknown design library format.",
  );
  const { retired = [] } = book;
  requireValid(
    Array.isArray(retired) &&
      retired.every((id) => typeof id === "string" && fingerprint.test(id)),
    "Invalid retired events.",
  );
  const ids = new Set();
  const events = new Set(retired);
  requireValid(events.size === retired.length, "Duplicate retired event.");
  for (const d of book.decisions) {
    inspect(d);
    requireValid(!ids.has(identity(d)), "Duplicate decision.");
    ids.add(identity(d));
    for (const event of d.evidence) {
      requireValid(
        !events.has(event),
        "One owner event cannot support multiple decisions.",
      );
      events.add(event);
    }
  }
}

export function compact(book, day) {
  validate(book);
  const decisions = book.decisions.filter(
    (d) =>
      d.signal !== "uncertain" ||
      Date.parse(day) - Date.parse(d.updated) < 90 * DAY,
  );
  return { ...book, decisions };
}

// An event identifies one human decision across retries and tools. Repeated
// deployment and the agent's own use are never evidence.
export function revise(book, input, { project, day, event, revision }) {
  const clean = compact(book, day);
  only(input, [...fields, "signal", "area", "shared", "replaces", "source"]);
  requireValid(
    input.source === "owner",
    "Only a current owner decision is eligible.",
  );
  requireValid(
    slug.test(project) &&
      (!Object.hasOwn(input, "area") ||
        (typeof input.area === "string" && slug.test(input.area))),
    "Invalid project or area.",
  );
  requireValid(
    (input.shared === undefined || typeof input.shared === "boolean") &&
      !(input.shared && input.area),
    "Select one scope.",
  );
  const scope = input.shared
    ? "*"
    : [project, input.area].filter(Boolean).join("/");
  // A delayed retry must never recreate a choice or undo a later decision.
  // Keep only anonymous fingerprints, independent of the key and scope.
  if (clean.retired?.includes(event)) return clean;
  const key = input.key;
  const previous = clean.decisions.find(
    (d) => d.scope === scope && d.key === key,
  );
  if (input.signal === "retire") {
    only(input, [
      "signal",
      "source",
      "key",
      "shared",
      "area",
      "replaces",
      "why",
    ]);
    prose(input.why, "why");
    requireValid(
      previous &&
        previous.revision === input.replaces &&
        !clean.decisions.some((d) => d.evidence.includes(event)),
      "Retirement needs the current revision and a new owner decision.",
    );
    const next = {
      ...clean,
      decisions: clean.decisions.filter((d) => d !== previous),
      retired: [...(clean.retired ?? []), ...previous.evidence, event],
    };
    validate(next);
    return next;
  }
  let decision = {
    scope,
    signal: input.signal,
    ...Object.fromEntries(
      fields
        .filter((field) => Object.hasOwn(input, field))
        .map((field) => [field, input[field]]),
    ),
    evidence: [event],
    updated: day,
    revision,
  };
  inspect(decision);
  let replaced = previous;
  const match = clean.decisions.find(
    (d) =>
      d.scope === scope &&
      d !== previous &&
      normal(d.when) === normal(decision.when) &&
      normal(d.choice) === normal(decision.choice),
  );
  if (match) {
    requireValid(!previous, "Merge the duplicate keys first.");
    decision.key = match.key;
    replaced = match;
  }
  // Adding a reason to a settled choice cannot silently revoke its exception.
  if (!input.replaces && replaced?.unless && replaced.signal !== "uncertain")
    decision.unless ??= replaced.unless;

  // Check ownership before taking any shortcut, including a vocabulary merge.
  const owner = clean.decisions.find((d) => d.evidence.includes(event));
  if (owner) {
    requireValid(
      owner === replaced,
      "One owner event cannot support multiple decisions.",
    );
    requireValid(
      owner.revision === revision ||
        (owner.signal === decision.signal &&
          fields.every(
            (field) => field === "terms" || owner[field] === decision[field],
          )),
      "A changed decision needs a new event.",
    );
    return clean;
  }
  if (input.replaces !== undefined) {
    requireValid(
      previous && previous.revision === input.replaces,
      "Decision changed. Retrieve it again.",
    );
  }
  if (replaced) {
    decision.evidence.push(...replaced.evidence.slice(0, recentEventLimit - 1));
    const different = ["choice", "when", "unless", "why", "kind"].some(
      (field) =>
        decision[field] &&
        replaced[field] &&
        normal(decision[field]) !== normal(replaced[field]),
    );
    if (replaced.signal !== "uncertain" && (different || input.replaces)) {
      requireValid(
        input.replaces && decision.signal === "reasoned",
        "Conflict. Preserve the existing choice or supersede its current revision with a verified reason.",
      );
    } else if (
      replaced.signal === "uncertain" &&
      decision.signal === "uncertain"
    ) {
      return clean;
    } else if (replaced.signal !== "uncertain") {
      requireValid(
        decision.signal !== "uncertain",
        "A proposal cannot replace an established decision.",
      );
      if (replaced.signal === "reasoned" || decision.signal === "accepted") {
        const merged = [
          ...new Set([...replaced.terms, ...decision.terms]),
        ].slice(0, 8);
        if (merged.length === replaced.terms.length) return clean;
        decision = {
          ...replaced,
          terms: merged,
          revision,
          evidence: decision.evidence,
        };
      }
    }
    if (!different && !input.replaces) {
      decision.terms = [
        ...new Set([...decision.terms, ...replaced.terms]),
      ].slice(0, 8);
    }
    // Keep retry protection even after an event leaves the active history.
    if (replaced.evidence.length === recentEventLimit)
      clean.retired = [...(clean.retired ?? []), replaced.evidence.at(-1)];
  }
  const remaining = clean.decisions.filter((d) => d !== replaced);
  if (decision.signal === "uncertain") {
    const proposals = remaining
      .filter((d) => d.signal === "uncertain")
      .sort((a, b) => a.updated.localeCompare(b.updated));
    if (proposals.length >= 32)
      remaining.splice(remaining.indexOf(proposals[0]), 1);
  }
  remaining.push(decision);
  remaining.sort((a, b) => identity(a).localeCompare(identity(b), "en"));
  const next = { ...clean, decisions: remaining };
  validate(next);
  return next;
}

function words(text) {
  return new Set(
    normal(text)
      .split(" ")
      .filter((part) => part.length >= 2 || /^\p{N}$/u.test(part))
      .map((word) =>
        word.length > 3 && !/(ss|us|is)$/.test(word)
          ? word.replace(/s$/, "")
          : word,
      ),
  );
}

// Scope before rank. A local exception goes alongside the broader default
// so the reader can check both conditions even with very different wording.
export function retrieve(
  book,
  { project, area, query, day, candidates = false },
) {
  const scopes = ["*", project];
  if (area) scopes.push(project + "/" + area);
  const tokens = words(query);
  const groups = new Map();
  for (const d of compact(book, day).decisions) {
    if (!scopes.includes(d.scope) || (d.signal === "uncertain" && !candidates))
      continue;
    // A precise phrase should beat a general match. Overlapping aliases
    // and plurals must not inflate the score for the same word.
    const hits = new Set();
    for (const term of [d.key, ...d.terms]) {
      const parts = [...words(term)];
      if (parts.every((word) => tokens.has(word)))
        for (const word of parts) hits.add(word);
    }
    // A complete example can be short. Partial matches need two meaningful
    // words in the same example, not incidental words from different fields.
    let overlap = 0;
    for (const text of [d.when + " " + d.choice, d.why, d.transfer, d.unless]) {
      if (!text) continue;
      const parts = [...words(text)];
      const common = parts.filter((word) => tokens.has(word));
      if (common.length === parts.length) {
        for (const word of parts) hits.add(word);
      } else {
        overlap = Math.max(
          overlap,
          common.filter((word) => word.length >= 5).length,
        );
      }
    }
    const score =
      (query === d.key ? 100 : 0) +
      Math.min(hits.size, 16) * 5 +
      (overlap >= 2 ? Math.min(overlap, 4) : 0);
    const group = groups.get(d.key) ?? { score: 0, items: [] };
    group.score = Math.max(group.score, score);
    group.items.push(d);
    groups.set(d.key, group);
  }
  const selected = [];
  for (const group of [...groups.values()]
    .filter((g) => g.score > 0)
    .sort((a, b) => b.score - a.score)) {
    if (selected.length + group.items.length > 4) continue;
    selected.push(
      ...group.items.sort(
        (a, b) => scopes.indexOf(b.scope) - scopes.indexOf(a.scope),
      ),
    );
    if (selected.length === 4) break;
  }
  return selected.map(
    ({ evidence, updated, check, transfer, ...item }) => item,
  );
}
