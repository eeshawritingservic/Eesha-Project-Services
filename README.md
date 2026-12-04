# Eesha Writing Services — Website, Mobile App & Desktop App
© Eesha Writing Services. All rights reserved.

Light & dark themes (tap the moon / sun button at the top). All files sit in ONE folder, with no sub-folders. Each page has its logo, images, QR code and styling built in, so nothing can go missing.

## Your three links
- Website: https://eeshawritingservic.github.io/Eesha-Project-Services/
- Mobile app: https://eeshawritingservic.github.io/Eesha-Project-Services/mobile.html
- Desktop app: https://eeshawritingservic.github.io/Eesha-Project-Services/desktop.html

They work after Step 1. The app can only be installed from these https links. It cannot be installed from the zip file or from a chat preview.

## Step 1 — Upload to GitHub (once)
1. Unzip this file.
2. Go to github.com → your repository **Eesha-Project-Services** → **Add file → Upload files**.
3. Select ALL the files (Ctrl+A on a computer, or tap each file on a phone) and drop them in.
4. Click **Commit changes**. Wait 2 minutes.
5. Open the website link and press **Ctrl+F5** (on a phone, close and reopen the tab) to see the new version.

## Step 2 — Install on a mobile phone
- **Android:** open the mobile link in **Chrome** → tap **Install on this phone** → **Install**.
  If you don't see the button: tap **⋮** (top-right) → **Install app** / **Add to Home screen**.
- **iPhone:** open the mobile link in **Safari** → **Share** ⬆ → **Add to Home Screen** → **Add**.
- If the link was opened inside WhatsApp, first tap ⋮ → **Open in Chrome** (or **Open in Safari**).

## Step 3 — Install on a desktop
- **Windows:** open the desktop link in **Chrome or Edge** → **Install on this computer** → **Install**.
  Then right-click the Eesha icon in the taskbar → **Pin to taskbar**.
- **Mac:** Chrome/Edge → install icon in the address bar. Or Safari (macOS 14+) → **File → Add to Dock**.

## Daily updates
On GitHub, open `updates.json` → ✏️ → add a new block at the top → **Commit**.

## Optional: Play Store / Microsoft Store files
Once the website is live, open **pwabuilder.com**, paste the website link, then choose **Package for stores** → Android or Windows.

## Light / dark theme
The website and app open in the soft **light** theme. Visitors can tap the **moon** button (top bar) to switch to **dark**, and the **sun** button to go back. Each phone or computer remembers its own choice.

## Client reviews
**Ask a client for a review** (after their work is delivered): send them this link on WhatsApp —
https://eeshawritingservic.github.io/Eesha-Project-Services/index.html#write-review
(or tap **Share review link** in the Reviews section). The review form opens straight away.

**When a review arrives** on your WhatsApp, the message ends with one line starting with `{"name":`.
To publish it:
1. On GitHub, open `reviews.json` → ✏️ (Edit).
2. Paste that line inside the square brackets. Put a comma between reviews. Example with two:
```
[
{"name":"First client","course":"M.Tech student","college":"","service":"Thesis / PPT","rating":5,"text":"Their words here","date":"2026-12-10"},
{"name":"Second client","course":"PhD scholar","college":"","service":"Other","rating":4,"text":"Their words here","date":"2026-12-12"}
]
```
3. **Commit changes**. The review, star rating and average score appear on the website and app within about 2 minutes.

Only publish reviews that real clients sent you, with their permission (the form asks for it). To remove a review, delete its line from `reviews.json`.
