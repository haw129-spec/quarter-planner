import test from "node:test";
import assert from "node:assert/strict";
import {
  sample,
  validPlan,
  termName,
  yearTerms,
  conflicts,
} from "../docs/app/model.js";
import { fullExample } from "../docs/app/examples.js";
import { MAJORS, COLLEGES } from "../docs/app/programs.js";
test("summer order, saved plans and reservations", () => {
  const [fall, winter, spring, first, second] = yearTerms(0, true);
  assert.deepEqual([fall, winter, spring], yearTerms(0));
  assert.equal(termName(2026, first), "Summer Session I 2027");
  assert.equal(termName(2026, second), "Summer Session II 2027");
  const p = {
    ...sample(),
    summer: true,
    entries: { "DSC 10": first, "DSC 20": second, "DSC 30": 3 },
    reservations: [
      { college: "erc", area: "region", term: second, note: "Summer" },
    ],
  };
  assert.ok(validPlan(JSON.parse(JSON.stringify(p))));
  assert.ok(!validPlan({ ...p, summer: false }));
  for (const id of Object.keys(p.entries))
    assert.deepEqual(conflicts(p, id), []);
  p.entries["DSC 10"] = second;
  assert.ok(conflicts(p, "DSC 20").length);
});
test("summer examples retain valid chronological schedules for every supported profile", () => {
  for (const major of Object.keys(MAJORS))
    for (const college of Object.keys(COLLEGES)) {
      const p = fullExample(major, college, 2026, true);
      assert.ok(validPlan(p));
      for (const id of Object.keys(p.entries))
        assert.deepEqual(
          conflicts(p, id),
          [],
          major + " " + college + " " + id,
        );
    }
});
test("Business Economics accounting accepts the complete alternative pair once", async () => {
  const { audit, majorOptions } = await import("../docs/app/model.js");
  const p = { ...sample(), major: "busecon", entries: { "MGT 4": 0 } };
  assert.ok(majorOptions(p).has("MGT 5"));
  assert.equal(audit(p).buseconAccounting.units, 0);
  p.entries["MGT 5"] = 1;
  assert.equal(audit(p).buseconAccounting.units, 4);
  p.entries["MGT 45"] = 2;
  assert.equal(audit(p).buseconAccounting.units, 4);
});
