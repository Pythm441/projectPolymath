# Project Polymath

Scientia ad servitium. An antique-atlas learning platform: a prerequisite-driven skill graph across nine disciplines.

## Run
Open `index.html`, or serve the folder: `python -m http.server 8000`.

## Edit the curriculum
All nodes, prerequisites, XP and quarter text live in `curriculum.js`. Interface code is in `app.js` and `styles.css`.

## Put it on GitHub
```
git init
git add .
git commit -m "Project Polymath: Atlas, Quarters I-IV"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/project-polymath.git
git push -u origin main
```
GitHub Pages can host it directly (Settings, Pages, deploy from `main`).

## Status
Stages 1-3 built: Atlas, Quest Ledger, Workshop, Honours, Journal. Progress is saved in the browser (localStorage). Accounts, sync, a database and workload-aware scheduling are not built.
