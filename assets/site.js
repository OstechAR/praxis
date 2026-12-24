/* Praxis by Oakridge — site engine.
   Reads content.js and builds every page from it. Adding content never
   needs a change here: edit content.js and drop files into pieces/. */
(() => {
'use strict';

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);

/* The Praxis coin: a P with a straight stem and a rounded bowl inside two rings. */
const EMBLEM = '<svg viewBox="-1 -1 2 2" aria-hidden="true"><circle r="1" fill="#D4AF37"/><circle r=".865" fill="none" stroke="#000" stroke-opacity=".38" stroke-width=".035"/><circle r=".785" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".02"/><path fill="#000" fill-rule="evenodd" d="M-.48 .61H-.245V.165H.095A.375 .38 0 0 0 .095-.595H-.48ZM-.245-.378H.135V-.055H-.245Z"/></svg>';

for (const el of document.querySelectorAll('[data-brand]')) {
  el.innerHTML = EMBLEM + '<b>Praxis</b> <span>by Oakridge</span>';
  el.setAttribute('aria-label', 'Praxis by Oakridge, home');
}

/* ---------- Content ---------- */
const C = window.PRAXIS;
if (!C) {
  $('#view').innerHTML = `<div class="wrap notice">
    <h1>The site’s content file didn’t load.</h1>
    <p class="lede">Check the last edit to <code>content.js</code>. The usual cause is a missing comma between entries, or a missing quote mark or bracket.</p>
  </div>`;
  return;
}
const LINKS = C.links || {};
const VIDEOS = C.videos || [];
const SERIES = C.series || [];
const TOPICS = C.topics || [];
const PIECES = C.interactives || [];
const TOOLS = C.tools || [];
const EXTRA = C.pages || [];

const isLive = (x) => x.status !== 'upcoming';
const newestFirst = (list) => list.filter(isLive).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
const notYet = (list) => list.filter((x) => !isLive(x));

/* ---------- Kinds of content ---------- */
const isFilm = (v) => v.format === 'long';
const seriesOf = (v) => SERIES.find((s) => s.id === v.series);
const isLesson = (v) => (seriesOf(v) || {}).kind === 'course';
const inSeries = (s) => VIDEOS.filter((v) => v.series === s.id && isLive(v)).sort((a, b) => (a.step || 0) - (b.step || 0));
const COURSES = SERIES.filter((s) => s.kind === 'course');
const kindOf = (v) => (isFilm(v) ? 'Film' : isLesson(v) ? 'Lesson' : 'Short');
const tagOf = (v) => v.label || kindOf(v);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
}

function blocks(spec) {
  return spec.map(([kind, n]) => Array.from({ length: n }, () => `<i class="blk ${esc(kind)}"></i>`).join('')).join('');
}

function poster(item, wide) {
  const p = item.poster || { fig: '', line: '', cols: 10, groups: [] };
  const cls = ['poster', wide ? 'wide' : '', isLive(item) ? '' : 'pending'].join(' ').trim();
  return `<div class="${cls}" aria-hidden="true"><div class="poster-in">
    <div><div class="fig">${esc(p.fig)}</div><div class="line">${esc(p.line)}</div></div>
    <div class="blockset">${(p.groups || []).map((g) => `<div class="blocks" style="--cols:${Number(p.cols) || 10}">${blocks(g)}</div>`).join('')}</div>
  </div></div>`;
}

/* ---------- YouTube: a still image first, the player only on request ---------- */
const ytId = (v) => (/^[\w-]{6,20}$/.test(v.youtube || '') ? v.youtube : '');
// YouTube keeps WebP stills, about a third of the size of the JPEGs, under vi_webp.
const ytStill = (id, file) => `https://i.ytimg.com/${file.endsWith('.webp') ? 'vi_webp' : 'vi'}/${id}/${file}`;
const watchUrl = (v) => (ytId(v) ? (isFilm(v) ? `https://www.youtube.com/watch?v=${ytId(v)}` : `https://www.youtube.com/shorts/${ytId(v)}`) : v.url || '');

