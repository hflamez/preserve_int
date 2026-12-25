# Project Preserve Institute

The ministry's website, built with Next.js (App Router), TypeScript and CSS Modules.

## Run it

```sh
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD to use /admin
npm run dev                  # http://localhost:3000
```

Before pushing: `npm run lint`, `npm run typecheck`, `npm run build`.

## Configuration

| Variable | Purpose | When unset |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin`. Use a long random one. | The dashboard is locked |
| `DATA_DIR` | Folder for testimonies, uploaded videos and gallery videos | `.data` in the project |
| `FORM_WEBHOOK_URL` | Receives contact, Berlin and serve submissions as JSON | Development prints them to the terminal. Production shows visitors an error. |
| `NEXT_PUBLIC_GIVEBUTTER_URL` | Givebutter campaign link | Online giving buttons are disabled |

`NEXT_PUBLIC_GIVEBUTTER_URL` is read at build time, so rebuild after changing it.

## Testimonies and the dashboard

Visitors send testimonies at `/share-testimony`. The team reviews them at `/admin`; approved and featured ones with
permission to share appear on the home page. Videos added at `/admin/gallery` appear in the gallery. In development, an
empty data folder is filled with sample testimonies. Production starts empty.

Before going live:

- **Use a host with a persistent disk**, and point `DATA_DIR` at it. Serverless hosts such as Vercel lose these files.
  To use a database instead, replace `testimonyStore` and `galleryVideoStore` in `core`.
- **Back up `DATA_DIR`, and keep it private.** It holds people's names and email addresses.
- **Limit requests at the host or proxy** to `/api/testimonies` and `/admin/sign-in`, and allow 201 MB request bodies.
  The app itself only has a checkbox, a hidden field and a delay after a wrong password.

## Structure

```
src/
  app/        Routes. Each page only arranges sections from a feature.
    (site)/   Public pages, with the header and footer.
    admin/    The dashboard. Every page and action checks access.
    api/      Testimony submissions and uploaded videos.
  features/   One folder per page or topic: its sections, styles, content and form action.
  shared/     Used by several features: ui, layout, motion, forms, config, lib.
  core/       Data and rules, independent of the UI.
    testimonies/, gallery/   types, publishing rules, stores
    storage/                 JSON records and uploaded files
    video/                   YouTube and Google Drive links
    submissions/
      domain/          types, field rules, the gateway contract
      application/     validate, then deliver
      infrastructure/  webhook and console gateways
  styles/     Design tokens, base styles, global motion.
  assets/     Images.
```

Imports go one way: `app → features → shared → core`. ESLint rejects imports that go back up, and features can't
import each other.

To send forms somewhere else (email, a database), add a gateway in `core/submissions/infrastructure` and return it from
`resolveGateway`. Nothing else changes.

## Edit the content

| What | Where |
| --- | --- |
| Testimonies | `/admin` |
| Gallery videos | `/admin/gallery` |
| Home page text | `src/features/home/content.ts` |
| Story, team | `src/features/about/content.ts` |
| Upcoming trainings | `src/features/work/content.ts` |
| Berlin dates and details | `src/features/berlin/content.ts` (dates also appear in the home page content) |
| Gallery photos | `src/features/gallery/content.ts` |
| Volunteer roles | `src/features/join/roles.ts` |
| Cash App, Zelle | `src/features/give/content.ts` |
| Email, social links | `src/shared/config/site.ts` |
| Photos | `src/assets/images`, named in `src/shared/config/images.ts` |

Text in `[square brackets]` is a placeholder. List what is left with:

```sh
git grep --untracked -nE "'[^']*\[[A-Za-z@]" -- src/features src/shared/config
```
