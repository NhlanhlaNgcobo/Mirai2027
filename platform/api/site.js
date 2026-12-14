// Public concept website for a lead, generated from the sales desk.
// Renders only public-safe fields (name, contact details, the generated copy);
// never research notes, pains or call scripts.
// Structure follows the MotionSites "Local Small Business" landing pattern
// (design-refs/MotionSites): outcome hero, service strip, services, process,
// location with map, minimal form, NAP footer, sticky mobile CTA bar.
// Motion is CSS transform/opacity only and is switched off for reduced motion.
import { readState } from './_store.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hex = (v, d) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : d);
const digits = s => String(s || '').replace(/[^\d+]/g, '');
const intl = s => { const d = digits(s).replace(/^\+/, ''); return d.startsWith('0') ? '27' + d.slice(1) : d; };

const FONTS = {
  editorial: { h: "'Fraunces', Georgia, serif", b: "'Instrument Sans', system-ui, sans-serif", q: 'family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Instrument+Sans:wght@400;500;600', r: '14px' },
  modern: { h: "'Bricolage Grotesque', system-ui, sans-serif", b: "'Instrument Sans', system-ui, sans-serif", q: 'family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600', r: '16px' },
  warm: { h: "'DM Serif Display', Georgia, serif", b: "'DM Sans', system-ui, sans-serif", q: 'family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700', r: '22px' },
  bold: { h: "'Archivo', system-ui, sans-serif", b: "'Archivo', system-ui, sans-serif", q: 'family=Archivo:wdth,wght@62..125,400;62..125,600;62..125,800;62..125,900', r: '4px' },
};

