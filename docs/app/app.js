import {
  COURSES,
  MAJORS,
  COLLEGES,
  majorFor,
  collegeAudit,
  collegeAreas,
  collegeTotals,
  capstoneRestricted,
} from "./programs.js";
import { esc as escape, collegeView, comparison } from "./college-view.js";
import {
  byId,
  GROUPS,
  majorTargets,
  majorOptions,
  sample,
  validPlan,
  audit,
  conflicts,
  termName,
  yearTerms,
  planTerms,
} from "./model.js";
import { fullExample } from "./examples.js";
import { drawTerrain, trailStops } from "./terrain.js";

const $ = (s) => document.querySelector(s);
const colors = {
  Foundations: "foundation",
  Mathematics: "math",
  Domain: "domain",
  Core: "core",
  Capstone: "cap",
  Electives: "elect",
  Supporting: "support",
  "College GE": "college-course",
  "Major courses": "core",
};
const groupNames = {
  Foundations: "Data science foundations",
  Mathematics: "Mathematics",
  Domain: "Subject domain",
  Core: "Upper-division core",
  Capstone: "Senior project",
  Electives: "Upper-division electives",
  Supporting: "Supporting courses",
  "College GE": "College GE",
  "Major courses": "Major courses",
};
const paths = {
  fall: '<path d="M19 4c-1 6 3 14-7 15-5 1-8-4-6-8 2-4 8-4 13-7Z"/><path d="m4 21 11-11"/>',
  winter:
    '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/>',
  spring:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  sliders:
    '<path d="M3 7h7m4 0h7M3 17h11m4 0h3"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',
};
const icon = (n) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
  paths[n] +
  "</svg>";
const key = "quarterline.plan.v1";
let plan = sample(),
  view = "board",
  year = 0,
  query = "",
  filter = "My program",
  previewCollege = "",
  comparing = false,
  target = null,
  undo = null,
  timer,
  storageWarning = "";
try {
  const raw = localStorage.getItem(key);
  if (raw) {
    const p = JSON.parse(raw);
    if (validPlan(p))
      plan = { major: "dsc", college: "", reservations: [], ...p };
    else
      storageWarning =
        "Saved data could not be loaded. A starter plan is displayed.";
  }
} catch {
  storageWarning =
    "Browser storage is unavailable or unreadable. Keep this tab open to retain edits.";
}
const term = (q) => termName(plan.start, q);
const entriesAt = (q) =>
  Object.keys(plan.entries).filter((id) => plan.entries[id] === q);
