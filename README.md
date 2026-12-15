# Doro Sauce – clickable prototype

PROTOTYPE – not a working site. Made for CEP @ Shibaura Institute of Technology × Oliver Sauce.

## Run it on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.
To test on a phone, connect it to the same Wi-Fi and open `http://<your-computer-IP>:8000`
(or make a QR code that points to that address).

You can also double-click `index.html`; it works without a server too.

## Files

| File | What it is | Who edits it |
|---|---|---|
| `content.js` | **All text**, English and 日本語 | Anyone: change the words between quotes |
| `index.html` | Page layout (sections, cards, colors) | Designers |
| `styles.css` | Background texture, hover effects | Designers |
| `app.js` | Small script that fills the layout with text | Usually nobody |

In `index.html`, `{{t.hero.title}}` means "the text `hero.title` from content.js, in the chosen language".

## Thai (ภาษาไทย)
The ไทย button works, but the text is not translated yet.
In `content.js`, find the `th: { ... }` block and replace every `"TODO(th): ..."` with Thai.
Search the file for `TODO(th)` to find what is left.

## Online version (GitHub Pages)
https://phuwasin.github.io/doro-sauce-site/

Every push to `main` updates it within a minute or two.
One-time setup: GitHub repo → Settings → Pages → "Deploy from a branch" → `main` / `(root)` → Save.
The empty `.nojekyll` file tells GitHub to serve the files as they are.

## Images and videos
Gray dashed boxes are placeholders. Replace each with an `<img src="images/your-photo.jpg" alt="...">` when real photos are approved.
Do not copy images or the logo from the official Oliver Sauce site without permission.
