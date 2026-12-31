/* ============ CONTACT SETTINGS — change these two lines to update everywhere ============ */
const WHATSAPP_NUMBER = '923702203020';      // country code + number, no + or spaces
const PHONE_DISPLAY   = '0370 2203020';      // how the number is shown on the site
const WA_BASE = 'https://wa.me/' + WHATSAPP_NUMBER;

// Advance-payment account shown on the order confirmation screen (orders outside Karachi). Change here to update everywhere.
const PAYMENT = {
  bank:    'Raqami Islamic Digital Bank',
  title:   'MUHAMMAD ASHFAQ RAZA ATTARI',
  account: '028642994838',
  iban:    'PK62RQMI0000028642994838',
  qr:      'assets/payment-qr.png'
};

// Email updates: each signup is emailed to the address below, and the subscriber gets an automatic welcome email.
// (Powered by FormSubmit.co — the FIRST signup sends you a one-time activation email; click its link once.)
const SUBSCRIBE_EMAIL    = 'kivabelion@gmail.com';

// The "Inspired by" collection is hidden until its real products, prices and photos are confirmed.
// Set to true only when those are ready (the pages must be restored too — ask for help).
const SHOW_INSPIRED = false;

// The "Fragrance notes" pyramid (Top / Heart / Base) on product pages stays hidden until the real, verified
// notes for each scent have been entered in PYRAMIDS (data.js). Set to true only after that.
const SHOW_FRAGRANCE_PYRAMID = false;

// ORDERING: the website sends orders to this API, which saves them in the database (Karachi = Cash on Delivery, other cities = advance payment).
// Leave empty ('') to switch checkout off: the form then says ordering is unavailable and nothing is sent.
const ORDERS_API_BASE = 'https://kivabelion-live.runasp.net';
// Placing an order never asks for a payment card or bank details on the website. For other cities we share payment details by phone/WhatsApp.
const SUBSCRIBE_ENDPOINT = 'https://formsubmit.co/ajax/' + SUBSCRIBE_EMAIL;

const SOCIAL = {
  instagram: 'https://instagram.com/kivabelion',
  tiktok:    'https://www.tiktok.com/@kivabelion',
  facebook:  'https://www.facebook.com/share/1DiZEfJ4zz/',
};

// Simple line/solid icons (drawn for this site) for the social links
const SOCIAL_ICONS = {
  instagram: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook:  '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.6h2.6l.4-3.1h-3V8.4c0-.9.3-1.5 1.6-1.5h1.6V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21h3z"/></svg>',
  tiktok:    '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M16.6 3h-2.9v11.6a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.1a5.6 5.6 0 1 0 4.7 5.5V9a6.9 6.9 0 0 0 4 1.3V7.4A4.1 4.1 0 0 1 16.6 3z"/></svg>',
  whatsapp:  '<svg viewBox="0 0 32 32" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.36.66 4.56 1.8 6.44L4 29l7.72-1.75a11.9 11.9 0 0 0 4.3.8h.01c6.62 0 12.02-5.4 12.02-12.02C28.05 8.4 22.65 3 16.02 3zm5.4 18.57c-.25.7-1.45 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.7-.63-2.98-1.28-4.93-4.28-5.08-4.48-.15-.2-1.21-1.61-1.21-3.07s.77-2.17 1.04-2.47c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z"/></svg>',
};
function socialLinksHTML(){
  const items = [
    ['instagram','Instagram', SOCIAL.instagram],
    ['facebook','Facebook',  SOCIAL.facebook],
    ['tiktok','TikTok',      SOCIAL.tiktok],
    ['whatsapp','WhatsApp',  WA_BASE],
  ];
  return items.map(([k,label,url]) =>
    `<a href="${url}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${SOCIAL_ICONS[k]}</a>`
  ).join('');
}

/* ============ MEGA MENU CONTENT ============ */
/* Add a menu item only when its page exists. (href:null still renders a non-link item if ever needed.)
   Product cards come from data.js (ids below). */