function toast(message, canUndo = false) {
  clearTimeout(timer);
  $("#notice").innerHTML =
    escape(message) +
    (canUndo ? ' <button data-action="undo">Undo</button>' : "");
  timer = setTimeout(() => $("#notice").replaceChildren(), 7000);
}
function save(message) {
  try {
    localStorage.setItem(key, JSON.stringify(plan));
    storageWarning = "";
  } catch {
    storageWarning =
      "Browser storage is unavailable. Changes will last for this session.";
  }
  render();
  toast(storageWarning || message, Boolean(undo));
}
function move(id, q) {
  if (!byId.has(id) || plan.entries[id] === q) return;
  undo = structuredClone(plan);
  if (q === null) delete plan.entries[id];
  else plan.entries[id] = q;
  if (q >= 0 && q !== null) year = Math.floor(q / 3);
  save(q === null ? id + " removed." : id + " moved to " + term(q) + ".");
}
function card(id, library = false, ge = "") {
  const c = byId.get(id),
    bad = conflicts(plan, id).length;
  return `<button draggable="true" class="course ${colors[c.group]} ${bad ? "has-warning" : ""}" data-id="${id}" aria-label="${escape(id + ", " + c.title + (ge ? ", " + ge : "") + (bad ? ", prerequisite conflict" : ""))}"><span class="cardhead"><span class="tag">${id}</span>${library ? '<span class="units">' + c.units + " units</span>" : '<span class="grip" aria-hidden="true"></span>'}</span><span class="ctitle">${escape(c.title)}</span>${library ? "" : '<span class="units">' + c.units + " units</span>"}${ge ? `<span class="ge-mark">${ge}</span>` : ""}${bad ? '<span class="warning">△ Check prerequisites</span>' : ""}</button>`;
}
function scopes() {
  const major = majorOptions(plan);
  const ge = new Set(collegeAreas(plan.college).flatMap((a) => a.options));
  return { major, ge };
}
function filtered() {
  const compact = (text) => text.toLowerCase().replace(/[\s-]/g, "");
  const needle = compact(query);
  const { major, ge } = scopes();
  return COURSES.filter((c) => {
    if (Object.hasOwn(plan.entries, c.id)) return false;
    const fits =
      filter === "Entire library" ||
      (filter === "My program" && (major.has(c.id) || ge.has(c.id))) ||
      (filter === "Major courses" && major.has(c.id)) ||
      (filter === "College GE" && ge.has(c.id));
    return (
      fits &&
      [c.id, c.title, ...c.aliases].some((s) => compact(s).includes(needle))
    );
  }).sort(
    (a, b) =>
      Number(major.has(b.id) && ge.has(b.id)) -
      Number(major.has(a.id) && ge.has(a.id)),
  );
}
function library() {
  return `<aside class="library"><div class="libtitle"><h2>Course library</h2><span class="count" id="count"></span></div><p class="hint">Drag a course or select it to place it.</p><input id="search" aria-label="Search available courses" type="search" placeholder="Search code or title…" value="${escape(query)}"><select id="filter" aria-label="Filter course group">${["My program", "Major courses", "College GE", "Entire library"].map((g) => `<option ${filter === g ? "selected" : ""}>${g}</option>`).join("")}</select><div class="liblist" id="list"></div></aside>`;
}
function updateLibrary() {
  if (!$("#list")) return;
  const available = filtered();
  $("#count").textContent = available.length;
  $("#list").innerHTML =
    available.map((c) => card(c.id, true)).join("") ||
    '<p class="hint">No available courses match this search.</p>';
}
function metrics(result, bad) {
  const units = Object.values(result).reduce((n, r) => n + r.units, 0);
  const maximum = Object.values(majorTargets(plan)).reduce((n, v) => n + v, 0);
  const areas = collegeAudit(plan);
  const ge = collegeTotals(areas);
  const pending = areas.reduce((sum, a) => sum + a.pending.length, 0);
  const cells = [
    [
      "Major units covered",
      units +
        ' <span class="small">/ ' +
        maximum +
        '</span><span class="progress"><i style="width:' +
        (units / maximum) * 100 +
        '%"></i></span>',
    ],
    [
      "College GE slots matched",
      plan.college
        ? ge.matched +
          ' <span class="small">/ ' +
          ge.total +
          "</span>" +
          (pending ? ` <span class="small">· ${pending} to confirm</span>` : "")
        : '<button class="textlink" data-action="explore">Choose a college</button>',
    ],
    ["Prerequisite conflicts", String(bad.length)],
    ["Planning through", term(planTerms(plan).at(-1))],
  ];
  $("#metrics").innerHTML = cells
    .map(
      ([label, value]) =>
        `<div class="metric"><small>${label}</small><strong>${value}</strong></div>`,
    )
    .join("");
}
function alerts(bad) {
  if (!bad.length)
    return '<div class="alerts">✓ &nbsp; No course-order conflicts in this plan.</div>';
  return `<details class="alerts" open><summary>${bad.length} course${bad.length === 1 ? "" : "s"} to review</summary><ul>${bad
    .map(
      (id) =>
        `<li><button data-id="${id}">${id}</button> in ${term(plan.entries[id])} needs ${conflicts(
          plan,
          id,
        )
          .map((g) => g.join(" or "))
          .join(" and ")} in an earlier quarter.</li>`,
    )
    .join("")}</ul></details>`;
}
function board(bad) {
  const geStatus = new Map();
  for (const area of collegeAudit(plan)) {
    for (const id of area.hits) geStatus.set(id, "College GE");
    for (const id of area.pending)
      geStatus.set(id, "GE · confirm with advising");
  }
  const summerUsed = [
    ...Object.values(plan.entries),
    ...plan.reservations.map((r) => r.term),
  ].some((q) => !Number.isInteger(q));
  const quarters = yearTerms(year, plan.summer)
    .map((q, i) => {
      const ids = entriesAt(q),
        units = ids.reduce((n, id) => n + byId.get(id).units, 0);
      const bookings = plan.reservations
        .map((r, index) => ({ ...r, index }))
        .filter((r) => r.term === q && r.college === plan.college);
      return `<section class="quarter" data-drop="${q}" aria-label="${term(q)}"><div class="qtop"><h3 class="qtitle">${icon(["fall", "winter", "spring", "spring", "spring"][i])}${term(q)}</h3><p class="qmeta">${units} units · ${ids.length} course${ids.length === 1 ? "" : "s"}</p></div>${ids.map((id) => card(id, false, geStatus.get(id))).join("")}${bookings.map((r) => `<button class="ge-card" data-booking="${r.index}"><small>RESERVED GE SLOT</small><strong>${escape(collegeAreas(r.college).find((a) => a.id === r.area)?.label || r.area)}</strong>${r.note ? `<span>${escape(r.note)}</span>` : ""}</button>`).join("")}<button class="drop" data-pick="${q}">＋ Add course</button></section>`;
    })
    .join("");
  return `<div class="workspace-grid"><section><div class="heading"><h2>Quarter board</h2><button class="option" data-action="settings">${icon("sliders")} Plan settings</button></div><div class="yearbar"><div class="seg" aria-label="Academic year">${Array.from({ length: plan.years }, (_, i) => `<button data-year="${i}" aria-pressed="${i === year}" class="${i === year ? "selected" : ""}">Year ${i + 1}</button>`).join("")}</div><span class="range">${plan.start + year}–${plan.start + year + 1}</span></div><div class="summer-control"><label><input id="summer-toggle" type="checkbox" ${plan.summer ? "checked" : ""} ${summerUsed ? "disabled" : ""}> Include summer sessions</label>${plan.summer?'<a href="https://summersession.ucsd.edu/" target="_blank" rel="noopener">Check summer offerings</a>':""}${summerUsed ? "<small>Move summer courses and reservations to hide these terms.</small>" : ""}</div><div class="quarters">${quarters}</div>${alerts(bad)}<p class="legendtext">Open a course to see prerequisites, placement rules, and enrollment notes.</p></section>${library()}</div>`;
}
function requirements(result) {
  const major = majorFor(plan),
    limits = majorTargets(plan);
  const groups =
    major.groups || GROUPS.map((key) => ({ key, label: groupNames[key] }));
  return `<section class="audit"><p class="overline">MAJOR AUDIT</p><h2>${escape(major.name)}</h2><p class="hint">Projected coverage includes prior credit and scheduled courses. Review course-order conflicts on the quarter board.</p>${groups
    .map(({ key: g, label }) => {
      const r = result[g];
      let items = r.items
        .map(
          (i) =>
            `<li>${i.hit ? "✓" : "○"} &nbsp;${escape(i.label)}${i.hit && i.hit !== i.label ? " · " + i.hit : ""}</li>`,
        )
        .join("");
      if (r.sequences)
        items = r.sequences
          .map(
            (s) =>
              `<li>${s.units === 8 ? "✓" : "○"} &nbsp;${s.name} · ${s.items.map((i) => i.label).join(" + ")} (${s.units}/8)</li>`,
          )
          .join("");
      if (g === "Electives" && !items)
        items = "<li>Choose approved electives from the course library.</li>";
      return `<details><summary>${escape(label)} <span>${r.units} / ${limits[g]} units</span></summary><ul>${items}</ul>${r.sequences ? '<p class="hint">Both courses must come from one sequence. The total uses your furthest-along sequence.</p>' : ""}</details>`;
    })
    .join(
      "",
    )}<p class="legendtext">${escape(major.notes)} Confirm placement, petitions, grades, and quarter offerings with your degree audit and advisor. <a href="${escape(major.source)}">Official major requirements</a></p></section>`;
}
function prior() {
  const ids = entriesAt(-1);
  return `<div class="workspace-grid"><section class="credit workspacechild"><h2>Prior credit</h2><p class="hint">Add courses already passed or officially awarded as UCSD equivalents. These can satisfy prerequisites from the first planned quarter.</p><div class="creditzone" data-drop="-1">${ids.length ? '<div class="creditcards">' + ids.map((id) => card(id)).join("") + "</div>" : '<p class="muted">No prior courses recorded.</p>'}<button class="drop" data-pick="-1">＋ Add prior course</button></div></section>${library()}</div>`;
}
function render() {
  if (year >= plan.years) year = plan.years - 1;
  const r = audit(plan),
    bad = Object.keys(plan.entries).filter((id) => conflicts(plan, id).length);
  metrics(r, bad);
  if ($("#terrain").dataset.years !== String(plan.years))
    $("#terrain").dataset.years = String(plan.years);
  $("#trail").innerHTML = trailStops(plan.years)
    .map(
      ([x, y], i) =>
        `<button data-year="${i}" aria-label="Jump to year ${i + 1}" aria-pressed="${i === year}" style="left:${100 * x}%;top:${100 * y}%">Y${i + 1}</button>`,
    )
    .join("");
  $("#major").innerHTML = Object.entries(MAJORS)
    .map(([id, m]) => `<option value="${id}">${escape(m.name)}</option>`)
    .join("");
  $("#major").value = plan.major;
  $("#college").innerHTML =
    '<option value="">Select your college</option>' +
    Object.entries(COLLEGES)
      .map(([id, c]) => `<option value="${id}">${escape(c.name)}</option>`)
      .join("");
  $("#college").value = plan.college;
  document
    .querySelectorAll("[data-view]")
    .forEach((b) =>
      b.setAttribute(
        "aria-current",
        b.dataset.view === view ? "page" : "false",
      ),
    );
  $("#workspace").innerHTML =
    (storageWarning
      ? '<p class="note">' + escape(storageWarning) + "</p>"
      : "") +
    (view === "board"
      ? board(bad)
      : view === "audit"
        ? requirements(r)
        : view === "college"
          ? comparing
            ? comparison(plan)
            : collegeView(plan, previewCollege)
          : prior());
  updateLibrary();
}
const dialog = $("#dialog");
function openDialog(html) {
  $("#dialog-body").innerHTML =
    '<button class="close" aria-label="Close dialog" data-action="close">×</button>' +
    html;
  dialog.setAttribute(
    "aria-label",
    $("#dialog-body h2")?.textContent || "Course details",
  );
  if (!dialog.open) dialog.showModal();
}
function courseDialog(id, preselect = null) {
  const c = byId.get(id);
  const current = plan.entries[id];
  let choice = preselect ?? current ?? (view === "credit" ? -1 : year * 3);
  const { major, ge } = scopes();
  const fits = [
    major.has(id) ? majorFor(plan).name : "",
    ge.has(id) ? COLLEGES[plan.college].name + " GE option" : "",
  ].filter(Boolean);
  openDialog(
    `<span class="tag ${colors[c.group]}">${id}</span><h2>${escape(c.title)}</h2><p class="muted">${escape(groupNames[c.group] || c.group)} · ${c.units} units</p>${fits.length ? `<p class="fit">${fits.map(escape).join(" · ")}</p>` : ""}${c.aliases.length ? "<p>Also listed as " + c.aliases.join(", ") + ".</p>" : ""}<p><b>Earlier coursework</b><br>${c.requires.length ? c.requires.map((g) => escape(g.join(" or "))).join("<br>") : "No course sequence checked."}</p>${capstoneRestricted(plan, id) ? '<p class="note">UCSD restricts this capstone to Data Science majors. Under your selected major, only prior credit can contribute to college GE coverage.</p>' : ""}${c.minimumPrior ? `<p>Also complete ${c.minimumPrior.count} of ${c.minimumPrior.options.join(", ")} in earlier quarters.</p>` : ""}${c.review ? '<p class="note">' + escape(c.review) + "</p>" : ""}<label for="destination">Place in</label><select class="field" id="destination">${[
      -1,
      ...planTerms(plan),
    ]
      .map(
        (q) =>
          `<option value="${q}" ${q === choice ? "selected" : ""}>${term(q)}</option>`,
      )
      .join(
        "",
      )}</select><div class="btns"><button class="primary" data-place="${id}">${current === undefined ? "Add to plan" : "Save placement"}</button>${current !== undefined ? '<button class="danger" data-remove="' + id + '">Remove course</button>' : ""}</div>`,
  );
}
function picker(q) {
  target = q;
  openDialog(
    `<h2>Add to ${term(q)}</h2><input class="field" id="picksearch" type="search" placeholder="Search code or title…" aria-label="Search courses to add"><div class="liblist" id="picklist"></div>`,
  );
  fillPicker("");
  $("#picksearch").focus();
}
function fillPicker(s) {
  const needle = s.toLowerCase().replace(/\s/g, "");
  const list = COURSES.filter(
    (c) =>
      !Object.hasOwn(plan.entries, c.id) &&
      [c.id, c.title, ...c.aliases].some((v) =>
        v.toLowerCase().replace(/\s/g, "").includes(needle),
      ),
  );
  $("#picklist").innerHTML =
    list.map((c) => card(c.id, true)).join("") ||
    '<p class="hint">No available courses match.</p>';
}
function changeProfile(field, value) {
  if (plan[field] === value) {
    comparing = false;
    previewCollege = "";
    render();
    return;
  }
  if (field === "major") {
    loadExample(plan.college || "sixth", value, !plan.college);
    return;
  }
  undo = structuredClone(plan);
  plan.college = value;
  previewCollege = "";
  comparing = false;
  filter = "My program";
  save(value ? `College GE audit updated for ${COLLEGES[value].name}.` : "Showing major requirements only.");
}
function reserveDialog(areaId, index = null) {
  const r = index === null ? null : plan.reservations[index],
    college = r?.college || plan.college;
  const area = collegeAreas(college).find((a) => a.id === areaId);
  const options = planTerms(plan)
    .map(
      (q) =>
        `<option value="${q}" ${q === (r?.term ?? year * 3) ? "selected" : ""}>${term(q)}</option>`,
    )
    .join("");
  openDialog(
    `<h2>Reserve a GE slot</h2><p>${escape(COLLEGES[college].name)} · ${escape(area?.label || areaId)}</p><p class="hint">This reminder holds space on your board. Add an approved course to earn a match.</p><form id="booking-form" data-college="${college}" data-area="${areaId}" data-index="${index ?? ""}"><label for="reserve-term">Quarter</label><select id="reserve-term" class="field">${options}</select><label for="reserve-note">Course or reminder (optional)</label><input class="field" maxlength="140" id="reserve-note" value="${escape(r?.note || "")}"><div class="btns"><button class="primary">Save reservation</button>${r ? `<button type="button" data-delete-booking="${index}">Remove reservation</button>` : ""}</div></form>`,
  );
}
function loadExample(college, major = plan.major, defaultCollege = false) {
  const example = fullExample(major, college, plan.start, plan.summer);
  undo = structuredClone(plan);
  plan = example;
  filter = "My program";
  query = "";
  year = 0;
  view = "board";
  previewCollege = "";
  comparing = false;
  if (dialog.open) dialog.close();
  save(
    `${majorFor(plan).name} example loaded with ${COLLEGES[college].name} GEs.` +
      (defaultCollege ? " Sixth is the example college because none was selected." : ""),
  );
}
function settings() {
  openDialog(
    `<h2>Plan settings</h2><form id="settings"><label for="start">First fall quarter</label><input class="field" id="start" type="number" min="2000" max="2100" value="${plan.start}" required><label for="length">Academic years</label><input class="field" id="length" type="number" min="1" max="8" value="${plan.years}" required><p class="hint">Changing the start year shifts all planned quarters together.</p><button class="primary">Save settings</button></form><div class="sep"><h3>Clear this plan</h3><p class="hint">Remove courses and GE reservations from this board. You can undo this change.</p><div class="btns"><button data-action="empty">Start empty</button></div></div>`,
  );
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.preview) {
    previewCollege = d.preview;
    comparing = false;
    render();
    $("#workspace").scrollIntoView({ block: "start" });
    return;
  }
  if (d.useCollege) {
    changeProfile("college", d.useCollege);
    return;
  }
  if (d.reserve) {
    reserveDialog(d.reserve);
    return;
  }
  if (d.booking !== undefined) {
    const i = Number(d.booking);
    reserveDialog(plan.reservations[i].area, i);
    return;
  }
  if (d.deleteBooking !== undefined) {
    undo = structuredClone(plan);
    plan.reservations.splice(Number(d.deleteBooking), 1);
    dialog.close();
    save("Reservation removed.");
    return;
  }
  if (d.view) {
    view = d.view;
    render();
    return;
  }
  if (d.year !== undefined) {
    view = "board";
    year = Number(d.year);
    render();
    return;
  }
  if (d.pick !== undefined) {
    picker(Number(d.pick));
    return;
  }
  if (d.id) {
    courseDialog(d.id, b.closest("#picklist") ? target : null);
    return;
  }
  if (d.place) {
    const q = Number($("#destination").value);
    dialog.close();
    move(d.place, q);
    return;
  }
  if (d.remove) {
    dialog.close();
    move(d.remove, null);
    return;
  }
  switch (d.action) {
    case "explore":
    case "compare":
      view = "college";
      comparing = true;
      previewCollege = "";
      render();
      $("#workspace").scrollIntoView({ block: "start" });
      break;
    case "settings":
      settings();
      break;
    case "close":
      dialog.close();
      break;
    case "undo":
      if (undo) {
        plan = undo;
        undo = null;
        save("Previous plan restored.");
      }
      break;
    case "example":
      if (plan.college) loadExample(plan.college);
      else
        openDialog(
          `<h2>Choose a college for your example</h2><p>Your four-year ${escape(majorFor(plan).name)} example will include this college’s first-year GEs.</p><form id="example-form"><label for="example-college">Undergraduate college</label><select id="example-college" class="field" required><option value="">Select a college</option>${Object.entries(
            COLLEGES,
          )
            .map(
              ([key, c]) => `<option value="${key}">${escape(c.name)}</option>`,
            )
            .join(
              "",
            )}</select><div class="btns"><button class="primary">Load full example</button></div></form>`,
        );
      break;
    case "empty":
      undo = structuredClone(plan);
      plan = { ...plan, entries: {}, reservations: [] };
      year = 0;
      dialog.close();
      save("Plan cleared.");
      break;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "search") {
    query = e.target.value;
    updateLibrary();
  }
  if (e.target.id === "picksearch") fillPicker(e.target.value);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "summer-toggle") {
    undo = structuredClone(plan);
    plan.summer = e.target.checked;
    save(plan.summer ? "Summer sessions added." : "Summer sessions hidden.");
    return;
  }
  if (["major", "college"].includes(e.target.id))
    changeProfile(e.target.id, e.target.value);
  if (e.target.id === "filter") {
    filter = e.target.value;
    updateLibrary();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "example-form") {
    e.preventDefault();
    loadExample($("#example-college").value);
    return;
  }
  if (e.target.id === "booking-form") {
    e.preventDefault();
    const f = e.target;
    const r = {
      college: f.dataset.college,
      area: f.dataset.area,
      term: Number($("#reserve-term").value),
      note: $("#reserve-note").value.trim(),
    };
    undo = structuredClone(plan);
    if (f.dataset.index === "") plan.reservations.push(r);
    else plan.reservations[Number(f.dataset.index)] = r;
    dialog.close();
    save("GE time reserved in " + term(r.term) + ".");
    return;
  }
  if (e.target.id !== "settings") return;
  e.preventDefault();
  const years = Number($("#length").value);
  if (
    [
      ...Object.values(plan.entries),
      ...plan.reservations.map((r) => r.term),
    ].some((q) => q >= years * 3)
  ) {
    $("#length").setCustomValidity(
      "Move courses or GE reservations out of later years before shortening the plan.",
    );
    $("#length").reportValidity();
    $("#length").setCustomValidity("");
    return;
  }
  undo = structuredClone(plan);
  plan = { ...plan, start: Number($("#start").value), years };
  dialog.close();
  save("Plan settings updated.");
});
let dragging = null;
document.addEventListener("dragstart", (e) => {
  const c = e.target.closest("[draggable][data-id]");
  if (!c) return;
  dragging = c.dataset.id;
  e.dataTransfer.setData("text/plain", dragging);
  e.dataTransfer.effectAllowed = "move";
});
document.addEventListener("dragover", (e) => {
  const zone = e.target.closest("[data-drop]");
  if (dragging && zone) {
    e.preventDefault();
    zone.classList.add("over");
    e.dataTransfer.dropEffect = "move";
  }
});
document.addEventListener("dragleave", (e) => {
  const zone = e.target.closest("[data-drop]");
  if (zone && !zone.contains(e.relatedTarget)) zone.classList.remove("over");
});
document.addEventListener("dragend", () => {
  dragging = null;
  document.querySelectorAll(".over").forEach((e) => e.classList.remove("over"));
});
document.addEventListener("drop", (e) => {
  const zone = e.target.closest("[data-drop]");
  if (!zone || !dragging) return;
  e.preventDefault();
  zone.classList.remove("over");
  move(dragging, Number(zone.dataset.drop));
  dragging = null;
});
render();
drawTerrain($("#terrain"));
