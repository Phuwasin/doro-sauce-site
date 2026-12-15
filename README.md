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

## Add Thai later
1. In `content.js`, copy the whole `en: { ... }` block, paste it after `ja`, rename it `th:` and translate.
2. In `index.html`, copy the `日本語` button and change it to `ไทย` with `onClick="{{setTh}}"`.
3. In `app.js`, add `setTh: function () { state.lang = 'th'; draw(); }` next to `setJa`, and pass it through in `buildVals` (`setTh: act.setTh`).

## Images and videos
Gray dashed boxes are placeholders. Replace each with an `<img src="images/your-photo.jpg" alt="...">` when real photos are approved.
Do not copy images or the logo from the official Oliver Sauce site without permission.