function stillImg(v, wide) {
  const id = ytId(v);
  // Tried in order. A Short with no custom thumbnail has no "oardefault"; "oar2" is a
  // clean vertical frame. The JPEGs are for a browser that cannot show WebP.
  const files = wide ? ['hq720.webp', 'hq720.jpg', 'hqdefault.jpg'] : ['oardefault.webp', 'oar2.webp', 'oar2.jpg', 'hqdefault.jpg'];
  const [first, ...spare] = files.map((f) => ytStill(id, f));
  return `<img src="${first}" data-alt-src="${spare.join('|')}" alt="" loading="lazy" decoding="async">`;
}

/* The picture on a card: the video's own still when it has one, otherwise its block poster. */
function still(v, wide) {
  if (!ytId(v) || !isLive(v)) return poster(v, wide);
  return `<div class="poster still${wide ? ' wide' : ''}" aria-hidden="true">${stillImg(v, wide)}${v.length ? `<span class="len">${esc(v.length)}</span>` : ''}</div>`;
}

const PLAY = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>';

function player(v) {
  const wide = isFilm(v);
  if (!ytId(v)) return poster(v, wide);
  return `<div class="player${wide ? ' wide' : ''}">
    <button type="button" data-play="${esc(ytId(v))}" data-title="${esc(v.title)}" aria-label="Play the video: ${esc(v.title)}">${stillImg(v, wide)}${PLAY}</button>
  </div>`;
}

// YouTube answers a missing still with a tiny grey placeholder, not an error.
function swapStill(img) {
  const spare = ((img.dataset && img.dataset.altSrc) || '').split('|').filter(Boolean);
  if (!spare.length) return;
  const next = spare.shift();
  if (spare.length) img.dataset.altSrc = spare.join('|'); else delete img.dataset.altSrc;
  img.src = next;
}
document.addEventListener('load', (e) => {
  const img = e.target;
  if (img.tagName === 'IMG' && img.dataset.altSrc && img.naturalWidth <= 120) swapStill(img);
}, true);
document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') swapStill(e.target); }, true);

/* ---------- Cards ---------- */
function videoCard(v) {
  const wide = isFilm(v);
  const inner = `${still(v, wide)}
    <div><h3>${esc(v.title)}</h3>
    <div class="meta"><span>${esc(tagOf(v))}</span><span>${esc(isLive(v) ? formatDate(v.date) : v.stage || 'Coming up')}</span></div></div>`;
  const cls = 'card' + (wide ? ' wide' : '');
  return isLive(v) ? `<a class="${cls}" href="#/library/${esc(v.id)}">${inner}</a>` : `<div class="${cls}">${inner}</div>`;
}

function filmCard(v) {
  return `<a class="film" href="#/library/${esc(v.id)}">${still(v, true)}
    <div><h3>${esc(v.title)}</h3>
    <div class="meta"><span>Film${v.length ? ', ' + esc(v.length) : ''}</span><span>${esc(formatDate(v.date))}</span></div></div></a>`;
}

function pieceCard(p) {
  const inner = `${poster(p, true)}
    <div><h3>${esc(p.title)}</h3>
    ${p.blurb ? `<p>${esc(p.blurb)}</p>` : ''}
    ${isLive(p) ? '' : `<div class="meta">${esc(p.stage || 'Coming up')}</div>`}</div>`;
  return isLive(p) ? `<a class="piece" href="#/interactive/${esc(p.id)}">${inner}</a>` : `<div class="piece">${inner}</div>`;
}

function seriesCount(s) {
  const n = inSeries(s).length;
  if (s.kind === 'course') return s.planned && s.planned > n ? `${n} of ${s.planned} lessons out` : plural(n, 'lesson');
  return plural(n, 'part') + (s.film ? ' and a film' : '');
}

function seriesPicture(s) {
  const film = VIDEOS.find((v) => v.id === s.film && isLive(v));
  if (s.poster) return poster(s, true);
  if (film) return still(film, true);
  return poster({ poster: { fig: String(inSeries(s).length), line: 'videos', cols: 10, groups: [] } }, true);
}

/* A course or series, shown as one band: what it is on the left, its picture on the right. */
function seriesBand(s, heading = 'h3') {
  const first = inSeries(s)[0];
  const course = s.kind === 'course';
  return `<div class="split band">
    <div>
      <p class="kicker">${course ? 'Course' : 'Series'}<span>${esc(seriesCount(s))}</span></p>
      <${heading} class="band-title">${esc(s.title)}</${heading}>
      ${s.blurb ? `<p class="lede">${esc(s.blurb)}</p>` : ''}
      <div class="actions">
        <a class="btn primary" href="#/series/${esc(s.id)}">${course ? 'Open the course' : 'See the series'}</a>
        ${first ? `<a class="btn" href="#/library/${esc(first.id)}">Start with ${esc((first.label || 'the first video').toLowerCase())}</a>` : ''}
      </div>
    </div>
    <a href="#/series/${esc(s.id)}" tabindex="-1" aria-hidden="true">${seriesPicture(s)}</a>
  </div>`;
}

