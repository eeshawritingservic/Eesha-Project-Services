/* Eesha Writing Services — shared app code (header, footer, splash, share, install, offline).
   ======== EDIT YOUR DETAILS HERE ======== */
const CONFIG = {
  name: 'Eesha Writing Services',
  phone: '917842933135',          // WhatsApp number with country code, no +
  phoneText: '+91 78429 33135',
  email: '',                      // e.g. 'eeshawritingservices@gmail.com' — leave '' to hide
  address: '',                    // e.g. 'Tirupati, Andhra Pradesh' — leave '' to hide
  hours: 'Monday – Saturday',
  base: 'https://eeshawritingservic.github.io/Eesha-Project-Services/'
};
const LINKS = {
  website: CONFIG.base,
  mobile: CONFIG.base + 'mobile.html',
  desktop: CONFIG.base + 'desktop.html'
};
const SHARE_TEXT = 'Eesha Writing Services — research paper writing support, publication assistance and B.Tech / M.Tech / PhD projects (AI, IoT, Embedded, VLSI, Robotics, EEE, ECE, Mechanical).';

{
/* ---------- Icons ---------- */
const I = {
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  wa:'<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  layers:'<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  mic:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  brain:'<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.2A3 3 0 0 0 4.3 9a3 3 0 0 0 .4 5A3 3 0 0 0 7 19.3V20a2 2 0 0 0 4 0V4.5A2.5 2.5 0 0 0 9.5 2zM14.5 2A2.5 2.5 0 0 1 17 4.5v.2A3 3 0 0 1 19.7 9a3 3 0 0 1-.4 5 3 3 0 0 1-2.3 5.3V20a2 2 0 0 1-4 0"/>',
  bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  wifi:'<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
  robot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/><circle cx="12" cy="3" r="1"/>',
  cpu:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h4v4H7zM13 13h4v4h-4zM11 9h6v4M7 11v6h6"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M11 9l-2 3h4l-2 3"/>',
  signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  heart:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  cloud:'<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  sparkle:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M8.2 13.9L7 22l5-3 5 3-1.2-8.1"/>',
  search2:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>',
  slides:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',
  video:'<path d="M23 7l-7 5 7 5z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  home:'<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  mobile:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  tg:'<path fill="currentColor" stroke="none" d="M21.9 4.3l-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13 1.4 11.5c-1-.3-1.1-1 .2-1.5L20.6 2.8c.9-.3 1.6.2 1.3 1.5z"/>',
  fb:'<path fill="currentColor" stroke="none" d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4z"/>',
  li:'<path fill="currentColor" stroke="none" d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/>',
  x:'<path fill="currentColor" stroke="none" d="M17.8 2h3.4l-7.4 8.5L22.5 22h-6.8l-5.3-7-6.1 7H.9l7.9-9L.5 2h7l4.8 6.4zm-1.2 18h1.9L6.4 3.9H4.4z"/>'
};
const icon = (n)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||''}</svg>`;
const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc = (s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = (msg)=>`https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(msg)}`;
const page = document.body.dataset.page || 'home';
const onHome = page==='home';
const H = onHome ? '' : 'index.html';   // prefix for in-page anchors from sub-pages

/* ---------- Header / footer / shared UI ---------- */
const header = `
<div class="strip"><div class="wrap">
  <span>${icon('phone').replace('<svg','<svg style="width:13px;height:13px;vertical-align:-2px;margin-right:6px"')}Call / WhatsApp: <a href="tel:+${CONFIG.phone}">${CONFIG.phoneText}</a></span>
  <span class="hide-s">${CONFIG.hours} · Enquiries open</span>
  <span class="hide-s">B.Tech · M.Tech · PhD · Faculty &amp; Researchers</span>
