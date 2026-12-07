# ConnectExpo Website (MVP)

Static MVP website for **ConnectExpo** — a platform to list expo stalls and help visitors discover exhibitors/products even after the expo ends.

## What's included

- Home page (`index.html`)
- Expos listing with filters (`expos.html`)
- Expo detail page with stall list (`expo.html`)
- Stall detail page with Call/WhatsApp/Enquiry buttons (`stall.html`)
- Stall listing form for exhibitors (`add-stall.html`)
- Blog listing + sample posts (`blog.html`, `blog-post.html`)
- About, Contact, Privacy, Terms pages
- Shared styles (`styles.css`) and JS (`app.js`)

## Before going live (important)

Replace these placeholders:

1. **WhatsApp number** `919503144436`
   - In `app.js` (search for `connectExpoNumber`)
   - In `add-stall.html`, `contact.html`, and any stall contact links if needed
2. **Email** `connectexpopr@gmail.com`
   - In `contact.html`, `app.js`, `privacy.html`, `terms.html`, and stall enquiry links
3. **Sample expo/stall data**
   - Update `expos.html`, `expo.html`, and `stall.html` with real expo and exhibitor details
   - Add real product photos (replace photo placeholders)
4. **Domain/SEO**
   - Update page titles/descriptions if needed
   - Add your real domain when publishing

## Go live today (fastest options)

### Option A: Netlify Drop (fastest, no coding)
1. Go to https://app.netlify.com/drop
2. Drag and drop the `connectexpo` folder
3. Your site goes live instantly with a Netlify URL
4. (Optional) Connect your custom domain in Netlify settings

### Option B: Vercel
1. Create a Vercel account
2. Import/deploy the folder as a static site
3. Set the project root to `connectexpo`

### Option C: GitHub Pages
1. Create a GitHub repo and upload the contents of `connectexpo`
2. In repo settings, enable GitHub Pages (branch: `main`, folder: `/root`)
3. Site will be published on a GitHub Pages URL

## How to add a new expo (manual MVP)

1. Add an expo card in `expos.html` (copy an existing card and update name/date/status/category/link).
2. Add a matching expo block in `expo.html` with `data-expo="your-expo-slug"`.
3. Add stall rows inside that expo block.

## How to add a new stall (manual MVP)

1. Add a stall row in the relevant expo section in `expo.html`.
2. Add a stall block in `stall.html` with `data-stall="your-stall-slug"`.
3. Update the phone/WhatsApp links with the exhibitor's real number.

## Daily blog posting (Phase 2)

- Add a new card in `blog.html`
- Add a new post block in `blog-post.html` with `data-post="your-post-slug"`
- Use consistent categories (Exhibitor Tips, Visitor Tips, Expo Highlights, Business)

## Notes

- This MVP is static (no database). Forms use WhatsApp/mailto for quick launch.
- For scale, next upgrade can be: admin panel + database + search + paid exhibitor plans + lead tracking.
