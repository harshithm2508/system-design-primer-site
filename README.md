# System design primer, as a website

A study site built from [The System Design Primer](https://github.com/donnemartin/system-design-primer) by Donne Martin. The primer's text is unchanged; it is reorganized into 46 pages you can browse, search and tick off.

## Open it

Download or clone this repo and open `index.html` in a browser. There is nothing to install or build.

## What is inside

- **Basics:** a glossary of 59 key terms, the core ideas (scalability, latency, CAP, consistency) and the building blocks (DNS, CDN, load balancers, databases, caching, queues and more).
- **Interview practice:** a study guide, 8 worked system design solutions, 6 object-oriented design solutions and 56 flashcards.
- **Reference:** latency numbers, real-world architectures and company engineering blogs.

The home page traces a request through the layers of a system. Search covers every page. Progress and known flashcards are saved in your browser only.

## Files

| File             | Purpose                                            |
| ---------------- | -------------------------------------------------- |
| `index.html`     | Page shell and home page                           |
| `style.css`      | Black theme and layout                             |
| `app.js`         | Navigation, search, progress and flashcards        |
| `content.js`     | Initializes the page and glossary data             |
| `content/pages/` | Topic pages organized by part and section          |
| `content/terms/` | Glossary terms organized by category               |
| `cards.js`       | Flashcards, generated from the primer's Anki decks |
| `images/`        | Diagrams                                           |

## How to edit the content

There is no build step. Change a file, save it, and reload `index.html` in your browser.

| To change                             | Go to                                                    |
| ------------------------------------- | -------------------------------------------------------- |
| Text on a topic or solution page      | `content/pages/`, organized by part and section          |
| Key terms definitions                 | `content/terms/`, one file per category                  |
| Flashcards                            | `cards.js`                                               |
| Main heading on the home page         | `index.html`, the `<h1>`                                 |
| Request steps on the home page        | `app.js`, `start` and `ROUTES`                           |
| Section descriptions on the home page | `app.js`, `ABOUT`                                        |
| Colors and fonts                      | `style.css`                                              |
| Diagrams                              | `images/` (keep the same file name when you replace one) |

### Change some text

1. Open the folder in VS Code and choose a file under `content/pages/` or `content/terms/` for the section you want to edit.
2. Press **Ctrl+F** and search for a few words of the text you want to change.
3. Edit the words, save, and reload `index.html`.

A definition looks like this:

```js
[
  "Throughput",
  "latency-vs-throughput",
  "Throughput is the number of such actions or results per unit of time.",
];
```

The first part is the term, the second is the page or section it links to, and the third is the definition. Usually only the third needs to change. Topic-page text is in that page's `html` array in its section file; each string is one line of HTML, joined together when the site loads.

Each term opens as a dropdown on the Key terms page. To include extra notes in the dropdown, add a fourth string:

```js
[
  "Throughput",
  "latency-vs-throughput",
  "Throughput is the number of such actions or results per unit of time.",
  "Extra notes about throughput go here.",
];
```

The fourth part is optional; terms without it still show their definition and a link to the full topic page.

### What to watch for

- **Double quotes:** inside the text, write `\"` instead of `"`. One stray quote stops all the pages from loading. If that happens, undo the change and save.
- **Tags and ids:** page text contains HTML such as `<p>` and `<b>`. Change the words between the tags, and leave anything like `id="..."` alone, because links depend on it.
- **Repeated text:** a definition can also appear on its topic page and on a flashcard. Each copy is separate, so change every one you want updated.

### Save your changes to GitHub

```
git add -A
git commit -m "Update content"
git push
```

## Credits and license

The content is by Donne Martin and the primer's contributors, licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/). See `LICENSE.txt`. Changes made here: split into pages, new navigation and styling, and a glossary quoted from the original text. This is not an official site of the original project.
