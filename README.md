# Eesha Writing Services — Website, Mobile App & Desktop App
© Eesha Writing Services. All rights reserved.

Light & dark themes (tap the moon / sun button at the top). All files sit in ONE folder, with no sub-folders. (The file reviews-backend-Code.gs is for the Google Sheet setup; uploading it to GitHub too is harmless.) Each page has its logo, images, QR code and styling built in, so nothing can go missing.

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

## Client reviews — posted directly on the website and app
Visitors tap **Write a review**, choose stars, type their review and press **Post my review**. It appears on the website and app **at once** for everyone to see. Nothing goes to WhatsApp.

The reviews are saved in a **Google Sheet that only you own**. You control them from the **Owner panel**:
- Open https://eeshawritingservic.github.io/Eesha-Project-Services/#admin (or tap **Owner** at the very bottom of the website) and enter your owner password.
- For each review: **Hide** / **Show on website**, **Edit / Reply** (fix the name, stars or text, or add a reply that shows under the review), **Delete** (tap twice).
- Tick or untick **New reviews go live instantly**. Untick it if you want to check each review before it is shown.
- You can also edit or delete rows directly in the Google Sheet. In the *status* column, `hidden` hides a review; anything else shows it.

**Ask a client for a review:** send them https://eeshawritingservic.github.io/Eesha-Project-Services/index.html#write-review (or tap **Share review link** in the Reviews section).

### Client reviews — one-time setup (about 10 minutes)
You do this once. Until it is done, the website shows the reviews section but cannot accept new reviews yet.

**A. Create the Google Sheet and its script**
1. Sign in to Google with the account that should own the reviews. Go to **sheets.new** to make a new blank sheet. Name it **Eesha Reviews**.
2. In the sheet: **Extensions → Apps Script**.
3. Delete everything in the `Code.gs` box. Open the file **reviews-backend-Code.gs** (it is in this folder), copy all of it and paste it in.
4. Near the top, change `const ADMIN_PASSWORD = 'CHANGE-ME';` to your own password, for example `'Eesha@Kalikiri2026'`. Use at least 6 characters and keep it secret. This is your Owner panel password.
5. Click the **Save** icon (💾).

**B. Publish the script as a web app**
1. Click **Deploy → New deployment**. Click the ⚙ gear next to "Select type" and choose **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**.
3. Google asks for permission. Click **Authorize access** and choose your account. If you see "Google hasn't verified this app", click **Advanced → Go to (project name) (unsafe)** → **Allow**. This is normal for your own script.
4. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy..../exec`.

**C. Connect it to the website**
1. On GitHub, open **reviews-config.json** → ✏️ (Edit).
2. Paste the link between the quotes: `"api": "https://script.google.com/macros/s/AKfy..../exec"`
3. **Commit changes**. Wait 2 minutes, then open the website and post a test review. You can delete it afterwards from the Owner panel.

**If you change the script later** (for example to change your password): in Apps Script click **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The web app link stays the same.

Only real clients should post reviews. Never write reviews yourself in a client's name.
