---
title: About Me
hidemeta: true
---

Hi! I'm Joseph Liu, a third-year undergraduate student at the University of Waterloo double majoring
in computer science and pure mathematics.

I love to program in my free time, and have built and contributed to various open-source projects over the
years. Aside from programming and mathematics, I also enjoy writing, [collecting peculiar trivia](/tidbits), anime, and good food. On occasion
I play tennis and hike. [Here's some places I've visited.](/travel)

## Professional experience

My [résumé](/resume.pdf) is available.

- In Summer 2026, I interned at Bloomberg L.P. on the compliance engineering team, where I designed and built a distributed concurrency limiter to protect a critical Airflow data pipeline.
- In Summer 2025, I interned at TD Bank on the enterprise innovation team, where I prototyped open banking integrations using Plaid.

## Open-source work

My most popular open-source projects are YAGPDB, a Discord bot written in Go which I made significant contributions to; and Obscenity, a profanity detection library for Node.js which I originally designed and built in 2021. I also maintain a bunch of less noteworthy projects.

### YAGPDB: a distributed Discord bot

[YAGPDB](https://yagpdb.xyz) is a large-scale bot for the Discord messaging platform. It is used in ~3.5 million Discord communities and is a surprisingly complex piece of software. I am the top external code contributor with ~130 merged PRs to date---though I'm less active these days---and remain a community administrator.

My main interest is the bot's dynamic scripting runtime: YAGPDB allows users to write custom programs in a funky DSL which run on the bot's environment. I implemented various new language features, such as break/continue in loops, returning from procedures, and exception handling via try/catch, which are now widely used.

Some other noteworthy contributions include

- collaborating with other contributors to migrate the documentation webiste from GitBook to Hugo, cutting load time for thousands of viewers and enabling support for custom syntax highlighting,
- migrating database access code handling hundreds of millions of records in legacy plugins from GORM to SQLBoiler, improving performance and type safety.

Besides the main YAGPDB project, I am also the primary developer of a [**language server and VS Code extension**](https://github.com/jo3-l/yag-template-lsp) for YAGPDB's scripting language, which provides key IDE features such as autocompletion, error diagnostics, refactoring tools, etc. From a technical standpoint the project comprises a Rust server component and a TypeScript VS Code extension communicating over LSP. As part of the server component, I implemented an [error-tolerant and lossless parser](https://github.com/jo3-l/yag-template-lsp/tree/main/crates/yag-template-syntax) generating a concrete syntax tree, a [symbol resolution algorithm](https://github.com/jo3-l/yag-template-lsp/tree/main/crates/yag-template-analysis/src/scope), and a [Wadler-style pretty printer](https://github.com/jo3-l/yag-template-lsp/tree/main/crates/yag-template-format).

### Obscenity: a profanity detection library

[Obscenity](https://www.npmjs.com/package/obscenity) is a robust, extensible profanity detection library, written in TypeScript. These days it is the most widely used library for this purpose in the JavaScript backend ecosystem, with 300k+ downloads weekly. It's used in 600+ open-source projects, including UK government websites, Minecraft developer tools, forum software, streaming websites, and a whole lot of online multiplayer games.

The problem is surprisingly tricker than it seems: there are many ways for a user to obsfucate a phrase to bypass a naive keyword searching algorithm. For instance, if we wish to block the word `apple`, a clever user can instead write `аpple`, where the `a` has been replaced by the Cryllic lookalike character `а`. (Try this in your browser console: `"a" === "а"`). My profanity detection library runs a highly configurable normalization step prior to matching to catch such cases and has various other intriguing bells and whistles.

### Other projects

- [**markpdf**](https://github.com/jo3-l/markpdf), a command-line utility to edit PDF bookmarks using a
  convenient indentation-based format, written in Go. Some academics seem to enjoy using it.
- [**vsHacks**](https://vshacks.github.io/), a hackathon in Vancouver that I co-founded in high school.
- [**turnstile**](https://github.com/jo3-l/turnstile), a Typst package for typesetting Fitch-style [natural deduction](https://en.wikipedia.org/wiki/Natural_deduction) proofs with a really nice syntax (ab)using Typst term-lists.
- [**liftoff**](https://github.com/jo3-l/liftoff), an interpreter for a toy programming language in Python.
- **assorted solutions to programming puzzles**, for instance [Advent of Code solutions](https://github.com/jo3-l/advent) (I ranked in the top ~150 fastest participants each year, back when the global leaderboard still existed) and [solutions to various programming olympiad problems](https://github.com/jo3-l/cp-practice).

I also have various personal tools written with significant LLM assistance:

- [**wwlocal**](https://github.com/jo3-l/wwlocal), a fast local viewer for the WaterlooWorks job board.
- [**lonemark**](https://github.com/jo3-l/lonemark), a self-hosted assignment platform with LLM autograding.
- [**anki-typst**](https://github.com/jo3-l/anki-typst), a VS Code extension that enables writing new Anki cards in Typst and syncing them via AnkiConnect.
- [**koshot**](https://github.com/jo3-l/koshot), a command-line tool to generate screenshots of books as rendered by KOReader, useful for LLM agent loops that improve epub output appearance.

## My LLM usage policy

I use LLM coding agents liberally these days. However, all the posts on this blog and the documentation for all of my projects are entirely human-written. I will also clearly disclose the extent of LLM usage on new projects that I release. As a matter of personal principle, I release all projects written with significant LLM assistance into the public domain when possible.

You are welcome to submit contributions to my projects with LLM assistance, but I expect all communication to be human-written.

## Contact

I'm happy to chat! You can reach me at j [at] hliu.dev or via Discord (username jo3_l).