const MEGA_MENU = {
  shop: {
    label:'Shop', title:'Shop perfumes', width:940, featured:['lady-aura','nura-men','zarnish'],
    promo:{eyebrow:'Not sure where to start?', title:'Find your scent', copy:"One quick question, and we'll point you to the Kiva Belion fragrance that fits you best.", label:'Take the quiz', href:'quiz.html'},
    links:[
      {label:'All Perfumes',       href:'signature-collection.html'},
      {label:"Men's Collection",   href:'signature-collection.html?for=men'},
      {label:"Women's Collection", href:'signature-collection.html?for=women'},
      {label:'Unisex Collection',  href:'signature-collection.html?for=unisex'},
    ],
    foot:{text:'Questions about our perfumes?', label:'Read the FAQs', href:'faq.html'}
  },
  collections: {
    label:'Collections', title:'Our collections', width:860, featured:['zarnish','lady-aura','nura-men'],
    promo:{eyebrow:'The collection', title:'Signature collection', copy:'Mixed and bottled by us, in Karachi.', label:'View full collection', href:'signature-collection.html'},
    links:[
      {label:'Signature Collection', href:'signature-collection.html'},
      ...(SHOW_INSPIRED ? [{label:'Inspired Collection', href:'inspired-collection.html'}] : []),
    ],
    foot:{text:'Questions about our perfumes?', label:'Read the FAQs', href:'faq.html'}
  }
};
const MEGA_CHEVRON = '<svg class="chev" viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';

function megaInnerHTML(key){
  const m = MEGA_MENU[key];
  const links = m.links.map((l,i) => l.href
    ? `<li style="--i:${i}"><a class="mega-link" href="${l.href}"><span>${l.label}</span></a></li>`
    : `<li style="--i:${i}"><span class="mega-link is-soon" aria-disabled="true"><span>${l.label}</span><small>Coming soon</small></span></li>`
  ).join('');
  return `<div class="mega-grid mega-${key}">
    <div class="mega-side">
      <p class="mega-eyebrow">${m.title}</p>
      <ul class="mega-links">${links}</ul>
    </div>
    <div class="mega-cards" data-mega-cards="${key}" data-count="${m.featured.length}"></div>
    <div class="mega-promo">
      <div class="mega-promo-text">
        <p class="mega-promo-eyebrow">${m.promo.eyebrow}</p>
        <p class="mega-promo-title">${m.promo.title}</p>
        <p class="mega-promo-copy">${m.promo.copy}</p>
      </div>
      <a class="mega-promo-cta" href="${m.promo.href}">${m.promo.label} <span aria-hidden="true">&rarr;</span></a>
    </div>
    <p class="mega-foot"><span>${m.foot.text}</span> <a href="${m.foot.href}">${m.foot.label} <span aria-hidden="true">&rarr;</span></a></p>
  </div>`;
}
function megaTriggerHTML(key){
  const m = MEGA_MENU[key];
  return `<div class="nav-item has-menu" data-key="${key}">
        <button type="button" class="nav-link nav-trigger" data-menu="${key}" aria-expanded="false" aria-haspopup="true">${m.label}${MEGA_CHEVRON}</button>
        <div class="nav-acc"><div class="nav-acc-inner"><button type="button" class="nav-back" aria-label="Back to main menu"><span class="nav-back-arrow" aria-hidden="true">&larr;</span> Back</button>${megaInnerHTML(key)}</div></div>
      </div>`;
}
function megaPanelHTML(key){
  return `<section class="mega-panel" data-panel="${key}" data-w="${MEGA_MENU[key].width}" aria-label="${MEGA_MENU[key].label}"><div class="mega-inner">${megaInnerHTML(key)}</div></section>`;
}

/* ============ SHARED HEADER / FOOTER / CART MARKUP ============ */
/* Injected at load time so every page stays in sync from one place. */

