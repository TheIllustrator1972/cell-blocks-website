# Cell Blocks Website

Landing page and privacy policy for **Cell Blocks**, an iOS rectangle puzzle game.

The site is a Next.js app. It is meant to be deployed on Vercel.

## Pages

- `/` — marketing page with the app description, screenshots, how to play, and feature cards
- `/privacy` — privacy policy for the app and this website
- `/app-ads.txt` — AdMob authorization file, served from `public/app-ads.txt`

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Import this GitHub repository in [Vercel](https://vercel.com/new).
2. Leave the framework preset as Next.js and the root directory as `/`.
3. Deploy.

After the first deploy, update the site URL in `app/common/constants.ts` (`openGraphMetadata.url`) so social previews point at the live domain.

`https://<your-domain>/app-ads.txt` must stay publicly reachable. AdMob uses that file to confirm this site is allowed to sell the app’s ad inventory.

`https://<your-domain>/privacy` is the privacy policy URL for App Store Connect.

## Customize

App name, description, social links, how-to-play copy, and feature cards live in `app/common/constants.ts`.

- Set `isLaunched` to `true` and update `appStoreLink` after the app is published.
- Screenshots live in `public/AppScreenshots/`.
- Privacy policy copy is in `app/privacy/page.tsx`.
- The AdMob publisher line is in `public/app-ads.txt`.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — lint the project
