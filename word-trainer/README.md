# Word Trainer

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | All design: colours, sizes, layout |
| `js/app.js` | Saved progress, dark mode, Home, Roots, Progress |
| `js/course.js` | Guided sessions |
| `js/review.js` | Review and quizzes |
| `data/sessions.js` | List of sessions on the site |
| `data/session-01.js` … | One file per session: words, roots, lessons, practice |

## Put it online
Create each file on GitHub with **Add file → Create new file**. Type the full path (for example `css/style.css`) as the name, paste, commit.
Then Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Add a session
1. Create `data/session-04.js`, using `session-03.js` as the pattern.
2. In `data/sessions.js`, change the list to `[1, 2, 3, 4]`.

Keep quotes, commas and brackets exactly as in the pattern. One missing comma stops that session from loading.