/* ---------- Pages ---------- */
function renderHome() {
  const film = newestFirst(VIDEOS.filter(isFilm))[0];
  const shorts = newestFirst(VIDEOS.filter((v) => !isFilm(v) && !isLesson(v))).slice(0, 5);
  const course = COURSES.find((s) => inSeries(s).length);
  const piece = newestFirst(PIECES)[0];
  const tool = TOOLS[0];
  const interest = Array.from({ length: 25 }, (_, i) => `<i class="blk g" style="--i:${i}"></i>`).join('');
  return `
  <div class="wrap">
    <section class="hero">
      <div>
        <h1>Start with<br>a question.</h1>
        <p class="lede">Follow where it leads. Praxis makes short, visual explanations of how money actually works, and free tools to run the numbers yourself.</p>
        <div class="actions">
          <a class="btn primary" href="#/library">Browse the library</a>
          ${tool ? `<a class="btn" href="#/${esc(tool.id)}">Open the ${esc(tool.label.toLowerCase())}</a>` : ''}
        </div>
      </div>
      <div class="stage">
        <p class="q">Why is 8% interest high?</p>
        <div class="stack" role="img" aria-label="Borrow $100,000 at 8% and pay back about $125,182.">
          <div class="interest">${interest}</div>
          <div class="borrowed">${blocks([['b', 100]])}</div>
        </div>
        <div class="legend">
          <div><i class="dot b"></i>Borrowed<b>$100,000</b></div>
          <div><i class="dot g"></i>Interest<b>$25,182</b></div>
        </div>
        <p class="cap">Interest only for a year, then paid off over four. Each block is $1,000.</p>
      </div>
    </section>

    ${film ? `<section class="section">
      <div class="split feature">
        <a href="#/library/${esc(film.id)}" tabindex="-1" aria-hidden="true">${still(film, true)}</a>
        <div>
          <p class="kicker">Latest film<span>${esc(film.length || '')}</span></p>
          <h2>${esc(film.title)}</h2>
          ${film.takeaway || film.summary ? `<p class="lede">${esc(film.takeaway || film.summary)}</p>` : ''}
          <div class="actions">
            <a class="btn primary" href="#/library/${esc(film.id)}">Watch the film</a>
            <a class="btn" href="#/library" data-show="films">All films</a>
          </div>
        </div>
      </div>
    </section>` : ''}

    ${course ? `<section class="section">${seriesBand(course, 'h2')}</section>` : ''}

    ${shorts.length ? `<section class="section">
      <div class="section-head">
        <h2>Latest Shorts</h2>
        <a class="text-link" href="#/library" data-show="shorts">See all Shorts</a>
      </div>
      <div class="shelf">${shorts.map(videoCard).join('')}</div>
    </section>` : ''}

    ${piece ? `<section class="section">
      <div class="split">
        <div>
          <p class="kicker">Interactive</p>
          <h2>${esc(piece.title)}</h2>
          ${piece.blurb ? `<p class="lede">${esc(piece.blurb)}</p>` : ''}
          <div class="actions">
            <a class="btn primary" href="#/interactive/${esc(piece.id)}">Start the interactive piece</a>
            ${PIECES.length > 1 ? '<a class="btn" href="#/interactive">See all interactive pieces</a>' : ''}
          </div>
        </div>
        <a href="#/interactive/${esc(piece.id)}" tabindex="-1" aria-hidden="true">${poster(piece, true)}</a>
      </div>
    </section>` : ''}

    ${TOOLS.filter((t) => t.heading).map((t) => `<section class="section">
      <div class="split">
        <div>
          <h2>${esc(t.heading)}</h2>
          ${t.blurb ? `<p class="lede">${esc(t.blurb)}</p>` : ''}
          <div class="actions"><a class="btn primary" href="#/${esc(t.id)}">Open the ${esc(t.label.toLowerCase())}</a></div>
        </div>
        ${t.features ? `<ul class="calc-list">${t.features.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join('')}</ul>` : ''}
      </div>
    </section>`).join('')}
  </div>`;
}