</div></div>
<header class="top"><div class="wrap">
  <a class="brand" href="${onHome?'#home':'index.html'}" aria-label="Eesha Writing Services — home">
    <img src="icons/icon-192.png" alt="Eesha logo" width="42" height="42"><div><b>EESHA</b><small>Writing Services</small></div>
  </a>
  <nav class="main" id="mainNav" aria-label="Main">
    <a href="${H}#services">Services</a><a href="${H}#projects">Projects</a><a href="${H}#publication">Publications</a>
    <a href="${H}#ethics">Our Ethics</a><a href="${H}#updates">Updates</a><a href="${H}#faq">FAQ</a><a href="${H}#contact">Contact</a><a href="${H}#get-app">Get the App</a>
  </nav>
  <div class="hbtns">
    <button class="btn btn-line btn-sm btn-share-top" data-share aria-label="Share">${icon('share')}<span>Share</span></button>
    <button class="btn btn-gold btn-sm hide-m" data-install>${icon('download')}Install App</button>
  </div>
  <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button>
</div></header>`;

const year = new Date().getFullYear();
const footer = `
<footer><div class="wrap">
 <div class="fwrap">
  <div>
    <a class="brand" href="index.html" style="margin-bottom:14px"><img src="icons/icon-192.png" alt="" width="42" height="42"><div><b>EESHA</b><small>Writing Services</small></div></a>
    <p style="margin:0 0 12px;max-width:340px">Ethical research assistance, engineering project implementation and publication guidance — B.Tech to PhD, across all domains.</p>
    <a href="tel:+${CONFIG.phone}">${CONFIG.phoneText}</a>
    ${CONFIG.email?`<a href="mailto:${CONFIG.email}">${esc(CONFIG.email)}</a>`:''}
    ${CONFIG.address?`<span style="display:block;margin-top:6px">${esc(CONFIG.address)}</span>`:''}
  </div>
  <div><h4>Services</h4><a href="${H}#services">Research Paper Support</a><a href="${H}#services">Thesis &amp; PPT</a><a href="${H}#services">MATLAB / Python</a><a href="${H}#publication">Publication Assistance</a><a href="${H}#publication">Patents &amp; Books</a></div>
  <div><h4>Get the App</h4><a href="index.html">Website</a><a href="mobile.html">Mobile App (Android / iPhone)</a><a href="desktop.html">Desktop App (Windows / Mac)</a><a href="#" data-share>Share with Friends</a></div>
  <div><h4>Trust &amp; Policies</h4><a href="policies.html#ethics">Code of Ethics</a><a href="policies.html#terms">Terms of Service</a><a href="policies.html#privacy">Privacy Policy</a><a href="policies.html#payments">Payments &amp; Revisions</a><a href="policies.html#copyright">Copyright</a></div>
 </div>
 <div class="legal">
  <span>© ${year} Eesha Writing Services. All rights reserved. The name “Eesha Writing Services”, the Eesha logo, and all content and design on this website and app belong to Eesha Writing Services.</span>
  <span>Academic assistance • Technical support • Publication guidance</span>
 </div>
</div></footer>
<a class="fab" href="${waLink('Hello Eesha Writing Services, I would like to enquire about your services.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('wa')}</a>
<nav class="bnav" aria-label="App navigation">
  <a href="${H}#home" data-sec="home">${icon('home')}Home</a>
  <a href="${H}#services" data-sec="services">${icon('grid')}Services</a>
  <a href="${H}#projects" data-sec="projects">${icon('chip')}Projects</a>
  <a href="${H}#updates" data-sec="updates">${icon('bell')}Updates</a>
  <a href="${H}#contact" data-sec="contact">${icon('chat')}Enquire</a>
</nav>
<div class="modal" id="shareModal" role="dialog" aria-modal="true" aria-labelledby="shTitle"><div class="mbox">
  <button class="x" data-close aria-label="Close">×</button>
  <h3 id="shTitle">Share Eesha</h3>
  <p style="margin:0;color:var(--muted);font-size:14px">Send the link — anyone can open the website or install the app.</p>
  <div class="sgrid" id="shareGrid"></div>
  <div class="linkrow"><input id="shareUrl" readonly aria-label="Link"><button class="btn btn-gold btn-sm" id="copyBtn">Copy</button></div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:14px" id="shareLinks"></div>
