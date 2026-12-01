# Rose Romance — Digital Engagement Invitation (`custom_8`)

Standalone Next.js engagement invitation website built exclusively around the **Rose Romance** design for **Eranga & Rashmi**.

## Features

- **Video Envelope Opening Gate** (`/rose-romance/envelope-open.mp4` & `/rose-romance/envelope-closed.webp`) with couple names, tap-to-enter reveal, and skip button
- **Background Music** (`/rose-romance/music.mp3`) with auto-start on open and floating audio toggle
- **Rose Petals Canvas Animation** after envelope reveal
- **Hero Section** with Engagement Invitation badge, couple illustration (`/rose-romance/hero.webp`), animated lettering, date/time/venue summary, and Google Calendar link
- **Family Announcement Card** featuring both families, full couple names, and family roles
- **Our Story Section** with custom story narrative and botanical illustration (`/rose-romance/story.webp`)
- **Live Countdown Timer** to the Engagement Ceremony (`January 20, 2027 at 9:00 AM`)
- **When & Where** with ceremony details and interactive Google/Apple Maps venue card (`LuxuryVenueMap`) for **Devon Reception Hall, Kirillawala**
- **Personalized Guest Greeting** support via `?g=Guest+Name&for=couple|family|individual`
- **WebP Assets** for fast loading across desktop and mobile (`/rose-romance/*.webp`)

> Note: Schedule of Events and Gallery sections are currently commented out in [`src/components/templates/RoseRomance.tsx`](src/components/templates/RoseRomance.tsx) and can be re-enabled at any time.

## Customization

Edit [`src/data/roseRomanceConfig.ts`](src/data/roseRomanceConfig.ts) to update:
- Couple names, `familyAnnouncement` details, and occasion (`engagement` / `wedding`)
- Ceremony date, time label, and dress code
- Venue name, address, and Google Maps link
- `storyText` narrative and ceremony event details

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