/* The library is everything Praxis makes, sorted by the kind of thing it is. */
const libraryState = { show: 'all' };

function shortsByTopic(list) {
  const named = TOPICS.map(([id, label]) => [label, list.filter((v) => v.topic === id)]);
  const known = new Set(TOPICS.map(([id]) => id));
  const rest = list.filter((v) => !known.has(v.topic));
  return [...named, ['More', rest]].filter(([, items]) => items.length);
}

function renderLibrary() {
  const films = newestFirst(VIDEOS.filter(isFilm));
  const shorts = newestFirst(VIDEOS.filter((v) => !isFilm(v) && !isLesson(v)));
  const sets = SERIES.filter((s) => inSeries(s).length);
  const pieces = newestFirst(PIECES);
  const next = notYet(VIDEOS);

  const kinds = [
    ['films', 'Films', films.length],
    ['sets', COURSES.length ? 'Courses and series' : 'Series', sets.length],
    ['shorts', 'Shorts', shorts.length],
    ['interactive', 'Interactive', pieces.length],
  ].filter(([, , n]) => n);
  const show = kinds.some(([k]) => k === libraryState.show) ? libraryState.show : 'all';
  const on = (k) => show === 'all' || show === k;
  const chips = [['all', 'All'], ...kinds]
    .map(([k, label, n]) => `<button type="button" data-show="${k}" aria-pressed="${k === show}">${label}${n ? `<span>${n}</span>` : ''}</button>`).join('');
  const lessons = COURSES.reduce((n, s) => n + inSeries(s).length, 0);

  return `
  <div class="wrap">
    <header class="page-head">
      <h1>Library</h1>
      <p class="lede">Everything Praxis makes, sorted by what it is. Each one starts with a single question.</p>
      ${kinds.length > 1 ? `<div class="filters" role="group" aria-label="Show">${chips}</div>` : ''}
    </header>

    ${on('films') && films.length ? `<section class="group">
      <div class="group-head"><h2>Films</h2><p>Longer stories that follow one question all the way through.</p></div>
      <div class="films">${films.map(filmCard).join('')}</div>
    </section>` : ''}

    ${on('sets') && sets.length ? `<section class="group">
      <div class="group-head"><h2>${COURSES.length ? 'Courses and series' : 'Series'}</h2><p>Videos made to be watched in order.</p></div>
      <div class="bands">${sets.map((s) => seriesBand(s)).join('')}</div>
    </section>` : ''}

    ${on('shorts') && shorts.length ? `<section class="group">
      <div class="group-head"><h2>Shorts</h2><p>One question, answered in under a minute.${lessons ? ` Course lessons are kept with their course.` : ''}</p></div>
      ${shortsByTopic(shorts).map(([label, items]) => `<h3 class="topic">${esc(label)}<span>${items.length}</span></h3>
      <div class="shelf">${items.map(videoCard).join('')}</div>`).join('')}
    </section>` : ''}

    ${on('interactive') && pieces.length ? `<section class="group">
      <div class="group-head"><h2>Interactive</h2><p>Explanations you move through yourself, at your own speed.</p></div>
      <div class="pieces">${pieces.map(pieceCard).join('')}</div>
    </section>` : ''}

    ${show === 'all' && next.length ? `<section class="group"><div class="group-head"><h2>Coming up</h2></div><div class="shelf">${next.map(videoCard).join('')}</div></section>` : ''}
  </div>`;
}

const BACK_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

function lessonRow(v) {
  return `<li><a class="lesson" href="#/library/${esc(v.id)}">
    <span class="n">${esc(v.label || kindOf(v))}</span>
    <span class="t"><b>${esc(v.title)}</b>${v.summary ? `<span>${esc(v.summary)}</span>` : ''}</span>
    <span class="go" aria-hidden="true">Watch</span>
  </a></li>`;
}

