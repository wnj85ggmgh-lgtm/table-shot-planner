# Testing
Verified on the cloud with Node.js v24.24.0 and Python 3.12.16.
- 12 Node tests passed, covering straight and mirrored cut shots, tangency and both lanes, unrelated blockers, backwards shots, inaccessible contact points, overlapping balls, malformed input and varied legal layouts.
- `node --check ui.mjs` passed.
- Local HTTP smoke check verified that the HTML, stylesheet, and both JavaScript modules are served successfully with the expected types.
- Cloud Chromium interactive smoke tests passed at 1280 × 800 and 390 × 844: no horizontal overflow, valid straight shot, block and undo, invalid input, reset, keyboard selection, and pointer placement. No page JavaScript errors. Mobile-sized viewport only, not an iPhone test.
- Real-table accuracy and Meta glasses have not been tested. There is no camera workflow in this version.
