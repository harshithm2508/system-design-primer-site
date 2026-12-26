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

| File | Purpose |
|---|---|
| `index.html` | Page shell and home page |
| `style.css` | Black theme and layout |
| `app.js` | Navigation, search, progress and flashcards |
| `content.js` | Every page and glossary term, generated from the primer |
| `cards.js` | Flashcards, generated from the primer's Anki decks |
| `images/` | Diagrams |

## Credits and license

The content is by Donne Martin and the primer's contributors, licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/). See `LICENSE.txt`. Changes made here: split into pages, new navigation and styling, and a glossary quoted from the original text. This is not an official site of the original project.
