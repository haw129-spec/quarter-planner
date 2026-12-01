import test from "node:test";
import assert from "node:assert/strict";
import { fullExample } from "../docs/app/examples.js";
import { COLLEGES, MAJORS, collegeAudit } from "../docs/app/programs.js";
import {
  audit,
  byId,
  conflicts,
  majorTargets,
  validPlan,
} from "../docs/app/model.js";

for (const major of Object.keys(MAJORS)) {
  for (const college of Object.keys(COLLEGES)) {
    test(`${major} + ${college} example schedules its major and GE courses`, () => {
      const plan = fullExample(major, college, 2028);
      assert.equal(plan.start, 2028);
      assert.ok(validPlan(plan));
      assert.deepEqual(
        Object.fromEntries(
          Object.entries(audit(plan)).map(([k, v]) => [k, v.units]),
        ),
        majorTargets(plan),
      );
      const assigned = [];
      for (const area of collegeAudit(plan)) {
        assert.equal(
          area.hits.length + area.pending.length,
          area.need,
          area.label,
        );
        assigned.push(...area.hits, ...area.pending);
      }
      assert.equal(new Set(assigned).size, assigned.length);
      const loads = Array(12).fill(0);
      for (const [id, q] of Object.entries(plan.entries)) {
        assert.ok(q >= 0);
        assert.deepEqual(conflicts(plan, id), [], id);
        loads[q] += byId.get(id).units;
      }
      assert.ok(
        Math.max(...loads) <= 18,
        `peak modeled load: ${Math.max(...loads)}`,
      );
    });
  }
}
