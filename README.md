# Kesar Darbar – Indian restaurant website

A photography-led, dark-and-gold restaurant site built with plain HTML, CSS and JavaScript. No build step and no dependencies.

## Features
- Cinematic hero, About, signature dishes, filterable menu, masonry gallery, chef section and reservation section
- Real food and restaurant photography, hotlinked from Unsplash (hero loads eagerly, everything else is lazy-loaded)
- 3D tilt cards, hero parallax and 3D buttons (disabled for reduced-motion users and on touch devices)
- Order cart with a one-tap "Order on WhatsApp" message
- Reservation form that opens a pre-filled WhatsApp message

## Files
| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `styles.css` | Styling, 3D effects, responsive layout |
| `script.js` | Image sources, menu data, cart, WhatsApp, 3D effects |

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Set up before launch
1. In `script.js`, replace `WA='91XXXXXXXXXX'` with your WhatsApp number (country code first, digits only).
2. Replace the placeholder name, chef, prices and copy with your own.
3. To change a photo, edit its ID in the `IMG` object at the top of `script.js`.

## Deploy with GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**, choose the `main` branch and the `/ (root)` folder, then save.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Photo credits
All photographs are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license). Photographers include Raman, Azmaan Baluch, Mario Raj, Avni, Esperanza Doronila, Chetanya Sharma, Zoshua Colah, jaikishan patel, Sadia Alam, Hatem Ramadan, Roman and Johan Mouchet. Photos are loaded directly from Unsplash, so if one is ever removed you will need to swap its ID.
