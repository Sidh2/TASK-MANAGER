# The Daily Ledger — Task Manager

A clean, responsive Task Manager web app styled like a paper ledger — add tasks, mark them done with a stamped "CLOSED" mark, filter by status, and delete entries, all with no page reloads.

**Live demo:** _add your hosted URL here after deploying_

## Project description

The Daily Ledger lets you track daily tasks in a simple, focused interface:

- Add a new task from the entry field at the top
- Mark any task complete with the checkbox (it gets a strikethrough and a "CLOSED" stamp)
- Filter the list by **all**, **open**, or **closed**
- Delete a single task, or clear every closed task at once
- Task count updates live, and everything is saved to the browser's `localStorage` so your list survives a page refresh

## Technologies used

- **HTML5** — semantic markup (`index.html`)
- **CSS3** — custom properties, flexbox, responsive layout, no frameworks (`style.css`)
- **JavaScript (ES6+)** — DOM manipulation, event listeners, `localStorage` persistence, no libraries (`script.js`)
- Google Fonts (`Special Elite`, `Inter`) loaded via CDN link

No build tools, frameworks, or dependencies are required.

## Project structure

```
task-manager/
├── index.html   # markup
├── style.css    # all styling (no inline CSS)
├── script.js    # all logic (no inline JS)
└── README.md
```

## Steps to run the project

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser — no server or build step needed.

That's it — no `npm install`, no build command.

## Deploy

### GitHub Pages
1. Push this folder to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select the `main` branch and `/ (root)` folder.
4. Save — your site will be live at `https://<username>.github.io/<repo-name>/`.

### Netlify / Vercel
1. Create a new project and import the GitHub repository.
2. Leave the build command empty and set the publish/output directory to the repo root.
3. Deploy.

## Submission checklist

- [ ] Push code to a public GitHub repository (with `index.html`, `style.css`, `script.js` as separate files)
- [ ] Deploy via GitHub Pages / Netlify / Vercel
- [ ] Submit the GitHub repository link
- [ ] Submit the live hosted URL