function page(l) {
  const g = l.gen || {};
  const f = FONTS[g.font] || FONTS.modern;
  const accent = hex(g.accent, '#1f5fd0');
  const phone = (String(l.phone || '').split(/[;,/]| or /)[0] || '').trim();
  const tel = digits(phone);
  const wa = intl(l.wa || '');
  const email = (String(l.email || '').match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [''])[0];
  const services = (Array.isArray(g.services) ? g.services : []).filter(s => s && s.t).slice(0, 6);
  const steps = (Array.isArray(g.steps) ? g.steps : []).filter(Boolean).slice(0, 3);
  const facts = (g.facts || []).filter(Boolean).slice(0, 3);
  const addr = String(l.address || '').trim();
  const q = encodeURIComponent(l.name + (addr ? ', ' + addr : ', Durban'));
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + q;
  const cta = g.cta || 'Get in touch';
  const words = String(g.headline || l.name).split(/\s+/);
  const strip = [...services.map(s => s.t), ...facts].filter(Boolean);
  const ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: l.name, telephone: phone || undefined, email: email || undefined, address: addr || undefined };
  const R = f.r;
  const mOk = u => /^https:\/\/[\w-]+\.public\.blob\.vercel-storage\.com\//.test(u || '');
  const m = g.media && mOk(g.media.url) ? g.media : null;
  const poster = m && mOk(m.poster) ? m.poster : '';
  return `<!DOCTYPE html><html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(l.name)} | ${esc(cta)}</title>
<meta name="robots" content="noindex,nofollow"><meta name="description" content="${esc(String(g.intro || '').slice(0, 158))}">
<meta property="og:title" content="${esc(l.name)}"><meta property="og:description" content="${esc(g.headline || '')}"><meta name="theme-color" content="${accent}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${f.q}&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>
:root{--a:${accent};--ink:#101415;--paper:#f7f5f0;--card:#fff;--line:rgb(16 20 21/.12);--muted:#535b5e;--r:${R};--ease:cubic-bezier(.2,.7,.2,1)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:17px/1.6 ${f.b};color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:${f.h};line-height:1.02;margin:0;letter-spacing:-.02em;text-wrap:balance}p{text-wrap:pretty}a{color:inherit}
.wrap{width:min(1180px,100% - 40px);margin-inline:auto}
.bar{background:#011c1f;color:#cfe3e0;font:13px/1.4 system-ui,sans-serif;padding:8px 20px;text-align:center}.bar b{color:#fff}
header{position:sticky;top:0;z-index:20;transition:background .3s,box-shadow .3s,padding .3s,color .3s;padding:10px 0;color:#fff}
header.scrolled{color:var(--ink);background:rgb(247 245 240/.9);backdrop-filter:saturate(1.4) blur(10px);box-shadow:0 1px 0 var(--line);padding:2px 0}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:60px}
.brand{font:700 21px/1.1 ${f.h};text-decoration:none;letter-spacing:-.01em}
nav{display:flex;gap:26px;align-items:center}nav a{text-decoration:none;font-weight:500;font-size:15px;position:relative}
nav a:not(.btn)::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:2px;background:var(--a);transform:scaleX(0);transform-origin:left;transition:transform .35s var(--ease)}nav a:not(.btn):hover::after{transform:scaleX(1)}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 24px;border-radius:calc(var(--r) * 3);font-weight:600;text-decoration:none;border:1.5px solid currentColor;overflow:hidden;isolation:isolate;transition:transform .25s var(--ease),color .25s}
.btn::before{content:"";position:absolute;inset:0;z-index:-1;background:currentColor;transform:translateY(101%);transition:transform .35s var(--ease)}
.btn.pri{background:var(--a);border-color:var(--a);color:#fff}.btn.pri::before{background:#000;opacity:.18}
.btn:hover{transform:translateY(-2px)}.btn:hover::before{transform:translateY(0)}.btn.ghost:hover{color:var(--ink)}
.btn .arw{display:inline-block;transition:transform .3s var(--ease)}.btn:hover .arw{transform:translateX(4px)}
/* hero */
.hero{position:relative;isolation:isolate;min-height:min(92svh,820px);display:grid;align-items:end;color:#fff;overflow:hidden;margin-top:-80px;padding-top:80px;background:#0b1012}
.aurora{position:absolute;inset:-30%;z-index:-2;background:radial-gradient(40% 45% at 70% 30%,var(--a),transparent 70%),radial-gradient(35% 40% at 20% 80%,color-mix(in oklab,var(--a) 60%,#00e0c6),transparent 70%),radial-gradient(30% 35% at 90% 85%,color-mix(in oklab,var(--a) 50%,#ff9a3c),transparent 70%);filter:blur(40px) saturate(1.2);opacity:.75;animation:drift 22s ease-in-out infinite alternate}
@keyframes drift{0%{transform:translate3d(0,0,0) rotate(0) scale(1)}50%{transform:translate3d(-6%,4%,0) rotate(8deg) scale(1.08)}100%{transform:translate3d(5%,-3%,0) rotate(-6deg) scale(1.02)}}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgb(11 16 18/.2),rgb(11 16 18/.15) 40%,rgb(11 16 18/.85));}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;opacity:.12;background-image:linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px);background-size:72px 72px;mask-image:radial-gradient(70% 60% at 50% 40%,#000,transparent)}
.bgv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-3;transform:scale(1.04);animation:zoom 18s ease-out forwards}@keyframes zoom{to{transform:scale(1)}}
.hero.has-media::before{background:linear-gradient(90deg,rgb(8 12 14/.86),rgb(8 12 14/.5) 55%,rgb(8 12 14/.2)),linear-gradient(0deg,rgb(8 12 14/.8),transparent 45%)}.hero.has-media::after{display:none}.hero.has-media .aurora{opacity:.28;mix-blend-mode:screen}
.vt{position:absolute;right:max(20px,calc((100vw - 1180px)/2));bottom:30px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid rgb(255 255 255/.4);background:rgb(0 0 0/.35);color:#fff;font:600 14px/1 inherit;cursor:pointer;backdrop-filter:blur(6px)}
.hero .wrap{padding:clamp(90px,14vw,170px) 0 clamp(56px,8vw,96px)}
.kick{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;padding:7px 14px 7px 10px;border-radius:999px;background:rgb(255 255 255/.1);border:1px solid rgb(255 255 255/.2);margin-bottom:26px}
.kick i{width:8px;height:8px;border-radius:50%;background:#3ee08a;box-shadow:0 0 0 0 rgb(62 224 138/.6);animation:ping 2.2s infinite}
@keyframes ping{70%{box-shadow:0 0 0 10px rgb(62 224 138/0)}100%{box-shadow:0 0 0 0 rgb(62 224 138/0)}}
.hero h1{font-size:clamp(44px,7.6vw,104px);max-width:15ch}
.hero h1 .w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
.hero h1 .w>span{display:inline-block;transform:translateY(105%);animation:rise .9s var(--ease) forwards;animation-delay:calc(var(--i) * 70ms + 150ms)}
@keyframes rise{to{transform:none}}
.fade{opacity:0;transform:translateY(16px);animation:up .9s var(--ease) forwards;animation-delay:var(--d,.6s)}@keyframes up{to{opacity:1;transform:none}}
.hero p.lead{font-size:clamp(18px,2vw,21px);max-width:54ch;color:rgb(255 255 255/.84);margin:24px 0 32px}
.acts{display:flex;flex-wrap:wrap;gap:12px}.hero .ghost{color:#fff}
.facts{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:40px;font-size:15px;color:rgb(255 255 255/.78)}.facts span{display:flex;align-items:center;gap:10px}.facts span::before{content:"";width:18px;height:1.5px;background:var(--a);filter:brightness(1.6)}
.cue{position:absolute;right:max(20px,calc((100vw - 1180px)/2));bottom:36px;width:26px;height:42px;border:1.5px solid rgb(255 255 255/.5);border-radius:14px}.cue::after{content:"";position:absolute;left:50%;top:8px;width:4px;height:8px;margin-left:-2px;border-radius:2px;background:#fff;animation:cue 1.8s infinite}
@keyframes cue{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(14px)}}
/* marquee */
.strip{background:var(--ink);color:#fff;overflow:hidden;padding:18px 0;border-block:1px solid rgb(255 255 255/.08)}
.track{display:flex;gap:0;width:max-content;animation:marq 38s linear infinite}.strip:hover .track{animation-play-state:paused}
.track span{font:600 clamp(18px,2vw,24px)/1 ${f.h};white-space:nowrap;padding:0 28px;display:flex;align-items:center;gap:28px}.track span::after{content:"";width:9px;height:9px;border-radius:50%;background:var(--a);filter:brightness(1.4)}
@keyframes marq{to{transform:translateX(-50%)}}
/* sections */
section.s{padding:clamp(72px,10vw,128px) 0}.eyebrow{display:flex;align-items:center;gap:12px;font-weight:600;font-size:15px;color:var(--a);margin-bottom:18px;filter:brightness(.85)}.eyebrow::before{content:"";width:28px;height:2px;background:currentColor}
.s h2{font-size:clamp(34px,4.6vw,60px);max-width:18ch}.lede{color:var(--muted);max-width:58ch;margin:18px 0 0;font-size:18px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:52px}
.card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:32px 28px 34px;overflow:hidden;transition:transform .4s var(--ease),box-shadow .4s var(--ease),border-color .4s}
.card::before{content:"";position:absolute;inset:0;background:radial-gradient(320px circle at var(--mx,50%) var(--my,0%),color-mix(in oklab,var(--a) 16%,transparent),transparent 60%);opacity:0;transition:opacity .4s}
.card:hover{transform:translateY(-6px);box-shadow:0 24px 50px -28px rgb(16 20 21/.45);border-color:color-mix(in oklab,var(--a) 40%,var(--line))}.card:hover::before{opacity:1}
.card h3{position:relative;font-size:24px;margin:0 0 12px}.card p{position:relative;margin:0;color:var(--muted)}
.card .ix{position:relative;display:block;width:36px;height:3px;border-radius:2px;background:var(--a);margin-bottom:22px;transition:width .5s var(--ease)}.card:hover .ix{width:72px}
.how{background:var(--ink);color:#fff;position:relative;overflow:hidden}.how .lede{color:rgb(255 255 255/.7)}.how .eyebrow{color:#fff;filter:none;opacity:.8}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:40px;margin-top:56px;counter-reset:s}
.steps>div{counter-increment:s;position:relative;padding-top:26px}
.steps>div::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgb(255 255 255/.22)}
.steps>div::after{content:"";position:absolute;left:0;top:-1px;height:3px;width:100%;background:var(--a);filter:brightness(1.3);transform:scaleX(0);transform-origin:left;transition:transform 1.1s var(--ease) calc(var(--k) * 180ms)}
.steps.in>div::after{transform:scaleX(1)}
.steps b{display:block;font:700 15px ${f.h};color:rgb(255 255 255/.55);margin-bottom:12px}.steps b::before{content:counter(s,decimal-leading-zero)}
.steps h3{font-size:24px;margin-bottom:10px}.steps p{margin:0;color:rgb(255 255 255/.7)}
.find{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(28px,5vw,64px);align-items:stretch}
.map{border-radius:var(--r);overflow:hidden;border:1px solid var(--line);min-height:360px;background:#e9e6df}.map iframe{width:100%;height:100%;min-height:360px;border:0;filter:grayscale(.35) contrast(1.05)}
.list{display:grid;margin-top:30px}.list a,.list div{display:flex;justify-content:space-between;gap:16px;padding:18px 0;border-bottom:1px solid var(--line);text-decoration:none;transition:padding .3s var(--ease)}.list a:hover{padding-left:8px}.list span{color:var(--muted);text-align:right}
.ask{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(28px,5vw,72px);align-items:start}
form{display:grid;gap:14px;padding:clamp(22px,3vw,36px);border:1px solid var(--line);border-radius:var(--r);background:var(--card);box-shadow:0 30px 60px -40px rgb(16 20 21/.35)}
label{display:grid;gap:6px;font-weight:600;font-size:15px}input,textarea{font:inherit;font-size:16px;padding:13px 14px;border:1px solid var(--line);border-radius:calc(var(--r) / 2 + 4px);background:#fff;color:var(--ink);transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus{outline:0;border-color:var(--a);box-shadow:0 0 0 4px color-mix(in oklab,var(--a) 18%,transparent)}textarea{min-height:120px;resize:vertical}
.note{font-size:14px;color:var(--muted);margin:0}
footer{background:var(--ink);color:rgb(255 255 255/.72);padding:56px 0 110px;font-size:15px}footer .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:28px}footer b{color:#fff;display:block;margin-bottom:10px;font-family:${f.h};font-size:20px}footer a{text-decoration:none}footer .fine{grid-column:1/-1;border-top:1px solid rgb(255 255 255/.12);padding-top:20px;font-size:13px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
.dock{position:fixed;inset:auto 0 0;display:none;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgb(247 245 240/.94);backdrop-filter:blur(8px);border-top:1px solid var(--line);z-index:30}.dock .btn{flex:1;min-height:48px;padding:0 12px}
.rv{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease),transform .9s var(--ease);transition-delay:calc(var(--k,0) * 90ms)}.rv.in{opacity:1;transform:none}
:focus-visible{outline:3px solid var(--a);outline-offset:3px}
@media(max-width:860px){nav a:not(.btn){display:none}.find,.ask{grid-template-columns:1fr}.dock{display:flex}footer .wrap{grid-template-columns:1fr}.cue{display:none}.hero{min-height:calc(100svh - 34px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}.hero h1 .w>span,.fade,.rv{transform:none;opacity:1}}
</style></head><body>
<div class="bar"><b>Concept website</b> prepared by MiraiStack for ${esc(l.name)}. Not the live site.</div>
<header id="hd"><div class="wrap"><a class="brand" href="#top">${esc(l.name)}</a><nav aria-label="Main">${services.length ? '<a href="#services">Services</a>' : ''}${steps.length ? '<a href="#how">How it works</a>' : ''}<a href="#find">Find us</a>${tel ? `<a class="btn pri" href="tel:${esc(tel)}" data-goal="call_click">Call now</a>` : `<a class="btn pri" href="#contact">${esc(cta)}</a>`}</nav></div></header>
<main id="top">
<section class="hero${m ? ' has-media' : ''}">${m ? (m.kind === 'video' ? `<video class="bgv" id="bgv" autoplay muted loop playsinline preload="auto"${poster ? ` poster="${esc(poster)}"` : ''} aria-hidden="true"><source src="${esc(m.url)}" type="video/mp4"></video>` : `<img class="bgv" src="${esc(m.url)}" alt="" fetchpriority="high">`) : ''}<div class="aurora" aria-hidden="true"></div><div class="wrap">
<div class="kick fade" style="--d:.05s"><i></i>${esc(facts[0] || 'Open for enquiries')}</div>
<h1 aria-label="${esc(g.headline || l.name)}">${words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ')}</h1>
<p class="lead fade" style="--d:.55s">${esc(g.intro || '')}</p>
<div class="acts fade" style="--d:.7s"><a class="btn pri" href="#contact" data-goal="cta_click">${esc(cta)}</a>${wa ? `<a class="btn ghost" href="https://wa.me/${esc(wa)}" data-goal="whatsapp_click">WhatsApp us</a>` : tel ? `<a class="btn ghost" href="tel:${esc(tel)}" data-goal="call_click">Call ${esc(phone)}</a>` : ''}</div>
${facts.length > 1 ? `<div class="facts fade" style="--d:.85s">${facts.slice(1).map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
</div>${m && m.kind === 'video' ? '<button class="vt" id="vt" type="button" aria-label="Pause background video">Pause</button>' : '<span class="cue" aria-hidden="true"></span>'}</section>
${strip.length ? `<div class="strip" aria-hidden="true"><div class="track">${[...strip, ...strip, ...strip, ...strip].map(x => `<span>${esc(x)}</span>`).join('')}</div></div>` : ''}
${services.length ? `<section class="s" id="services"><div class="wrap"><div class="eyebrow rv">What we do</div><h2 class="rv">${esc(g.servicesTitle || 'Services, explained plainly')}</h2>
<div class="grid">${services.map((s, i) => `<article class="card rv" style="--k:${i}"><span class="ix"></span><h3>${esc(s.t)}</h3><p>${esc(s.d || '')}</p></article>`).join('')}</div></div></section>` : ''}
${steps.length ? `<section class="s how" id="how"><div class="wrap"><div class="eyebrow rv">How it works</div><h2 class="rv">Three steps, no runaround</h2><div class="steps">${steps.map((s, i) => `<div class="rv" style="--k:${i}"><b></b><h3>${esc(String(s).split('|')[0].trim())}</h3><p>${esc((String(s).split('|')[1] || '').trim())}</p></div>`).join('')}</div></div></section>` : ''}
<section class="s" id="find"><div class="wrap find"><div class="rv"><div class="eyebrow">Find us</div><h2>${esc(g.contactTitle || 'Close by, and easy to reach')}</h2><p class="lede">${addr ? esc(addr) : 'Call or message us for directions.'}</p>
<div class="list">${tel ? `<a href="tel:${esc(tel)}" data-goal="call_click"><b>Phone</b><span>${esc(phone)}</span></a>` : ''}${wa ? `<a href="https://wa.me/${esc(wa)}" data-goal="whatsapp_click"><b>WhatsApp</b><span>Message us</span></a>` : ''}${email ? `<a href="mailto:${esc(email)}"><b>Email</b><span>${esc(email)}</span></a>` : ''}<a href="${esc(maps)}" target="_blank" rel="noopener" data-goal="directions_click"><b>Directions</b><span>Open in Google Maps</span></a></div></div>
<div class="map rv" style="--k:1"><iframe title="Map showing ${esc(l.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${q}&z=15&output=embed"></iframe></div></div></section>
<section class="s" id="contact" style="padding-top:0"><div class="wrap ask"><div class="rv"><div class="eyebrow">Get in touch</div><h2>${esc(g.askTitle || 'Tell us what you need')}</h2><p class="lede">${esc(g.contactLede || 'Send a short message and we will get back to you within one working day. No obligation.')}</p></div>
<form class="rv" style="--k:1" onsubmit="event.preventDefault();this.querySelector('.note').textContent='This is a concept: once the site is live, this form sends straight to your inbox.'" data-goal="form_submit">
<label>Your name<input name="name" autocomplete="name" required></label><label>Phone or email<input name="contact" autocomplete="tel" required></label><label>How can we help?<textarea name="msg"></textarea></label>
<button class="btn pri" type="submit">${esc(cta)}</button><p class="note" role="status">We reply within one working day.</p></form></div></section>
</main>
<footer><div class="wrap"><div><b>${esc(l.name)}</b>${esc(g.intro ? String(g.intro).split('.')[0] + '.' : '')}</div><div><b>Visit</b>${addr ? esc(addr) : 'Durban, KwaZulu-Natal'}</div><div><b>Contact</b>${tel ? `<a href="tel:${esc(tel)}">${esc(phone)}</a><br>` : ''}${email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : ''}</div>
<div class="fine"><span>&copy; ${new Date().getFullYear()} ${esc(l.name)}</span><span>${m && m.credit ? `${m.kind === 'video' ? 'Video' : 'Photo'} by ${esc(m.credit)} on Pixabay. ` : ''}Concept website by MiraiStack</span></div></div></footer>
<div class="dock">${tel ? `<a class="btn pri" href="tel:${esc(tel)}" data-goal="call_click">Call</a>` : ''}${wa ? `<a class="btn ghost" href="https://wa.me/${esc(wa)}" data-goal="whatsapp_click" style="color:var(--ink)">WhatsApp</a>` : ''}<a class="btn ghost" href="${esc(maps)}" target="_blank" rel="noopener" style="color:var(--ink)">Directions</a></div>
<script>
(()=>{const hd=document.getElementById('hd');const on=()=>hd.classList.toggle('scrolled',scrollY>40);on();addEventListener('scroll',on,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv,.steps').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
document.querySelectorAll('.steps>div').forEach((d,i)=>d.style.setProperty('--k',i));
const v=document.getElementById('bgv'),t=document.getElementById('vt');if(v&&t){const set=p=>{p?v.pause():v.play().catch(()=>{});t.textContent=p?'Play':'Pause';t.setAttribute('aria-label',(p?'Play':'Pause')+' background video')};if(matchMedia('(prefers-reduced-motion: reduce)').matches)set(true);t.addEventListener('click',()=>set(!v.paused))}})();
</script>
</body></html>`;
}

export default async function handler(req, res) {
  const id = String(req.query.id || '');
  try {
    const { state } = await readState();
    const l = /^[\w-]{1,80}$/.test(id) && state.leads?.[id];
    if (!l || !l.gen) { res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8'); return res.send('<!DOCTYPE html><title>Not found</title><p style="font:18px system-ui;padding:40px">This concept website does not exist.</p>'); }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.status(200).send(page(l));
  } catch (e) {
    res.status(500).send('Could not load this page');
  }
}
