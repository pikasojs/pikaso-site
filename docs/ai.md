# Agent skill and prompts

Claude Code, Cursor, Codex and other coding agents can build with Pikaso. They do it better when they know version 4. There are two ways to tell them, and you can use both.

## Install the skill

A skill is a folder with instructions that your agent reads when it needs them. Run this in your project:

```sh
npx skills add pikasojs/pikaso
```

The command asks which agents you use, and puts the skill where they look for it. Then ask for what you want to build, in your own words:

> Add a photo cropper to the profile page with Pikaso.

Your agent finds the skill by itself when the task is about Pikaso or a design editor.

### What is in it

| Part           | What it does for your agent                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Where to start | The right way in for an editor, a photo editor, a form with a template, an image without a page, and the upgrade from version 3 |
| The basics     | A short example, and the rules for undo, sizes and events                                                                       |
| Traps          | What usually goes wrong, and what to do instead                                                                                 |
| A small editor | Text, photos, shapes, layers, undo, saving and a PNG, to copy and change                                                        |
| Links          | The guides of this site as Markdown, so it reads only the one that it needs                                                     |

You can read [the skill](https://github.com/pikasojs/pikaso/tree/master/skills/pikaso) on GitHub before you install it, or the same text [on this site](https://pikaso.app/docs/agents.md).

### More commands

| What you want                    | Command                                                    |
| -------------------------------- | ---------------------------------------------------------- |
| For all your projects            | `npx skills add pikasojs/pikaso --global`                  |
| For one agent, without questions | `npx skills add pikasojs/pikaso --agent claude-code --yes` |
| Get the latest version           | `npx skills update pikaso`                                 |
| Remove it                        | `npx skills remove pikaso`                                 |

The skill is in the npm package too, in `node_modules/pikaso/skills/pikaso`, from version 4.0.1.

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
- [`/.well-known/agent-skills/index.json`](https://pikaso.app/.well-known/agent-skills/index.json) tells agents and tools where to get the skill
