# couturelf

couturelf is a measure book for home sewists, people ordering custom clothes, tailors, and students. Keep a card for each fitting so you can come back to earlier measurements. A figure shows where to place the tape for all 29 measurements. Each card has its own label, date taken, fit notes, and choice of inches or centimeters. Print a blank worksheet or a filled card.

**[Open couturelf](https://servicedaemon.github.io/couturelf/)**

<p align="center"><img src="docs/screenshot.jpg" alt="couturelf: the measure book with two people and their dated cards, above the measuring figure and the list of measurements" width="760"></p>

The ten measurements marked ★ are the core set: if you only have time for ten, take those. Lengths are measured from a ribbon tied at the natural waist, and everything is a body measurement with no ease added, which is what most pattern drafters and tailors expect. The card says so at the bottom, so whoever receives it knows how it was taken.

## Use it online

Open [servicedaemon.github.io/couturelf](https://servicedaemon.github.io/couturelf/). Grab a soft tape and ask someone to help you measure. Tap a line on the figure or select a row to see how to take that measurement. The book saves as you go when browser storage is available. Select a person and a card in **Measure book**, or start a new card when it's time to measure again.

## Install it

- **iPhone or iPad in Safari:** Tap **Share** → **Add to Home Screen**.
- **Android in Chrome:** Open the browser menu and choose **Install app**.
- **Desktop Chrome or Edge:** Click the install icon in the address bar.
- **Safari on macOS 14 or later:** Choose **File** → **Add to Dock**.

Open the site online first so the browser can save a copy for offline use.

## Keep a copy on your computer

Choose **Download this page** beside the card controls to save `couturelf.html`. Open that file in your browser any time, even offline. The download starts with a blank book. To bring your saved people and cards with you, save a book file and open it in your downloaded copy.

## Privacy and backups

Names, measurement cards, and fit notes stay in that browser's local storage. The app never sends them anywhere. The host only sees ordinary page requests.

Use **Save the book to a file** to back up all your people and cards. On another device or browser, choose **Open a book file** to add them to the book there. If the same card is in both books, the copy edited more recently wins. An older backup can bring back a card or person you deleted, so save a fresh backup after removing someone or deleting a card.

Use **Copy the card** to share the current card as plain text, or **Print** to keep a paper copy or save a PDF. Clearing site data erases the saved book. On iPhone and iPad, the home-screen app keeps its own book in storage separate from Safari. Autosave for a downloaded file depends on how your browser handles local files.

## Development

There is no build step. Serve this folder with any static server. For example, run `python3 -m http.server 8000` from the repository and open `http://localhost:8000/`. The service worker refreshes its offline copy of the page on every online visit. Bump the cache version in `sw.js` when you change the icons or the manifest.

## License

[MIT](LICENSE)
