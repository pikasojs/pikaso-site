# Build with AI

Claude Code, Cursor, Codex and other coding agents can build with Pikaso. They do it better when they know version 4. There are two ways to tell them, and you can use both.

## Install the skill

A skill is a folder with instructions that your agent reads when it needs them. Run this in your project:

```sh
npx skills add pikasojs/pikaso
```

Then ask for what you want to build. The skill has the rules of version 4, the usual mistakes, and a small editor that your agent can start from.

## Or copy a prompt

Each prompt says what to build and gives your agent a [page made for agents](https://pikaso.app/docs/agents.md), so it also works without the skill. Change the words to fit your app before you send it.

## Get a better result

- **Say what your app looks like.** An agent copies the look of the page it works on. In an empty project, describe the style or give it a picture.
- **Say who uses it, and for what.** "Shop owners make price tags for Instagram" leads to better defaults than "a label editor".
- **Let it look.** Ask your agent to open the editor in a browser, or to export a design as a PNG and look at it.
- **Bring your fonts and photos.** Without them, a design has the fonts of the computer it was made on.

## For other tools

- [`/llms.txt`](https://pikaso.app/llms.txt) lists all pages of this site as Markdown
- [`/llms-full.txt`](https://pikaso.app/llms-full.txt) has all of them in one file
- Add `.md` to the address of a page to get it as Markdown: [`/docs/cropping.md`](https://pikaso.app/docs/cropping.md)
