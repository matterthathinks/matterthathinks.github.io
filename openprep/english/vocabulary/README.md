# Word Trainer

A root-based vocabulary course (44 sessions, 333 roots, 685 main words) with guided lessons, spaced-repetition review, reading pages, and three auto-built big tests.

| File | What it does |
| --- | --- |
| `index.html` | The page (links Fraunces & Inter fonts with preconnect) |
| `css/style.css` | All design: light/dark tokens, 4-size type scale (`13, 16, 20, 30`), layout |
| `js/app.js` | Parallel session loader (`Promise.all`), saved progress, synced light-default theme (`english.theme` & `wordTrainer.theme`), Home, Roots, Progress, Backup (`Copy`, `Restore`, `Download`, `Import file`), Back button to `../index.html` |
| `js/course.js` | Guided sessions (story, words, quick check, match, yes/no, recall, own sentences) |
| `js/review.js` | Spaced-repetition review and quizzes |
| `js/read.js` | Intermission reading pages, quizzes, starting test, and Big tests 1–3 |
| `data/sessions.js` | List of sessions loaded on the site (`1–17`, `19–37`, `39–46`) |
| `data/reading.js` | Chapter map, reading pages, starting test, and Big test definitions (`18, 38, 47`) |
| `data/session-01.js` … `session-46.js` | One file per session: new roots, main words, lessons, yes/no practice |

## Current content
- **Sessions on site:** 44 files (`1–17`, `19–37`, `39–46`). Sessions `18`, `38`, and `47` are generated automatically as **Big test 1**, **Big test 2**, and **Big test 3** from `data/reading.js`.
- **Totals:** 333 unique roots, 685 unique main words.
- **Loading:** `js/app.js` loads all session files in parallel via `Promise.all(...)`.
- **Theme:** defaults to **light** and reads/writes both `english.theme` and `wordTrainer.theme` so the theme stays synced with the rest of `/english/`.
- **Backup:** Copy, Restore, Download JSON, or Import file — accepts both single-site `wordTrainer.v1` backups and all-in-one `english.all` backups from `/english/index.html`.

## Put it online
Commit changes and push to `main`. GitHub Pages deploys from `main`, `/ (root)`.

## Add or edit a session
1. Create or edit `data/session-XX.js`, matching an existing file such as `session-33.js` (`title`, `intro`, `roots`, `words`, `lessons`, `yesNo`).
2. Add the session number to `SESSION_LIST` in `data/sessions.js`.
3. Update the word count in `../index.html` if you add new main words.

Keep quotes, commas and brackets exact — one missing comma stops that session from loading.
