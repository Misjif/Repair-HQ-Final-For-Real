# Blackmoor Repair HQ — install on your phone (about 5 minutes)

📦 Packing (28 rooms, 150 items, box photos) · 🔁 Home Upkeep (45 recurring tasks with timers) · 🔧 Inspection Repairs (49 items)

## Step 1 — put these files on GitHub
1. Create a free account at github.com if you don't have one.
2. Click **+** (top right) → **New repository**. Name it `repair-hq`. Choose **Public**. Click **Create repository**.
3. On the next page click **uploading an existing file**.
4. Drag in ALL 7 files from this zip:
   index.html · manifest.webmanifest · sw.js · icon-192.png · icon-512.png · README.md · .nojekyll
   (.nojekyll may be hidden on your computer — turn on "show hidden files" if you don't see it.
    If you can't upload it, the app still works; it's just insurance.)
5. Click **Commit changes**.

## Step 2 — turn on the website
1. In the repo, go to **Settings** → **Pages** (left sidebar).
2. Source: **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Click **Save**.
3. Wait about a minute, then refresh. GitHub shows your link:
   **https://YOURNAME.github.io/repair-hq/**

## Step 3 — install it as an app
1. Open that link **on your phone in Chrome**.
2. Menu (⋮) → **Add to Home screen** → **Install**.
3. It now has its own icon and opens fullscreen with no browser bars.

## What works once installed
- **Offline** after the first load.
- **Progress saves on the phone** — checkboxes, upkeep timers, box photos, notes. Survives closing the app and app updates.
- **In-app camera**: "📸 Take photo without leaving the app" opens a live camera with a shutter.
  The first tap asks for camera permission — allow it. If you deny it, the "Choose File"
  picker underneath still works.

## Good to know
- Photos are compressed to roughly 60–120KB each. Phone browser storage is about 5MB total,
  so hold hundreds of box photos (IndexedDB, not the old 5MB cap). Delete a box (🗑️ → Delete?) to free space.
- Phone progress and the Claude-preview progress are separate. No sync between them.
- Fonts load from the internet on the very first open; after that it's fully offline.

## Updating later
Replace `index.html` in the repo with a new version, then open the app and refresh twice
(once to fetch, once to activate). All your checked items and photos are kept.