function renderSeries(s) {
  const items = inSeries(s);
  const course = s.kind === 'course';
  const film = VIDEOS.find((v) => v.id === s.film && isLive(v));
  const rungs = (s.rungs || []).map((r) => ({ ...r, items: items.filter((v) => v.rung === r.id) }));
  const loose = items.filter((v) => !rungs.some((r) => r.id === v.rung));
  const left = s.planned && s.planned > items.length ? s.planned - items.length : 0;
  return `
  <div class="wrap">
    <a class="back" href="#/library">${BACK_ICON}Library</a>
    <header class="page-head series-head">
      <div>
        <p class="kicker">${course ? 'Course' : 'Series'}<span>${esc(seriesCount(s))}</span></p>
        <h1>${esc(s.title)}</h1>
        ${s.blurb ? `<p class="lede">${esc(s.blurb)}</p>` : ''}
        ${s.audience ? `<p class="lede small">${esc(s.audience)}</p>` : ''}
        <div class="actions">
          ${items[0] ? `<a class="btn primary" href="#/library/${esc(items[0].id)}">Start with ${esc((items[0].label || 'the first video').toLowerCase())}</a>` : ''}
          ${film ? `<a class="btn" href="#/library/${esc(film.id)}">Watch the film</a>` : ''}
        </div>
      </div>
      ${s.poster ? poster(s, true) : ''}
    </header>

    ${film ? `<section class="group">
      <div class="group-head"><h2>The film</h2></div>
      <div class="films">${filmCard(film)}</div>
    </section>` : ''}

    ${rungs.map((r) => `<section class="group rung">
      <div class="group-head"><h2>${esc(r.title)}<span>${esc(r.range || '')}</span></h2>${r.covers ? `<p>${esc(r.covers)}</p>` : ''}</div>
      ${r.items.length ? `<ol class="lessons">${r.items.map(lessonRow).join('')}</ol>` : '<p class="empty">These lessons aren’t out yet.</p>'}
    </section>`).join('')}

    ${loose.length ? `<section class="group">
      ${rungs.length || film ? `<div class="group-head"><h2>${film ? 'The Shorts' : 'More'}</h2></div>` : ''}
      ${course ? `<ol class="lessons">${loose.map(lessonRow).join('')}</ol>` : `<div class="shelf">${loose.map(videoCard).join('')}</div>`}
    </section>` : ''}

    ${left ? `<p class="fine after">${plural(left, 'more video')} to come in this course.</p>` : ''}
    ${s.fine ? `<p class="fine after">${esc(s.fine)}</p>` : ''}
  </div>`;
}

