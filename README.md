# Table Shot Planner

A camera-free pool practice tool. Place the cue ball and object ball, choose a pocket, and optionally add blockers. The diagram shows the intended cue-ball center at contact and estimates the cut angle. It withholds the line if a path is blocked or the layout is impossible.

## Run
Requires Python 3 to serve the files locally; no packages or account are needed.
```sh
python3 -m http.server 8000 --bind 127.0.0.1
```
Open http://127.0.0.1:8000/ in a browser. Set positions with the labeled fields or click/tap the diagram. This project has no runtime network calls, camera access, or tracking.

## Test
With Node.js (v24 used for verification), run `node --test` and `node --check ui.mjs`. See TESTING.md for verified scope.

## Limits
The tool models an idealized 100 × 50 in table, 2.25 in balls and straight-line paths. It does not model spin, collision throw, elevation, banks, cue speed, or real pocket acceptance. It is not Pocketline R6, a camera overlay, or a tested Meta Ray-Ban app.

## Provenance and release status
This separate prototype was implemented from general geometric rules, without copying Pocketline R6 or its upstream files. It ships no private clips, reference photos, third-party fonts, images, SDKs, packages or other assets. The display uses browser-native SVG, HTML and CSS. It was made with AI assistance; no human-only authorship claim is made. The included [MIT license](LICENSE) applies to this separate project. This copy is private; no public release has been made. Do not present this private prototype as an existing public project or claim users, adoption or contributor activity it has not earned.
