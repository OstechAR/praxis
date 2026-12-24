# Praxis by Oakridge — website

A static site. No build step: upload the folder to GitHub and turn on Pages.

```
index.html          the frame — never needs editing for content
content.js          ALL content: videos, series, interactive pieces, tools, pages
assets/site.css     the look
assets/site.js      the engine that builds pages from content.js
pieces/             one HTML file per tool or interactive piece
404.html            shown for addresses that don't exist
```

## How the library is organised
Praxis makes different kinds of things, and the site sorts them for you:

| Kind | How the site knows |
| --- | --- |
| Film | a video with `format: 'long'` |
| Short | a video with `format: 'short'`, grouped by its `topic` |
| Course lesson | a Short with `series:` naming a series whose `kind` is `'course'` |
| Series part | a video with `series:` naming a series whose `kind` is `'series'` |
| Interactive | an entry under `interactives` |
| Tool | an entry under `tools` |

## Add or release a video
Edit `content.js`, section `videos`. Copy an existing entry and change it.

```js
{
  id: 'compound-interest',          // becomes the address: #/library/compound-interest
  title: 'The question it answers?',
  format: 'short',                  // 'short' or 'long' (a film)
  status: 'published',              // or 'upcoming' with stage: 'In production'
  date: '2026-12-21',
  youtube: 'Arl3lsiC-Ec',           // the letters after watch?v= or shorts/ in its address
  topic: 'investing',               // one of the ids under `topics`
  summary: 'One or two sentences.', // optional, as are takeaway, numbers, fine, source, tool
},
```

The picture on the card is the video's own YouTube thumbnail. The video
plays on its page when the visitor presses play; nothing loads from
YouTube's player before that. Films can also carry `length: '8:07'`.

## Add a lesson to the course, or a part to a series
Add the video as above, plus where it belongs:

```js
  series: 'money-ladder', rung: 'keep', step: 11, label: 'Lesson 9',
  worksheet: 'https://drive.google.com/file/d/.../view',   // optional
```

`step` sets the order, `label` is what the visitor sees. The worksheet file
must be shared as "Anyone with the link" or the button leads nowhere.

To start a new series or course, add an entry under `series` in `content.js`.
Its address is `#/series/<id>`; the first course also gets a menu link.

## Add an interactive piece
1. Upload its HTML file to `pieces/` (for example `pieces/pa002.html`), exactly as built.
2. In `content.js`, section `interactives`, add:

```js
{
  id: 'pa002',
  title: 'The question it answers?',
  blurb: 'One or two sentences.',
  file: 'pieces/pa002.html',
  status: 'published',        // or 'upcoming' with stage: 'In development'
  date: '2026-11-01',
  poster: { fig: '$3.40', line: 'short caption', cols: 14, groups: [[['g', 6]]] },
},
```

It appears on the Interactive page and, if it is the newest, on the home page.
Its address is `#/interactive/pa002`.

## Update a piece
Replace its file in `pieces/`. Nothing else changes.

## Add a tool or another page
Upload the HTML file to `pieces/`, then add an entry under `tools` (gets a
home-page section if it has a `heading`) or `pages` in `content.js`:

```js
{ id: 'about', label: 'About', file: 'pieces/about.html' },
```

## Posters
`fig` is the big figure, `line` the caption, `groups` the rows of blocks:
`'g'` gold (money), `'b'` blue (information), `'w'` white, `'o'` outline.
`[['g', 6], ['o', 1]]` is six gold blocks then one outline.

## Fonts and video stills
Geist is served from `assets/fonts/`, not from Google, so a page does not wait
on another address before it can show text. Its licence is
`assets/fonts/LICENSE.txt`. The interactive pieces keep their own fonts.

Video stills come from YouTube as WebP files, which are about a third of the
size of the JPEGs. Nothing needs doing per video: the site works out the
address from the video's `youtube` id and falls back to a JPEG if it must.

## If the site shows "content file didn't load"
The last edit to `content.js` has a typo — usually a missing comma between
entries or an unclosed quote. Undo the edit in GitHub's history and retry.
