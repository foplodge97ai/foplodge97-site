# Lodge 97 website (STAGING DRAFT)

Astro static site. Not approved. Nothing here goes live until the board approves.

## Build
    npm install
    npm run build      # creates the dist/ folder

## Preview on a computer
    npm run dev

## Publish to Bluehost (only after board approval)
1. Back up the current WordPress site first.
2. In Bluehost File Manager, upload the CONTENTS of dist/ into the site folder
   (public_html, or a staging subdomain folder for review).
3. Remove the noindex line in src/layouts/Base.astro before launch, then rebuild.

## Where things live
- src/config.ts: lodge details, menu, forms list, payment links (public links only, never secrets)
- public/data/calendar.json: SAMPLE calendar data (date, time block, "Booked" only)
- public/forms/: put form PDFs here
