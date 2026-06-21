# The Amora Dine & Rest — Website

A complete, mobile-responsive website for The Amora Dine & Rest guesthouse in Arugam Bay, Sri Lanka. Built with plain HTML, CSS and JavaScript — **no build tools, no server required.** You can open it locally, host it anywhere, and edit it with any text editor.

---

## 1. What's included

```
index.html              Home page
rooms.html               Deluxe / Premier / Triple room details
safari.html               Lagoon, mangrove & Kumana National Park safaris
vehicle-rental.html       Car / van / motorbike / scooter rental + airport transfers
surf.html                 Surf lessons, board rental, night camping
admin.html                 Password-protected price editor

css/style.css            All styling
js/main.js                Navigation, animations, sliders
js/pricing.js              Loads & displays prices on every page
js/booking.js               The "Book Now" enquiry popup (WhatsApp / email)
js/admin.js                 Logic for the admin price editor

data/pricing.json          All prices — edit this file (or use admin.html) to change prices
assets/img/                  All photos, organized by section
assets/img/logo/logo.jpg      Your logo
```

---

## 2. How booking enquiries work (important — please read)

This site has **no backend server**, so there's no way for a static website to silently send messages on its own. Instead, every "Book Now" / "Book This Room" button opens a pre-filled message that the **guest sends themselves**, one tap away:

- **Send via WhatsApp** → opens `wa.me` with your number (+94 76 688 9097) and a ready-typed message including the guest's name, phone, dates, guests and notes. The guest just taps "send" in WhatsApp.
- **Send via Email** → opens the guest's email app with a pre-filled message addressed to theamorarest@gmail.com.

This is the same mechanism used by the vast majority of small hotel/guesthouse websites without a paid booking system — it's reliable, free, and guests are used to it. If you'd ever like a fully automatic system (e.g. enquiries logged into a spreadsheet or sent instantly without the guest pressing send), that requires a small backend or a service like Formspree/EmailJS — happy to help set that up later if you want it.

**To change the WhatsApp number or email**, search for `94766889097` and `theamorarest@gmail.com` in `js/booking.js` and replace them.

---

## 3. Managing prices

### Option A — the Admin Panel (easiest)
1. Open `admin.html` in your browser (or yoursite.com/admin.html once hosted).
2. Log in with the password **`amora2026`** (change this under Settings once you're in).
3. Edit any price, name, or unit.
4. Click **Save Changes** — this previews instantly, but **only in the browser you're using.**
5. Click **Download pricing.json** — this downloads the updated file.
6. Upload that downloaded `pricing.json` file to your host, **replacing** the existing `data/pricing.json`.

> **Why the extra upload step?** This site has no database. The admin panel can save instantly to your own browser for a quick preview, but to update prices for *every visitor* on the live internet, the new `pricing.json` file has to actually replace the old one on your hosting account. Step 6 above is what makes the change "go live" for everyone. This usually takes under a minute (see hosting steps below).

### Option B — edit the file directly
Open `data/pricing.json` in any text editor and change the numbers. It's plain, readable JSON:

```json
"rooms": {
  "deluxe": { "name": "Deluxe Double Room", "price": 45, "unit": "per night" },
  ...
}
```
Save, then upload it to your host the same way.

---

## 4. Hosting — getting the site live

Any static web host works. Three easy, free/cheap options:

### Netlify (easiest, free)
1. Go to [netlify.com](https://www.netlify.com) and sign up.
2. Drag the whole site folder onto the "Sites" page.
3. Done — you get a live URL in seconds. Add a custom domain (e.g. theamoradineandrest.com) under Site settings → Domain management.

### GitHub Pages (free)
1. Create a free GitHub account and a new repository.
2. Upload all the site files.
3. In repository Settings → Pages, enable Pages from the main branch.
4. Your site is live at `yourusername.github.io/reponame`.

### Traditional web hosting (cPanel etc.)
1. Buy hosting + a domain (Namecheap, Hostinger, GoDaddy, etc.).
2. Open File Manager or connect via FTP.
3. Upload everything inside this folder into `public_html` (or `www`).
4. Visit your domain — it's live.

**Updating the site later** (new photos, new prices, text changes) is the same every time: edit the file locally, then re-upload just that file to the host.

---

## 5. Things you should personalize before launch

- **Testimonials** (on the home page) are currently placeholder/sample reviews. Please swap in real guest feedback before going live — fake reviews can mislead guests and may violate review-platform rules if guests later check.
- **Room photos**: Deluxe and Premier rooms were assigned based on the photos provided — if a photo is in the wrong room category, just move the file in `assets/img/rooms/deluxe/` or `assets/img/rooms/premier/` (any image editor or even drag-and-drop in File Manager works — filenames don't need to match anything special, just keep them as `1.jpg`, `2.jpg`, etc., or update the `src=` paths in `rooms.html`).
- **Admin password**: change it from the default `amora2026` the first time you log in (Settings section in the admin panel).
- **Social links**: Instagram/Facebook icons in the footer currently link to `#` (placeholder) — add your real profile URLs once they exist.
- **Google Map**: the contact section on the home page embeds a map centered on Arugam Bay — if you'd like it pinned to your exact property location, send me (or your developer) the exact coordinates or Google Maps link and it can be swapped in seconds.

---

## 6. Internet connection note

This site loads its fonts (Fraunces & Plus Jakarta Sans), icons (Boxicons), and gallery/slider tools (Swiper, GLightbox) from free public CDNs. This means:
- The site needs an internet connection to look and behave exactly as designed (this is true of almost all modern websites).
- If you ever test the site by just double-clicking `index.html` on a computer with no internet, fonts/icons may appear slightly different until it's properly hosted online — that's expected and not a bug.

---

## 7. Need anything else?

A few things that are easy to add later if wanted:
- Real-time multi-device price sync (would need a small free backend, e.g. Firebase).
- A booking calendar showing real availability.
- Multi-language support (Sinhala / Tamil / German / French, common for Arugam Bay's visitor mix).
- Blog / travel-tips section for SEO.
- Custom domain + business email setup help.

Just ask — happy to help with any of it.