</div></div>
<div class="modal" id="installModal" role="dialog" aria-modal="true" aria-labelledby="inTitle"><div class="mbox">
  <button class="x" data-close aria-label="Close">×</button>
  <h3 id="inTitle">Install the Eesha App</h3><div id="installSteps"></div>
</div></div>
<div class="modal" id="lightbox"><button class="x" data-close aria-label="Close" style="position:fixed;right:16px;top:10px;color:#fff;background:none;border:0;font-size:36px">×</button><img id="lbImg" alt="" style="border-radius:12px;max-height:88vh;width:auto;margin:auto"></div>
<div class="toast" id="toast" role="status"></div>`;

$('#siteHeader') && ($('#siteHeader').outerHTML = header);
$('#siteFooter') && ($('#siteFooter').outerHTML = footer);
$$('svg[data-i]').forEach(s=>{ s.outerHTML = icon(s.dataset.i); });

/* ---------- Helpers exported for page scripts ---------- */
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2300);}
function openUrl(u){const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();}
function openModal(s){$(s).classList.add('open');document.body.style.overflow='hidden';}
function closeModals(){$$('.modal.open').forEach(m=>m.classList.remove('open'));document.body.style.overflow='';}
$$('[data-wa]').forEach(a=>{a.href=waLink(a.dataset.wa);a.target='_blank';a.rel='noopener';});
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]'))closeModals();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModals();});
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){$('#lbImg').src=z.src;openModal('#lightbox');}});

/* ---------- Share ---------- */
async function share(text=SHARE_TEXT,url=LINKS.website){
  if(navigator.share){ try{ await navigator.share({title:CONFIG.name,text,url}); return; }catch(e){ if(e.name==='AbortError') return; } }
  const eu=encodeURIComponent(url), et=encodeURIComponent(text), ef=encodeURIComponent(text+'\n'+url);
  const items=[['WhatsApp','wa','#25c26a',`https://wa.me/?text=${ef}`],['Telegram','tg','#229ed9',`https://t.me/share/url?url=${eu}&text=${et}`],
    ['Facebook','fb','#1877f2',`https://www.facebook.com/sharer/sharer.php?u=${eu}`],['LinkedIn','li','#0a66c2',`https://www.linkedin.com/sharing/share-offsite/?url=${eu}`],
    ['X','x','#222',`https://twitter.com/intent/tweet?text=${et}&url=${eu}`],['Email','mail','#b4483f',`mailto:?subject=${encodeURIComponent(CONFIG.name)}&body=${ef}`],
    ['SMS','chat','#55627a',`sms:?&body=${ef}`],['Copy','link','#a87a2a','#copy']];
  $('#shareGrid').innerHTML=items.map(([n,i,c,h])=>`<a href="${h}" ${h.startsWith('http')?'target="_blank" rel="noopener"':''} data-n="${n}"><i style="background:${c}">${icon(i)}</i>${n}</a>`).join('');
  $('#shareUrl').value=url;
  $('#shareLinks').innerHTML=[['Website',LINKS.website,'globe'],['Mobile app',LINKS.mobile,'mobile'],['Desktop app',LINKS.desktop,'monitor']]
    .map(([n,u,i])=>`<button class="btn btn-line btn-sm" data-pick="${u}" style="padding:8px 6px;font-size:12.5px">${icon(i)}${n}</button>`).join('');
  $$('#shareLinks [data-pick]').forEach(b=>b.addEventListener('click',()=>{share(text,b.dataset.pick)}));
  $('#shareGrid [data-n="Copy"]').addEventListener('click',e=>{e.preventDefault();copy(url);});
  openModal('#shareModal');
}
async function copy(t){ try{await navigator.clipboard.writeText(t);}catch(e){const i=$('#shareUrl');i.value=t;i.select();try{document.execCommand('copy')}catch(_){}} toast('Link copied'); }
$('#copyBtn').addEventListener('click',()=>copy($('#shareUrl').value));
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]');if(b){e.preventDefault();share(SHARE_TEXT,b.dataset.share||LINKS.website);}});

