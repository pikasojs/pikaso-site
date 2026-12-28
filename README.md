# pikaso.app

The website and the docs of [Pikaso](https://github.com/pikasojs/pikaso), made with Astro and Starlight.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # formatting, types, and the types of all samples in the docs
npm run api      # the pages of the API reference, also a part of dev and build
npm run build    # the API reference and the site, in dist
npm test         # links, old addresses and every live board of dist
npm run deploy   # all of the above, then pushes dist to the gh-pages branch
```

## Where things are

- `src/components/home`: the home page
- `src/content/docs/docs`: the docs
- `src/api-pages.ts`: the pages of the API reference and what is on them. `scripts/api.mjs` writes them to `src/content/docs/api`, from the types and the comments of the installed Pikaso, so don't change them there
- `src/examples`: the live examples of the docs. A page shows the code that runs, and each line of `actions` is a button
- `src/designs`: the templates of the editor on the home page
- `src/redirects.ts`: the addresses of the previous site

After a change of a design or of the title of a page, run `npm run pictures` while the dev server runs. Pikaso draws the designs and the cards for shared links again.

## Pikaso

`vendor` has a build of version 4, until it is on npm. Then remove the folder and run `npm install pikaso@4`.
