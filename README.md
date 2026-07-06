# Eddha Chikankari — catalogue prototype

A static catalogue website for a hand-embroidered chikankari suit & saree
business. **Prototype / client sample** — there is no online payment; the site
is a catalogue plus contact details.

**Live:** https://angirashukla.github.io/eddha-chikankari/

- Plain HTML + CSS + vanilla JavaScript. No build step, no dependencies.
- Aesthetic: "chikankari-muslin" — ivory / blush / sage, Cormorant Garamond +
  Mukta fonts, hand-drawn white-floral (buti) motifs.

---

## Edit the catalogue

Everything you'll normally change lives in **`assets/js/products.js`**.
Each product looks like this:

```js
{
  name: "Gulbahar Anarkali Suit",
  category: "suit",          // "suit" or "saree"
  price: "₹6,800",           // any text, shown as-is
  fabric: "Cotton mulmul",
  color: "Ivory",
  description: "One short line about the piece.",
  tags: ["new"],             // ["new"] shows a NEW badge; [] for none
  image: ""                  // "" = auto-drawn motif tile; or a photo path
}
```

- **Add a product:** copy a block, edit the fields.
- **Remove one:** delete its block.
- **Change a price:** edit the `price` text.

### Adding real photos

1. Put the image files in `assets/img/` (e.g. `gulbahar.jpg`).
2. Set that product's `image` to the path, e.g. `image: "assets/img/gulbahar.jpg"`.

Photos crop to a 3:4 (portrait) frame. Any product with an empty `image`
shows an auto-generated pastel motif tile instead.

### Contact details

Open `index.html`, find the `<!-- REPLACE -->` comments in the **Contact**
section, and swap in the real WhatsApp number, phone, email, Instagram and
address. (The WhatsApp link uses the number in international format with no
`+` or spaces, e.g. `https://wa.me/919812345678`.)

---

## Preview locally

Open `index.html` in a browser. For fonts/assets to behave exactly as hosted,
serve it instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Deploy / update (GitHub Pages)

This repo is already published via GitHub Pages (branch `main`, root folder).

**To publish changes**, from the project folder:

```bash
git add .
git commit -m "Update catalogue"
git push
```

Changes go live in about a minute.

**Prefer no command line?** On github.com open the repo → **Add file → Upload
files** → drag the changed files in → **Commit changes**.
