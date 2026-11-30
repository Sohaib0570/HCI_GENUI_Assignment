import { moods, products, money } from './moods.js';
import { watchSVG } from './watch.js';
import { setupCamera } from './camera.js';

const $ = selector => document.querySelector(selector);
let currentMood = Object.hasOwn(moods, new URLSearchParams(location.search).get('mood')) ? new URLSearchParams(location.search).get('mood') : 'neutral';
let expanded = false;
const getProduct = id => products.find(p => p.id === id);

function productCard(p, index) {
  return `<article class="product-card"><button class="product-visual" data-product="${p.id}" aria-label="View ${p.name}"><span class="product-index">0${index + 1} / MOMENT ORIGINALS</span>${watchSVG(p)}<span class="round-arrow" aria-hidden="true">↗</span></button><div class="product-caption"><div><span class="eyebrow">${p.category}</span><h3><button class="text-button" data-product="${p.id}">${p.name}</button></h3></div><span>${money(p.price)}</span></div></article>`;
}

function render() {
  const m = moods[currentMood], featured = getProduct(m.featured);
  document.body.dataset.mood = currentMood;
  document.querySelectorAll('[data-select-mood]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.selectMood === currentMood)));
  $('#storefront').innerHTML = `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy"><span class="eyebrow"><span class="line"></span> ${m.eyebrow}</span><h1 id="hero-title">${m.title}</h1><p>${m.description}</p><a class="primary" href="#collection">${m.cta} <span>↗</span></a><div class="hero-footnote"><span class="mini-clock">◷</span> Thoughtfully made. Comfortably yours.</div></div>
    <div class="hero-stage"><div class="stage-circle"></div><span class="stage-caption">THE MOMENT COLLECTION / 2026</span><span class="orbit-label">EVERY SECOND, YOURS.</span><span class="hero-spark" aria-hidden="true">✳</span>${watchSVG(featured, `${featured.name}, featured watch in the ${m.label.toLowerCase()} experience`)}<button class="featured-tag" data-product="${featured.id}"><span><small>MEET YOUR COMPANION</small><strong>${featured.name}</strong><span>${money(featured.price)}</span></span><span>↗</span></button><div class="stage-bottom"><span>DESIGNED TO GO WITH YOU</span><span>0${products.indexOf(featured) + 1} — 03</span></div></div>
  </section>
  <div class="perspective"><span><i></i> ${m.tag}</span><p>${m.note}</p><button class="text-button" id="why-theme">Why this experience? ↗</button></div>
  <section class="collection" id="collection" aria-labelledby="collection-title"><div class="section-heading"><div><span class="eyebrow">THE ORIGINALS</span><h2 id="collection-title">${m.collection}</h2></div><div><p>${m.sub}</p><span class="collection-count">${currentMood === 'sad' && !expanded ? '01' : '03'} CONSIDERED COMPANIONS</span></div></div><div class="product-grid">${(expanded ? products.map(p => p.id) : m.order).map((id, i) => productCard(getProduct(id), i)).join('')}</div>${currentMood === 'sad' ? `<button class="secondary more-watches" id="more-watches">${expanded ? 'Keep things simple' : 'Show all three watches'} <span>${expanded ? '−' : '+'}</span></button>` : ''}</section>
  <section class="values" aria-label="Our design values"><div><span>01 /</span><h3>Less, but better.</h3><p>Considered details. Nothing extra.</p></div><div><span>02 /</span><h3>Made to go with you.</h3><p>Easy to wear, every single day.</p></div><div><span>03 /</span><h3>Your time. Your choice.</h3><p>A little space to find your own style.</p></div></section>`;
  $('#why-theme').addEventListener('click', () => info('A shop that meets your mood.', `<p>Your selected state is <strong>${m.label.toLowerCase()}</strong>.</p><p>${m.layout}.</p><p>These are design hypotheses for an HCI demo, not proven preferences for everyone. Your mood never changes prices. Switch whenever you like.</p>`));
  $('#more-watches')?.addEventListener('click', () => { expanded = !expanded; render(); $('#more-watches').focus({ preventScroll: true }); });
}
function selectMood(mood, updateUrl = true) {
  if (!Object.hasOwn(moods, mood)) return;
  currentMood = mood; expanded = false; render();
  if (updateUrl) { const url = new URL(location.href); url.searchParams.set('mood', mood); history.replaceState(null, '', url); }
  $('#mood-status').textContent = `${moods[mood].label} experience selected. ${moods[mood].layout}.`;
}
function info(title, content) { $('#info-title').textContent = title; $('#info-content').innerHTML = content; $('#info-dialog').showModal(); }
document.querySelectorAll('[data-select-mood]').forEach(b => b.addEventListener('click', () => selectMood(b.dataset.selectMood)));
document.addEventListener('click', e => {
  const target = e.target.closest('[data-product]');
  if (!target) return;
  const p = getProduct(target.dataset.product);
  $('#product-content').innerHTML = `<div class="detail-art">${watchSVG(p)}</div><span class="eyebrow">${p.category}</span><h2 id="product-title">${p.name}</h2><strong class="detail-price">${money(p.price)}</strong><p>${p.description}</p><ul>${p.specs.map(s => `<li>${s}</li>`).join('')}</ul><p class="small-note">Concept product for this landing-page demo. Checkout is not available.</p>`;
  $('#product-dialog').showModal();
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.dialog-done')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
});
$('#story-button').addEventListener('click', () => info('Time, thoughtfully considered.', '<p>MOMENT is a fictional independent watch shop built around a simple idea: everyday objects can make ordinary moments feel special.</p><p>Our three concept watches balance useful details, quiet character, and room for your own style.</p>'));
$('#about-button').addEventListener('click', () => info('Three feelings. Three perspectives.', '<p>Choose happy for warm colours and playful composition, neutral for a balanced editorial storefront, or sad for a soft, spacious experience with fewer initial choices.</p><p>This HCI prototype uses predefined designs, rather than generating new pages with AI. The optional camera model only estimates expressions. You make the final choice.</p>'));
$('#privacy-button').addEventListener('click', () => info('Your camera. Your control.', '<p>The camera starts only after you choose Enable camera and grant browser permission. Audio is never requested.</p><p>Video frames are analysed inside your browser. No photos, recordings, identity profiles, or expression results are sent to a server or saved. Closing the camera window, stopping, hiding the tab, or leaving the page stops the camera.</p><p>The optional model and code download from jsDelivr, which receives ordinary network request metadata. Your facial images are not included. You can always choose a mood manually.</p>'));
$('#reset-button').addEventListener('click', () => { selectMood('neutral'); window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); });
window.addEventListener('popstate', () => selectMood(new URLSearchParams(location.search).get('mood') || 'neutral', false));
setupCamera(selectMood);
render();
