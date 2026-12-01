import { COLLEGES, collegeAudit, collegeTotals } from "./programs.js";
import { termName } from "./model.js";

const badges = {
  revelle: ["R", "#d5e6e9"],
  muir: ["M", "#d4e5cb"],
  marshall: ["TM", "#ffdfc5"],
  warren: ["W", "#e4dcf6"],
  erc: ["ER", "#f5dfa8"],
  sixth: ["6", "#c6eae0"],
  seventh: ["7", "#cbdff6"],
  eighth: ["8", "#f3d4df"],
};
export function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
const badge = (key) =>
  `<span class="college-stamp" aria-hidden="true" style="--stamp:${badges[key][1]}">${badges[key][0]}</span>`;
function sourceLabel(url) {
  const u = new URL(url);
  if (u.pathname.includes("/courses/"))
    return u.pathname.split("/").at(-1).split(".")[0] + " course descriptions";
  const filename = decodeURIComponent(
    u.pathname.split("/").filter(Boolean).at(-1) || u.hostname,
  )
    .replace(/\.(pdf|html)$/i, "")
    .replace(/[-_]/g, " ");
  return filename === "index"
    ? u.pathname.split("/").filter(Boolean).at(-2).replaceAll("-", " ") +
        " guide"
    : filename;
}
export function comparison(plan) {
  return `<section class="compare"><div class="heading"><div><p class="overline">GENERAL EDUCATION</p><h2>Explore the eight colleges</h2></div></div><p class="hint">Try your current courses against each first-year curriculum. Select a college to inspect its matches and remaining requirements.</p><div class="campus-grid">${Object.entries(
    COLLEGES,
  )
    .map(([key, c]) => {
      const { matched, total } = collegeTotals(collegeAudit(plan, key));
      return `<button class="college-tile" data-preview="${key}">${badge(key)}<span class="tile-text"><strong>${esc(c.name)}</strong><small>${matched} of ${total} GE slots matched</small></span>${plan.college === key ? '<span class="selected-label">Selected</span>' : ""}</button>`;
    })
    .join(
      "",
    )}</div><p class="legendtext">Slot counts include multi-course sequences and advising checks. Colleges organize their requirements differently, so these counts measure different sets of requirements.</p></section>`;
}

export function collegeView(plan, preview) {
  const key = preview || plan.college;
  if (!key) return comparison(plan);
  const c = COLLEGES[key],
    areas = collegeAudit(plan, key),
    own = plan.college === key;
  const { matched, total } = collegeTotals(areas);
  return `<section class="ge-panel"><div class="ge-heading">${badge(key)}<div><p class="overline">${own ? "YOUR COLLEGE" : "COLLEGE PREVIEW"} · FIRST-YEAR ENTRY</p><h2>${esc(c.name)}</h2></div><div class="ge-actions"><button data-action="compare">Compare eight colleges</button>${own ? "" : `<button class="primary" data-use-college="${key}">Use this college</button>`}</div></div><p class="hint">${esc(c.notes)}</p><div class="ge-score"><strong>${matched} / ${total}</strong> GE slots matched <span class="progress"><i style="width:${(100 * matched) / total}%"></i></span></div>
  <p class="legendtext">Expand a requirement to see eligible courses in the library. Reserve a quarter when you still need to choose a course or confirm an advising rule.</p>
  <div class="ge-areas">${areas
    .map((a) => {
      const booked = plan.reservations
        .map((r, i) => ({ ...r, index: i }))
        .filter((r) => r.area === a.id && r.college === key);
      return `<details class="ge-area"><summary><span class="check ${a.hits.length === a.need ? "met" : ""}">${a.hits.length === a.need ? "✓" : "○"}</span><span>${esc(a.label)}</span><b>${a.hits.length} / ${a.need}</b></summary><div class="ge-body"><p>${esc(a.detail)}</p>${a.hits.length ? `<p class="matched">Matched · ${a.hits.join(", ")}</p>` : ""}${a.pending.length ? `<p class="note">Scheduled for advising review · ${a.pending.join(", ")}</p>` : ""}${a.options.length ? `<div class="pills">${a.options.map((id) => `<button data-id="${id}">${id}</button>`).join("")}</div>` : "<p class='hint'>Choose a route with the college’s advising guide.</p>"}${a.suggestions?.length ? `<p class="hint">Course ideas to confirm with advising</p><div class="pills">${a.suggestions.map((id) => `<button data-id="${id}">${id}</button>`).join("")}</div>` : ""}${booked.map((r) => `<button class="booked" data-booking="${r.index}">Reserved · ${termName(plan.start, r.term)}${r.note ? " · " + esc(r.note) : ""}</button>`).join("")}${own && booked.length + a.hits.length < a.need ? `<button class="reserve" data-reserve="${a.id}">＋ Reserve a quarter</button>` : ""}</div></details>`;
    })
    .join(
      "",
    )}</div><div class="sources"><a href="${esc(c.source)}" target="_blank" rel="noopener">Official ${esc(c.name)} requirements</a>${(
    c.sources || []
  )
    .filter((u) => u !== c.source)
    .map(
      (u) =>
        `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(sourceLabel(u))}</a>`,
    )
    .join("")}</div></section>`;
}
