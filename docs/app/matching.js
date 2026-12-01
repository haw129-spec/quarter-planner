// Maximum flow lets an eligible course move to another area when a later
// course needs its first slot. A department gate enforces breadth where required.
export function matchCourses(areas, courseIds) {
  const graph = new Map();
  function edge(from, to, capacity) {
    if (!graph.has(from)) graph.set(from, []);
    if (!graph.has(to)) graph.set(to, []);
    const forward = { to, spare: capacity };
    const reverse = { to: from, spare: 0, back: forward };
    forward.back = reverse;
    graph.get(from).push(forward);
    graph.get(to).push(reverse);
    return forward;
  }
  const assignments = [];
  for (const id of courseIds) edge("start", "course:" + id, 1);
  for (const area of areas) {
    const areaNode = "area:" + area.id;
    edge(areaNode, "end", area.need);
    const gates = new Set();
    for (const id of area.options) {
      if (!courseIds.has(id)) continue;
      let target = areaNode;
      if (area.distinctDepartments) {
        target += ":" + id.split(" ")[0];
        if (!gates.has(target)) edge(target, areaNode, 1);
        gates.add(target);
      }
      assignments.push({
        areaId: area.id,
        id,
        path: edge("course:" + id, target, 1),
      });
    }
  }
  function augment(node, seen) {
    if (node === "end") return true;
    seen.add(node);
    for (const path of graph.get(node) || []) {
      if (path.spare && !seen.has(path.to) && augment(path.to, seen)) {
        path.spare--;
        path.back.spare++;
        return true;
      }
    }
    return false;
  }
  while (augment("start", new Set())) {
    /* fill one additional slot */
  }
  const hits = new Map(areas.map((a) => [a.id, []]));
  for (const { areaId, id, path } of assignments) {
    if (!path.spare) hits.get(areaId).push(id);
  }
  return hits;
}
