# couturelf

couturelf is a fitting-room measurement card for home sewists, people ordering custom clothes, tailors, and students. It guides you through 29 measurements with a figure that shows where to place the tape. You can work in inches or centimeters, add fit notes, and print a blank worksheet or a filled card.

**[Open couturelf](https://servicedaemon.github.io/couturelf/)**

<p align="center"><img src="docs/screenshot.jpg" alt="couturelf: the measuring figure beside the list of measurements, with a few filled in" width="760"></p>

The ten measurements marked ★ are the core set: if you only have time for ten, take those. Lengths are measured from a ribbon tied at the natural waist, and everything is a body measurement with no ease added, which is what most pattern drafters and tailors expect. The card says so at the bottom, so whoever receives it knows how it was taken.

## Use it online

Open [servicedaemon.github.io/couturelf](https://servicedaemon.github.io/couturelf/). Grab a soft tape and ask someone to help you measure. Tap a line on the figure or select a row to see how to take that measurement. The card saves as you go when browser storage is available.

## Install it

- **iPhone or iPad in Safari:** Tap **Share** → **Add to Home Screen**.
- **Android in Chrome:** Open the browser menu and choose **Install app**.
- **Desktop Chrome or Edge:** Click the install icon in the address bar.
- **Safari on macOS 14 or later:** Choose **File** → **Add to Dock**.

Open the site online first so the browser can save a copy for offline use.

## Keep a copy on your computer

Choose **Download this page** beside the card controls to save `couturelf.html`. Open that file in your browser any time, even offline. The download contains a blank tool. To keep the measurements you already entered, use **Copy the card** or **Print**.

## Privacy and backups

Your measurements and fit notes stay in that browser's local storage. The app never sends them anywhere. The host only sees ordinary page requests.

Use **Copy the card** to paste a plain-text copy somewhere you can find it again, or use **Print** to keep a paper copy or save a PDF. Clearing site data erases the saved card. On iPhone and iPad, the home-screen app keeps its own card in storage separate from Safari. Autosave for a downloaded file depends on how your browser handles local files.

## Development

There is no build step. Serve this folder with any static server. For example, run `python3 -m http.server 8000` from the repository and open `http://localhost:8000/`. The service worker refreshes its offline copy of the page on every online visit. Bump the cache version in `sw.js` when you change the icons or the manifest.

## License

[MIT](LICENSE)
