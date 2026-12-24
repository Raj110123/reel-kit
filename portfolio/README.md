# Portfolio

Raj Rizvi's portfolio site: Next.js, TypeScript and Tailwind CSS, exported as plain static files. No server, database, API keys or AI calls.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # finished site in out/
```

| To change | Edit |
|---|---|
| Name, email, links, jobs, skills, achievements | `lib/site.ts` |
| Projects and case studies | `lib/projects.ts` |
| Resume | `public/Raj-Rizvi-Resume.pdf` (this copy has no phone number) |
| Screenshots | `public/shots/`, 1600 px wide |
| Link preview image | `public/og.png`, 1200x630 |
| Colours and layout | `app/globals.css` |

The train line on the home page (`components/RouteMap.tsx`) is a scripted replay of TripBuddy's routing rules.

**Deploy on Vercel:** import the repo and set Root Directory to `portfolio`. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.
