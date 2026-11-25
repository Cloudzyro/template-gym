# Foundry Nine Fitness: gym website template

A dark, bold website for a gym or fitness studio: a class timetable by day, memberships, trainers, facilities and a free trial form. Built with Astro as a fully static site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-gym)

## What's included

- Home page with today's classes (worked out in your gym's time zone), quick facts, class types with intensity, a featured membership, coaches and the floor
- Timetable with a tab per day (keyboard accessible, today selected by default), times, intensity, coach, room and a booking link per class
- Memberships page with three plans, drop-ins and class packs
- Trainers page with focus, qualifications and a short bio
- Facilities page with zones, equipment, amenities and opening hours
- Free trial form (goal, best times, notes) that works without a server
- Gym structured data, Open Graph tags, sitemap, robots.txt and favicon
- Responsive down to 360px, keyboard friendly, visible focus styles and reduced motion respected
- No tracking and no third-party scripts

## Run it locally

You need Node 22.23 or newer and pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview   # serve the build
```

## Make it yours

- **Content:** everything lives in `src/data/site.ts`: gym details, opening hours, class types, the weekly timetable, memberships, trainers, facilities and the trial form's options.
- **Timetable:** each day lists its sessions with a 24-hour start time, length in minutes, class type, coach and room. Set `timeZone` to where the gym is so "today" is right for every visitor.
- **Intensity:** each class type has an intensity from 1 to 3, shown as small bars.
- **Booking and joining:** set `bookingUrl` (Mindbody, Glofox, PushPress, Wodify or your own) and `joinUrl` (where people sign up) in `src/data/site.ts`.
- **Trial form:** set `PUBLIC_FORM_ENDPOINT` to a form service address (Formspree, Basin, a Supabase function or similar). With no endpoint set, the form shows a short note and opens the visitor's email app addressed to your `email`.
- **Site address:** set `SITE_URL` (for example `https://www.yourgym.com`) so the sitemap, canonical links and social previews use it.
- **Colors and fonts:** the variables at the top of `src/styles/global.css`. Fonts are Big Shoulders Display and Chivo, self-hosted through Fontsource.
- **Photos:** coach portraits are SVG placeholders in `src/pages/trainers.astro`; the hero barbell is `src/components/Plates.astro`. Swap in your photos with Astro's `<Image>`.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Copy `.env.example` to `.env` to set the variables locally. On Cloudzyro, add them in your site's environment settings.

## Deploy

Click the button above to make your own copy and put it online, or push your copy to GitHub and connect the repository in the Cloudzyro console. It builds with `pnpm build` and serves the static `dist/` folder.

## Stack

- [Astro](https://astro.build) 7, static output
- `@astrojs/sitemap`
- Big Shoulders Display and Chivo via Fontsource
- Plain CSS and a little JavaScript for the day tabs, today's classes and the form

## License

MIT, see [LICENSE](./LICENSE).