/* ---------- Install (PWA) ---------- */
let deferredPrompt=null;
const ua=navigator.userAgent;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=/android/i.test(ua);
const isInApp=/FBAN|FBAV|Instagram|Line\/|WhatsApp|wv\)/i.test(ua);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;document.documentElement.classList.add('can-install');});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;toast('Eesha app installed');$$('[data-install]').forEach(b=>b.hidden=true);});
if(isStandalone()) $$('[data-install]').forEach(b=>b.hidden=true);
const STEPS={
  ios:`<ol class="steps-ol"><li>Open this page in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with arrow ⬆).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b> — the gold Eesha icon appears on your home screen.</li></ol>`,
  android:`<ol class="steps-ol"><li>Open this page in <b>Google Chrome</b>.</li><li>Tap the <b>⋮</b> menu at the top-right.</li><li>Tap <b>Install app</b> (or <b>Add to Home screen</b>).</li><li>Tap <b>Install</b> — the Eesha icon appears with your apps.</li></ol>`,
  desktop:`<ol class="steps-ol"><li>Open this page in <b>Google Chrome</b> or <b>Microsoft Edge</b>.</li><li>Click the <b>Install</b> icon at the right end of the address bar (a monitor with a down-arrow).</li><li>Or open the browser menu ⋮ → <b>Cast, save and share → Install page as app</b> (Chrome) / <b>Apps → Install this site as an app</b> (Edge).</li><li>Click <b>Install</b>. Eesha opens in its own window and is added to the Start menu, taskbar or Dock.</li></ol>`,
  inapp:`<p style="color:var(--ink2)">You opened this link inside another app (like WhatsApp). Tap <b>⋮</b> or <b>…</b> and choose <b>Open in Chrome</b> (Android) or <b>Open in Safari</b> (iPhone), then tap Install.</p>`
};
async function install(){
  if(deferredPrompt){ deferredPrompt.prompt(); const r=await deferredPrompt.userChoice; deferredPrompt=null; if(r.outcome==='accepted') toast('Installing Eesha…'); return; }
  if(isStandalone()){ toast('Eesha is already installed on this device'); return; }
  const k=isInApp?'inapp':isIOS?'ios':isAndroid?'android':'desktop';
  $('#installSteps').innerHTML=STEPS[k]+(k==='desktop'?`<p style="color:var(--muted);font-size:13.5px;margin-bottom:8px">On your phone? Scan this code:</p><img src="icons/qr-mobile.png" alt="QR code for the mobile app" style="width:150px;border-radius:12px">`:'');
  openModal('#installModal');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-install]');if(b){e.preventDefault();install();}});

/* ---------- Navigation ---------- */
const mb=$('#menuBtn'), nav=$('#mainNav');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
$$('a',nav).forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false');}));
if(onHome){
  const navIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)$$('.bnav a').forEach(a=>a.classList.toggle('on',a.dataset.sec===en.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
  ['home','services','projects','updates','contact'].forEach(id=>{const el=document.getElementById(id);if(el)navIO.observe(el);});
}
const revealIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revealIO.unobserve(en.target);}}),{threshold:.06});
$$('.rv').forEach(el=>revealIO.observe(el));

/* ---------- Opening screen ---------- */
const splash=$('#splash');
if(splash){
  const hide=()=>{splash.classList.add('done');try{sessionStorage.setItem('eeshaSplash','1')}catch(e){}setTimeout(()=>splash.remove(),800);};
  const wait = document.documentElement.classList.contains('nosplash') ? 0 : (isStandalone()?2300:1900);
  const go=()=>setTimeout(hide,wait);
  if(document.readyState==='complete') go(); else window.addEventListener('load',go);
  splash.addEventListener('click',hide);
}

/* ---------- Offline support ---------- */
if('serviceWorker' in navigator && location.protocol==='https:'){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }

window.Eesha={icon,$,$$,esc,waLink,toast,openUrl,openModal,share,install,copy,STEPS,isIOS,isAndroid,isStandalone,isInApp};
}
