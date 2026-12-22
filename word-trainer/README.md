# Word Trainer

## Put it on GitHub Pages
1. Create a repository (for example `word-trainer`).
2. Upload everything in this folder, keeping the folders as they are.
3. In the repository: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

Never upload the book file. The site asks each device for it and keeps it in that browser. `.gitignore` blocks `.txt` files for people who use git; the web upload page does not use it, so take care there.

## Where things live
| Path | What it holds |
| --- | --- |
| `index.html` | The page skeleton |
| `css/theme.css` | Light and dark colours |
| `css/layout.css` | Buttons, cards, spacing |
| `css/book.css` | Reading pages and answer sheets |
| `data/words.js`, `data/roots.js` | Words and roots |
| `data/session-NN.js` | Lessons and practice for one session |
| `data/letter-repairs.js` | Fixes for letters lost in extracted text |
| `js/store.js` | Saved progress (keys are `wordTrainer.*`) |
| `js/theme.js` | Light/dark switch |
| `js/course.js` | Guided sessions |
| `js/review.js` | Quizzes and spaced review |
| `js/book.js` | My Book: chapters, sections, answer checking |
| `js/views.js`, `js/cards.js`, `js/app.js` | Other screens and start-up |

## Add a session
Copy `data/session-03.js` to `session-04.js`, change the number and contents, add its words to `data/words.js`, and add one `<script>` line in `index.html` after session 3.

## Your progress
It is saved in the browser, separately for each device and web address. Use Progress → Backup to copy it from one to another.
