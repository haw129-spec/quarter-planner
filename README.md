# Quarterline

Plan UC San Diego’s Data Science B.S., Business Data Science B.S., Economics B.A., or Business Economics B.S. on a drag-and-drop quarter board. Preview the same schedule against all eight undergraduate colleges, track first-year GE matches, and reserve time for courses that need advising. This DSC 190 final project runs entirely in the browser and stores plans on the device.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory docs`. Open `http://localhost:8000/app/` for the planner or `http://localhost:8000/` for the illustrated project guide.

## Academic scope

The planner models the 2026–27 Data Science B.S. (112 major units), Business Data Science B.S. (96), Economics B.A. (68), and Business Economics B.S. (88 on the MGT 45 route). Each major has a full example. All eight colleges have first-year GE profiles with official sources, named writing sequences, and selected breadth courses. College-specific matching honors course counts and department restrictions where applicable. Tentative reservations carry zero credit. Individual advising covers transfer-entry rules, placement, petitions, and university-wide graduation eligibility.

- [UCSD college curricula](https://catalog.ucsd.edu/undergraduate/colleges/)
- [Business Data Science B.S.](https://datascience.ucsd.edu/current-students/business-major-requirements/)
- [Economics B.A.](https://economics.ucsd.edu/undergraduate-program/major-minor-requirements/economics-major-ba.html)
- [UCSD Data Science B.S. requirements](https://catalog.ucsd.edu/curric/DSC-ug.html)
- [UCSD Data Science course descriptions](https://catalog.ucsd.edu/courses/DSC.html)
- [HDSI major requirements and domain sequences](https://datascience.ucsd.edu/current-students/major-requirements/)

## Live project

[Open the planner](https://haw129-spec.github.io/quarter-planner/app/) or [read the illustrated project guide](https://haw129-spec.github.io/quarter-planner/). No login is required.

## Try it

Turn on **Include summer sessions** above the board to place courses or GE reservations in Summer Session I or II. Check offerings in the [UCSD Summer Session schedule](https://summersession.ucsd.edu/).

Move DSC 20 onto DSC 10's fall quarter. The board names the missing earlier prerequisite. Choose Undo or move DSC 20 back to winter. Choose a college and select **Load full example** beside the program selectors to schedule major coursework and first-year college GEs together. The board marks courses requiring advising confirmation, and Undo restores the previous plan. Open College GE to preview what your courses cover at Sixth and Seventh. Changing the major automatically loads its full example with the selected college, starting year, and summer setting. Sixth College is the sample college when none is selected. Use Undo to restore the previous board.

## Development

The static app lives in `docs/app/`. Course data and sources live in `catalog.js`, `majors.js`, and the two `colleges-*.js` files. The major audit and term rules are in `model.js`. The slot matcher in `matching.js` assigns distinct eligible courses, with optional per-department limits. `app.js` connects the model to the board. The guide and screenshots are published from `docs/` on the main branch. Run the model regression checks with `node --test` (Node 20 or newer).