function injectHeader(){
  const el = document.getElementById('site-header');
  if(!el) return;
  el.outerHTML = `
<a class="skip-link" href="#main">Skip to main content</a>
<div class="announce-bar" role="region" aria-label="Store announcements"><div class="announce-slides"><span class="announce-slide is-active">Free delivery in Karachi</span><span class="announce-slide">Cash on Delivery</span><span class="announce-slide">7-day returns</span></div><button type="button" class="announce-toggle" aria-label="Pause announcements" aria-pressed="false">&#10074;&#10074;</button></div>
<header class="site-nav">
  <div class="nav-inner">
    <a href="index.html" class="logo-chip wordmark-link" aria-label="Kiva Belion home">
      <span class="wordmark"><span class="wm-a">KIVA</span> <span class="wm-b"><span class="wm-dot">BEL</span>ION</span></span>
    </a>
    <nav class="nav-links" id="navLinks" aria-label="Main">
      <span class="nav-pill" aria-hidden="true"></span>
      <span class="nav-indicator" aria-hidden="true"></span>
      <div class="nav-item"><a class="nav-link" data-nav="home" href="index.html">Home</a></div>
      ${megaTriggerHTML('shop')}
      ${megaTriggerHTML('collections')}
      <div class="nav-item"><a class="nav-link" data-nav="about" href="our-story.html">About Us</a></div>
      <div class="nav-item"><a class="nav-link" data-nav="contact" href="#contact">Contact</a></div>
    </nav>
    <div class="mega" id="mega" aria-hidden="true">
      <div class="mega-surface"><div class="mega-clip">
        ${megaPanelHTML('shop')}
        ${megaPanelHTML('collections')}
      </div></div>
    </div>
    <div class="nav-right">
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <button type="button" class="icon-btn" id="cartBtn" tabindex="0" aria-label="Open bag" aria-haspopup="dialog" aria-controls="cartDrawer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
        <span class="cart-count" id="cartCount" style="display:none">0</span>
      </button>
    </div>
  </div>
</header>
`;
  initAnnounceBar();
}

// Top announcement bar: shows one message at a time, with a pause button.
function initAnnounceBar(){
  const bar = document.querySelector('.announce-bar');
  if(!bar) return;
  const slides = bar.querySelectorAll('.announce-slide');
  const btn = bar.querySelector('.announce-toggle');
  if(slides.length < 2) return;
  let i = 0, paused = false, hover = false;
  setInterval(function(){
    if(paused || hover) return;
    slides[i].classList.remove('is-active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-active');
  }, 3500);
  bar.addEventListener('mouseenter', function(){ hover = true; });
  bar.addEventListener('mouseleave', function(){ hover = false; });
  if(btn) btn.addEventListener('click', function(){
    paused = !paused;
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Play announcements' : 'Pause announcements');
    btn.innerHTML = paused ? '&#9654;' : '&#10074;&#10074;';
  });
}

// "Find your scent" band, shown above the newsletter on the shop and product pages (same wording as the Shop menu).
function quizBandHtml(){
  if(!document.querySelector('.product-detail, #relatedRoot, main > .full-grid')) return '';
  return `
<section class="quiz-band" aria-label="Find your scent">
  <div class="quiz-band-inner">
    <div>
      <div class="eyebrow">Not sure where to start?</div>
      <h2>Find your scent</h2>
      <p>One quick question, and we'll point you to the Kiva Belion fragrance that fits you best.</p>
    </div>
    <a class="btn btn-primary" href="quiz.html">Take the quiz <span class="btn-arrow" aria-hidden="true">→</span></a>
  </div>
</section>`;
}

