# Portfolio website

Balaji's portfolio: dashboard, projects, skills and profile pages, built with Next.js and React on Node.js.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

For production, run `npm run build` and then `npm start`. The site needs no environment variables and no custom server.

## Edit the content

All text is in [`content/site.ts`](content/site.ts). Anything written as `[Add ...]` is a placeholder and shows on the site with a dashed outline. Replace the whole string, brackets included.

```bash
npm run placeholders   # lists what is still missing
```

- **Project images:** put the file in `public/projects/` and set `image` to `"/projects/your-file.png"`. Company projects without an image show a title cover.
- **Photos:** replace `public/dashboard-cutout.webp` and `public/profile-cutout.webp`, or change `photos` in the content file.
- **Colours:** the theme is the list of variables at the top of `app/globals.css`. Everything else is mixed from them.
- **Counts:** the project counts come from the project list, so they update by themselves.

Everything in the content file is visible to everyone, on the site and in this repository.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