function renderVideo(v) {
  const s = seriesOf(v);
  const items = s ? inSeries(s) : [];
  const at = items.indexOf(v);
  const prev = at > 0 ? items[at - 1] : null;
  const next = at >= 0 && at < items.length - 1 ? items[at + 1] : null;
  const film = VIDEOS.find((x) => x.id === (v.film || (s && s.film)) && isLive(x) && x !== v);
  const url = watchUrl(v);
  const where = s
    ? `${v.label ? esc(v.label) + ' of ' : 'Part of '}<a href="#/series/${esc(s.id)}">${esc(s.title)}</a>`
    : esc(kindOf(v)) + (v.length ? ', ' + esc(v.length) : '');
  const buttons = [
    next ? `<a class="btn primary" href="#/library/${esc(next.id)}">Next: ${esc(next.label || next.title)}</a>` : '',
    v.worksheet ? `<a class="btn" href="${esc(v.worksheet)}" target="_blank" rel="noopener">Free worksheet</a>` : '',
    film ? `<a class="btn" href="#/library/${esc(film.id)}">Watch the full film</a>` : '',
    v.tool ? `<a class="btn" href="#/${esc(v.tool.page)}">${esc(v.tool.label)}</a>` : '',
    url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${ytId(v) ? 'Watch on YouTube' : 'Watch the video'}</a>` : '',
  ].filter(Boolean).join('');
  return `
  <div class="wrap">
    <a class="back" href="${s ? `#/series/${esc(s.id)}` : '#/library'}">${BACK_ICON}${s ? esc(s.title) : 'Library'}</a>
    <article class="video${isFilm(v) ? ' long' : ''}">
      ${player(v)}
      <div>
        <h1>${esc(v.title)}</h1>
        <p class="when">${where}. Published ${formatDate(v.date)}.</p>
        ${v.summary ? `<p class="summary">${esc(v.summary)}</p>` : ''}
        ${v.takeaway ? `<p class="takeaway">${esc(v.takeaway)}</p>` : ''}
        ${buttons ? `<div class="actions">${buttons}</div>` : ''}
        ${v.numbers ? `<dl class="numbers">${v.numbers.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl>` : ''}
        ${v.fine ? `<p class="fine">${esc(v.fine)}</p>` : ''}
        ${v.source ? `<p class="fine">Source: <a href="${esc(v.source.url)}" target="_blank" rel="noopener">${esc(v.source.label)}</a></p>` : ''}
        ${s && s.fine ? `<p class="fine">${esc(s.fine)}</p>` : ''}
        ${prev ? `<p class="fine"><a href="#/library/${esc(prev.id)}">Previous: ${esc(prev.label ? prev.label + ', ' : '')}${esc(prev.title)}</a></p>` : ''}
      </div>
    </article>
  </div>`;
}

function renderInteractive() {
  const out = newestFirst(PIECES);
  const next = notYet(PIECES);
  return `
  <div class="wrap">
    <header class="page-head">
      <h1>Interactive</h1>
      <p class="lede">Explanations you move through yourself, at your own speed.</p>
    </header>
    <section class="group">
      <h2 class="sr">Available now</h2>
      ${out.length ? `<div class="pieces">${out.map(pieceCard).join('')}</div>` : '<p class="empty">Nothing published here yet.</p>'}
    </section>
    ${next.length ? `<section class="group"><h2>Coming up</h2><div class="pieces">${next.map(pieceCard).join('')}</div></section>` : ''}
  </div>`;
}

function renderMissing() {
  return `
  <div class="wrap">
    <header class="page-head">
      <h1>Page not found</h1>
      <p class="lede">There’s nothing at this address. It may have moved, or the link may be mistyped.</p>
      <div class="actions"><a class="btn primary" href="#/">Go to the home page</a><a class="btn" href="#/library">Browse the library</a></div>
    </header>
  </div>`;
}

/* ---------- Embedded pieces: each is its own file, shown under the site bar ---------- */
const embedHosts = {};

function mountEmbed(item) {
  let host = embedHosts[item.file];
  if (host) return host;
  host = document.createElement('div');
  host.className = 'embed';
  $('#embeds').appendChild(host);
  embedHosts[item.file] = host;

  const frame = document.createElement('iframe');
  frame.title = item.title || item.label || '';
  frame.addEventListener('load', () => {
    if (!item.hideInside) return;
    try {
      const style = frame.contentDocument.createElement('style');
      style.textContent = item.hideInside + '{display:none!important}';
      frame.contentDocument.head.appendChild(style);
    } catch (e) { /* the piece is on another address: leave it as it is */ }
  });
  frame.src = item.file;
  host.appendChild(frame);

  // On the live site, say so plainly if the file was never uploaded.
  if (/^https?:$/.test(location.protocol) && window.fetch) {
    fetch(item.file, { method: 'HEAD' }).then((r) => {
      if (r.status !== 404) return;
      host.innerHTML = `<div class="fallback wrap">
        <h1>This page’s file is missing.</h1>
        <p class="lede">The site expected <code>${esc(item.file)}</code>. Upload it, or correct the file name in content.js.</p>
      </div>`;
    }).catch(() => {});
  }
  return host;
}

/* ---------- Router ---------- */
function resolve(path) {
  const [first = '', second] = path.split('/');
  if (!first) return { nav: '', title: '', html: renderHome };
  if (first === 'library') {
    if (!second) return { nav: 'library', title: 'Library', html: renderLibrary };
    const v = VIDEOS.find((x) => x.id === second && isLive(x));
    if (v) return { nav: 'library', title: v.title, html: () => renderVideo(v) };
  }
  if (first === 'series') {
    const s = SERIES.find((x) => x.id === second && inSeries(x).length);
    if (s) return { nav: s.kind === 'course' ? 'series/' + s.id : 'library', title: s.title, html: () => renderSeries(s) };
  }
  if (first === 'interactive' && PIECES.length) {
    if (!second) return { nav: 'interactive', title: 'Interactive', html: renderInteractive };
    const p = PIECES.find((x) => x.id === second && isLive(x));
    if (p) return { nav: 'interactive', title: p.title, embed: p };
  }
  const page = !second && [...TOOLS, ...EXTRA].find((x) => x.id === first);
  if (page) return { nav: page.id, title: page.title || page.label, embed: page };
  return { nav: '', title: 'Page not found', html: renderMissing };
}

const state = { path: '' };

function readHash() {
  try { return decodeURIComponent((location.hash || '').replace(/^#\/?/, '')).replace(/\/+$/, ''); } catch (e) { return ''; }
}

function navigate(path, push = true) {
  state.path = path;
  if (push) {
    try { history.pushState(null, '', '#/' + path); } catch (e) { /* address bar unavailable: the page still changes */ }
  }
  render(true);
}

function render(moved) {
  const page = resolve(state.path);
  const view = $('#view');
  const isEmbed = Boolean(page.embed);

  document.documentElement.classList.toggle('embed-mode', isEmbed);
  view.hidden = isEmbed;
  $('#foot').hidden = isEmbed;
  $('#embeds').hidden = !isEmbed;
  for (const host of Object.values(embedHosts)) host.hidden = true;

  if (isEmbed) mountEmbed(page.embed).hidden = false;
  else {
    view.innerHTML = page.html();
    // The first pictures are on screen as the page opens: fetch them straight away, not lazily.
    [...view.querySelectorAll('img[loading="lazy"]')].slice(0, 2).forEach((img, i) => { img.loading = 'eager'; if (!i) img.fetchPriority = 'high'; });
  }

  for (const a of document.querySelectorAll('#site-nav a')) {
    if (a.dataset.page === page.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  document.title = page.title ? page.title + ' | Praxis by Oakridge' : 'Praxis by Oakridge';
  if (moved) {
    window.scrollTo(0, 0);
    if (!isEmbed) view.focus({ preventScroll: true });
  }
}

document.addEventListener('click', (e) => {
  const play = e.target.closest('[data-play]');
  if (play) {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(play.dataset.play)}?autoplay=1&rel=0&playsinline=1`;
    frame.title = play.dataset.title || 'Video';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    play.replaceWith(frame);
    return;
  }
  const show = e.target.closest('[data-show]');
  if (show) {
    libraryState.show = show.dataset.show;
    if (show.tagName === 'BUTTON') { render(false); return; }
  }
  // "Skip to content" moves focus only: "#view" must not reach the router as a page address.
  if (e.target.closest('.skip')) {
    e.preventDefault();
    const view = $('#view');
    const to = view.hidden ? [...document.querySelectorAll('#embeds iframe')].find((f) => f.offsetParent) : view;
    if (to) to.focus();
    return;
  }
  const a = e.target.closest('a[href^="#/"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  navigate(a.getAttribute('href').replace(/^#\/?/, '').replace(/\/+$/, ''));
});
const onAddressChange = () => { const p = readHash(); if (p !== state.path) navigate(p, false); };
window.addEventListener('popstate', onAddressChange);
window.addEventListener('hashchange', onAddressChange);