function injectFooterAndModals(){
  const el = document.getElementById('site-footer-modals');
  if(!el) return;
  el.outerHTML = `
${quizBandHtml()}
<!-- EMAIL UPDATES -->
<section class="newsletter">
  <h2>Stay in the loop</h2>
  <p>New fragrances and restocks, straight to your inbox.</p>
  <form class="newsletter-form" id="newsletterForm" novalidate>
    <input type="email" required placeholder="Your email address" id="newsletterEmail" autocomplete="email" aria-label="Email address">
    <input type="text" name="_honey" id="newsletterHoney" tabindex="-1" autocomplete="off" style="position:absolute; left:-9999px; opacity:0; height:0; width:0;" aria-hidden="true">
    <button type="submit" class="btn btn-primary" id="newsletterBtn">Subscribe</button>
  </form>
  <div class="newsletter-msg" id="newsletterMsg" role="status" aria-live="polite"></div>
  <p class="newsletter-fine">We'll only use your email to send Kiva Belion updates. <a href="privacy.html">Privacy</a> · Prefer WhatsApp? <a id="updatesWaBtn" href="${WA_BASE}?text=${encodeURIComponent('Hi Kiva Belion! Please add me to your updates list.')}" target="_blank" rel="noopener">Join there instead</a>.</p>
</section>

<a class="whatsapp-float" href="${WA_BASE}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
  <svg viewBox="0 0 32 32" fill="#fff"><path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.36.66 4.56 1.8 6.44L4 29l7.72-1.75a11.9 11.9 0 0 0 4.3.8h.01c6.62 0 12.02-5.4 12.02-12.02C28.05 8.4 22.65 3 16.02 3zm0 21.9h-.01c-1.36 0-2.7-.36-3.87-1.04l-.28-.16-4.58 1.04 1.06-4.46-.18-.29a9.9 9.9 0 0 1-1.5-5.27C6.66 9.44 10.8 5.3 16.02 5.3c2.62 0 5.08 1.02 6.93 2.87a9.72 9.72 0 0 1 2.87 6.9c0 5.22-4.14 9.83-9.8 9.83zm5.4-7.33c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.47 1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.48.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>
</a>

<!-- FOOTER -->
<footer id="contact">
  <div class="footer-grid">
    <div class="footer-brand">
      <span class="logo-chip"><img src="assets/logo-200.png" alt="Kiva Belion" width="500" height="450" onerror="this.outerHTML='<span class=&quot;logo-text&quot;>KIVA BELION</span>'"></span>
      <p>Eau de parfums made by us in Karachi, Pakistan.</p>
      <div class="socials socials-brand">${socialLinksHTML()}</div>
      <div class="payment-note"><span class="dot"></span> Cash on Delivery in Karachi · WhatsApp orders</div>
    </div>
    <div>
      <h3>Shop</h3>
      <ul>
        <li><a href="signature-collection.html">Signature Collection</a></li>
        ${SHOW_INSPIRED ? '<li><a href="inspired-collection.html">Inspired by Icons</a></li>' : ''}
        <li><a href="our-story.html">Our story</a></li>
        <li><a href="index.html">Home</a></li>
      </ul>
    </div>
    <div>
      <h3>Support</h3>
      <ul>
        <li><a href="track-order.html">Track your order</a></li>
        <li><a href="returns.html">Shipping &amp; returns</a></li>
        <li><a href="quiz.html">Find your scent</a></li>
        <li><a href="faq.html">FAQs</a></li>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms of Service</a></li>
      </ul>
    </div>
    <div>
      <h3>Get in touch</h3>
      <ul>
        <li><a href="tel:+${WHATSAPP_NUMBER}">Call: ${PHONE_DISPLAY}</a></li>
        <li><a href="${WA_BASE}" target="_blank" rel="noopener">WhatsApp: ${PHONE_DISPLAY}</a></li>
        <li><a class="footer-email" href="mailto:kivabelion@gmail.com">kivabelion@gmail.com</a></li>
        <li><span style="color:var(--text-muted); font-size:14px;">Karachi, Pakistan</span></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Kiva Belion. All rights reserved.</span>
  </div>
</footer>

<!-- CART -->
<div class="overlay" id="overlay"></div>
<aside class="cart-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle">
  <div class="cart-head">
    <h2 id="cartTitle">Your bag</h2>
    <button class="close-btn" id="closeCart" aria-label="Close cart">&times;</button>
  </div>
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-foot">
    <div class="subtotal-row"><span>Subtotal</span><strong id="cartSubtotal">PKR 0</strong></div>
    <button class="btn btn-primary" style="width:100%; justify-content:center;" id="checkoutBtn">Checkout</button>
  </div>
</aside>

<!-- CHECKOUT MODAL -->
<div class="modal" id="checkoutModal" role="dialog" aria-modal="true" aria-label="Checkout">
  <div class="modal-box" id="modalBox"></div>
</div>
`;
}

injectHeader();
injectFooterAndModals();
