# couturelf

<div align="center">
<pre>
                 ╭──╮
                 ╰┬┬╯
       +      ╭───╯╰───╮
 ▟▙  ▟▙      ╱          ╲
▄██████▄    │            │
█ ●  ● █════╪┼┼┼┼┼┼┼┼┼┼┼┼╪
█  ◡◡  █     ╲   ┊  ┊   ╱
▀██████▀      │  ┊  ┊  │
             ╱   ┊  ┊   ╲
            ╰────────────╯
                  ││
                  ││
               ═══╧╧═══
</pre>
</div>

<p align="center">
  <b>A measure book for clothes made to fit.</b><br/>
  <sub>29 measurements · A figure that shows where the tape goes · A card you can hand to your tailor</sub>
</p>

<p align="center"><b><a href="https://servicedaemon.github.io/couturelf/">Open couturelf</a></b></p>

Taking body measurements at home is harder than it looks. Where exactly does the tape go for "front waist length"? How tight is snug? Do you measure over a bra? And once you have the numbers, they end up in a notes app with no units, no date and no hint of how they were taken, so the person sewing for you has to guess. couturelf lays out a full set of 29 tailoring measurements, each with a note on where the tape goes, beside a figure that lights up the line you're on. It keeps a measure book of everyone you measure, with a dated, labelled card for each fitting, and turns any card into plain text a tailor or pattern drafter can use as is.

<p align="center">
  <img src="docs/screenshot.jpg" alt="couturelf on a laptop: the measure book with two people and their dated cards, above the measuring figure and the list of measurements" width="600">
  <img src="docs/phone.jpg" alt="couturelf on a phone: the measure book listing people and one person's cards" width="190">
</p>

## Features

- **29 measurements in five groups:** around the body, bodice and back, arms, legs and rise, and overall. Each has a short note on where the tape goes and how to hold it.
- **An interactive figure.** Hover or tap a line to find its row; focus a row and its line lights up on the figure.
- **The core ten.** Ten measurements are marked ★. If you only have time for ten, take those.
- **A measure book.** Keep everyone you measure, each with as many cards as you like. Every card has a label ("spring fitting", "after the move"), the date it was taken, and the dates it was made and last edited.
- **Inches or centimeters per card.** Switching converts what you've already typed.
- **Fit notes** on every card for things a maker should know: likes a high waist, one shoulder sits lower, wants room to move.
- **Copy the card** as plain text, ready to paste into a message to your tailor (example below).
- **Print** a filled card, or a blank worksheet with fill-in lines to measure on paper.
- **Book files.** Save the whole book to a file and open it on another device to bring everyone with you.
- **Installs like an app** on phones and computers, and works offline once you've opened it online one time.
- **Private.** Everything stays in your browser. No account, no server, no tracking.

## Installation

**Use it in your browser.** Open [servicedaemon.github.io/couturelf](https://servicedaemon.github.io/couturelf/). That's all you need.

**Install it as an app.** Open the page once while online, then:

- **iPhone or iPad (Safari):** tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the menu and choose **Install app**.
- **Chrome or Edge on a computer:** click the install icon at the right end of the address bar.
- **Safari on a Mac (macOS 14 or later):** choose **File → Add to Dock**.

After that it opens from your home screen or dock and works without a connection.

**Keep it as a single file.** Choose **Download this page** at the bottom of the page to save `couturelf.html`. Open it in any browser, any time, even offline. A downloaded copy starts with an empty book; use a book file to bring your people across.

**Host your own copy.** It's one HTML file plus icons, with no build step. Put the folder on any static host, or run `python3 -m http.server 8000` in it and open `http://localhost:8000/`.

## FAQ

**What does my tailor actually get?**
A plain-text card like this, which says how the numbers were taken:

```
MEASUREMENT CARD
Rowan · Autumn re-measure · taken November 29, 2026 · all in inches

AROUND THE BODY
  Neck ................... 14
  Bust ................... 36.5
  Underbust .............. 31
  Natural waist .......... 29
  High hip ............... 34
  Hip .................... 39.5

BODICE & BACK
  Shoulder width ......... 15.5
  Nape to waist .......... 16.25

Method: soft tape over fitted underwear, snug not tight.
Circumferences parallel to the floor; lengths taken from a
ribbon tied at the natural waist. Body measurements only,
no ease added. Height taken without shoes.
```

**Where are my measurements stored?**
In this browser's local storage, on this device. couturelf never sends them anywhere, and there is no account. The site's host only sees ordinary page requests.

**How do I get my book onto my phone, or a new computer?**
Choose **Save the book to a file**, send the file to the other device however you like (AirDrop, email to yourself, a shared folder), and choose **Open a book file** there. People and cards are merged in. If the same card exists in both places, the more recently edited copy wins.

**I installed it on my iPhone and the book is empty.**
On iPhone and iPad, a home-screen app keeps its own storage, separate from Safari. Save a book file in Safari and open it in the installed app.

**What if I clear my browser data?**
The book goes with it. Save a book file now and then, especially after a fitting.

**I deleted someone, and they came back when I opened an old book file.**
Opening a file adds what's in it. Save a fresh book file after you remove someone, and use that one from then on.

**Can I measure myself alone?**
A few circumferences, like waist and hip, are manageable with a mirror. Most of the rest, especially shoulder width, nape to waist and anything across the back, need a second pair of hands.

**Why tie a ribbon at the waist?**
It marks your natural waist (the narrowest point, where you crease when you bend sideways) and stays put while you measure. Many of the lengths start from it, so they share one starting point.

**Does it add ease?**
No. Every number is a body measurement, and the card says so. The person making the clothes adds ease for the fit and fabric they have in mind.

**Inches or centimeters?**
Either, per card. Switching converts what's already typed, so you can measure in one and send in the other.

**Can I print a blank form to fill in by hand?**
Yes. Start a new card and print it: empty rows print as lines to write on.

**Does it work without internet?**
Yes, once you've opened it online one time, or always if you downloaded the file.

**Is it free?**
Yes, and open source under the MIT license.

## Development

There's no build step: `index.html` holds the whole app, `sw.js` is the offline worker and `manifest.webmanifest` makes it installable. The service worker refreshes its offline copy of the page on every online visit. Bump the cache version in `sw.js` when you change the icons or the manifest.

## License and credits

[MIT](LICENSE). Use it however you like; keep the notice.

- Made by [Ava Bellpepper](https://github.com/servicedaemon)
- Engineering collaboration: Claude (Anthropic) and Codex (OpenAI)
