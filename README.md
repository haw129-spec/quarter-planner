# Quarterline

A quarter planner for students pursuing UC San Diego’s Data Science B.S. Move courses between quarters to see prerequisite conflicts and track the six parts of the 112-unit major. This DSC 190 final project runs entirely in the browser and stores plans on the device.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory docs`. Open `http://localhost:8000/app/` for the planner or `http://localhost:8000/` for the illustrated project guide.

## Academic scope

The planner uses the 2026–27 catalog. The course library includes the required sequences, core alternatives, and a selection of approved electives and supporting courses. The audit projects major coverage from the courses entered. Students should confirm grades, transfer equivalencies, placement, offerings, college requirements, and university graduation requirements with their degree audit and advisor.

- [UCSD Data Science B.S. requirements](https://catalog.ucsd.edu/curric/DSC-ug.html)
- [UCSD Data Science course descriptions](https://catalog.ucsd.edu/courses/DSC.html)
- [HDSI major requirements and domain sequences](https://datascience.ucsd.edu/current-students/major-requirements/)

## Live project

[Open the planner](https://haw129-spec.github.io/quarter-planner/app/) or [read the illustrated project guide](https://haw129-spec.github.io/quarter-planner/). No login is required.

## Try it

Move DSC 20 onto DSC 10's fall quarter. The board names the missing earlier prerequisite. Choose Undo or move DSC 20 back to winter. Under Plan settings, load the full example to inspect a four-year major plan. In Requirements, expand Subject domain to see which two-course sequences are covered.

## Development

The static app lives in `docs/app/`. Course records and enrollment notes are in `catalog.js`, the major audit and term rules are in `model.js`, and `app.js` connects them to the board. The guide and screenshots are published from `docs/` on the main branch. Run the model regression checks with `node --test` (Node 20 or newer).
