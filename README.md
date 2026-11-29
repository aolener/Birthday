# 🎂 Interactive Birthday Card Website - Ella & Iva 👯‍♀️

A beautifully crafted, mobile-friendly interactive digital birthday card web app made especially for Ella & Iva that you can host and send as a shareable link.

---

## ✨ Features

- **💌 3D Animated Envelope & Wax Seal**: Friends tap the seal to open the envelope, triggering confetti and ambient music.
- **🎵 Music Box Synthesizer (Zero External Files)**: Built with the Web Audio API to play a sweet celesta/music box rendition of *"Happy Birthday"* plus interactive sound effects (candle blow, balloon pop, harp chime, kalimba). Mute/unmute button included.
- **🎂 Interactive Birthday Cake**: Realistic flickering candle flames. Friends can tap individual candles or click **"Blow Out Candles 💨"** to trigger a smoke particle animation, fanfare melody, and confetti burst.
- **🎈 Pop The Balloons Mini-Game**: Floating balloons with bobbing animations. Tap each of the 3 balloons to pop them and reveal the wishes: *Double The Smiles*, *Endless Laughs*, and *Double Slices of Cake*!
- **🎁 Virtual Gift Cards with PIN Protection**: Dedicated interactive vouchers for Ella & Iva protected by a 4-digit PIN (`2004`) to prevent unauthorized access or search engine scraping!
- **🛡️ Search Engine Shielding**: Includes `<meta name="robots" content="noindex, nofollow, noarchive">` so crawlers never index the page.
- **💖 Heartfelt Letter & "Send Love Back" Button**: Handwritten aesthetic letter with a button that releases a shower of floating hearts and emojis.
- **✨ Built-in Link Generator ("Card Creator")**: Easily generate customized cards for different friends with custom names, messages, ages, and color themes!

---

## 🎨 Themes Included

- **🌸 Sunset Glow** (Default: Pastel Pink & Warm Peach)
- **🌌 Cosmic Starlight** (Midnight Violet, Neon Gold & Starry Night)
- **🌿 Mint & Emerald** (Fresh, peaceful pastel green & blue)
- **🎉 Birthday Confetti** (Vibrant magenta, lavender & festive yellow)

---

## 🚀 How to Preview Locally

1. **Double-click `Open_Birthday_Card.bat`** (or right-click `index.html` and choose **Open with > Chrome / Edge / Firefox / Safari**).
2. The card opens immediately in your browser—no installation, Node.js, or server setup required!

---

## 🌐 How to Publish & Get a Shareable Link for Free

To send this card as a live link over WhatsApp, iMessage, Instagram, or Discord, you can host it for free in seconds using any of these options:

### 🌟 Option 1: Netlify Drop (Fastest – takes 30 seconds, no coding)
1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)** in your browser.
2. Drag and drop this whole **`Birthday`** folder directly into the designated drop zone.
3. Done! Netlify will immediately give you a live public link (e.g. `https://joyful-birthday-card.netlify.app`).

### 🌟 Option 2: GitHub Pages (Permanent & Free)
1. Create a free repository on [GitHub](https://github.com) named `birthday-card`.
2. Upload `index.html`, `styles.css`, `audio.js`, and `app.js`.
3. Go to **Settings > Pages** in your repository.
4. Set the source branch to `main` (root) and click **Save**.
5. Your live link will be `https://<your-username>.github.io/birthday-card/`.

### 🌟 Option 3: Vercel
1. Go to **[vercel.com](https://vercel.com)**.
2. Import the folder or GitHub repo and click **Deploy**.

---

## 🎁 How to Personalize for Different Friends

### 1. Using the In-App Creator:
1. Open your live card link.
2. Click the floating **"✨ Create Your Own Card"** button in the bottom right corner.
3. Fill in your friend's name, your name, age, theme, and custom message.
4. Click **"🪄 Generate Shareable Link"** and hit **"📋 Copy Link"**.
5. Send that link to your friend! When they open it, their custom card will load automatically.

### 2. Or using direct URL Parameters:
You can also append query parameters directly:
```
https://your-site.com/?to=Ella%20%26%20Iva&from=Alex&theme=sunset&msg=Happy%20Birthday%20Twins!
```
- `to`: Recipient names (default: `Ella & Iva`)
- `from`: Sender's name (e.g. `Alex`)
- `age`: Milestone or age (e.g. `21st` or `25th`)
- `theme`: `sunset`, `cosmic`, `mint`, or `confetti`
- `msg`: Your custom message (URL-encoded)