/* ---------- Menus ---------- */
const menu = [
  { id: 'library', label: 'Library' },
  ...COURSES.filter((s) => inSeries(s).length).slice(0, 1).map((s) => ({ id: 'series/' + s.id, label: 'Course' })),
  ...TOOLS.map((t) => ({ id: t.id, label: t.label })),
  ...(PIECES.length ? [{ id: 'interactive', label: 'Interactive' }] : []),
  ...EXTRA.map((p) => ({ id: p.id, label: p.label })),
];
{ const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear(); }
$('#site-nav').innerHTML = menu.map((m) => `<a href="#/${esc(m.id)}" data-page="${esc(m.id)}">${esc(m.label)}</a>`).join('');
$('#foot-nav').innerHTML = menu.map((m) => `<a href="#/${esc(m.id)}">${esc(m.label)}</a>`).join('')
  + (LINKS.youtube ? `<a href="${esc(LINKS.youtube)}" target="_blank" rel="noopener">YouTube</a>` : '');

state.path = readHash();
render(false);
})();

/* A video starts sooner if the browser has already reached YouTube. Do that the
   moment a play button is pointed at, touched or focused, and only then. */
let warmed = false;
function warmVideo(e) {
  if (warmed || !e.target.closest || !e.target.closest('[data-play]')) return;
  warmed = true;
  for (const host of ['https://www.youtube-nocookie.com', 'https://i.ytimg.com']) {
    const link = document.createElement('link');
    link.rel = 'preconnect'; link.href = host;
    document.head.appendChild(link);
  }
}
for (const type of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(type, warmVideo, { passive: true });
