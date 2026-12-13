/* ============ SHARED PRODUCT DATA ============ */
const LIQUID = {
  noor:      'rgba(232,224,200,0.45)',
  zaroud:    'rgba(179,107,42,0.55)',
  gulnar:    'rgba(224,110,110,0.45)',
  shab:      'rgba(90,55,80,0.55)',
  ambergris: 'rgba(150,100,60,0.5)',
  citrine:   'rgba(200,196,90,0.45)',
  sauvagenoir: 'rgba(150,180,190,0.4)',
  bleuele:     'rgba(70,100,140,0.45)',
  oudreserve:  'rgba(120,70,40,0.5)',
  blackopu:    'rgba(70,50,45,0.55)',
  baccbloom:   'rgba(200,90,60,0.45)',
  aventusn:    'rgba(90,110,80,0.45)'
};

const PRODUCTS = [
  {id:'lady-aura', name:'Lady Aura', price:2599, compareAtPrice:4899,
   notes:'Rose · Jasmine · Vanilla · Lavender · Bergamot', noteList:['Rose','Jasmine','Vanilla','Lavender','Bergamot'], image:'assets/products/lady-aura.jpg',
   video:'assets/videos/lady-aura.mp4', videoPoster:'assets/videos/lady-aura-poster.jpg',
   gender:'women',
   desc:'Lady Aura is a 50 ml Eau de Parfum for her, mixed and bottled by us in Karachi.'},
  {id:'nura-men', name:'Nura Men', price:4999, compareAtPrice:7499,
   notes:'Citrus · Coconut · Amber · Patchouli', noteList:['Citrus','Coconut','Amber','Patchouli'], image:'assets/products/nura-men.jpg',
   video:'assets/videos/nura-men.mp4', videoPoster:'assets/videos/nura-men-poster.jpg',
   gender:'men',
   desc:'Nura Men is a 50 ml Eau de Parfum for him, mixed and bottled by us in Karachi.'},
  {id:'zarnish', name:'Zarnish', price:4250, compareAtPrice:6450,
   notes:'Jasmine · Rose · Sandalwood · Musk', noteList:['Jasmine','Rose','Sandalwood','Musk'], image:'assets/products/zarnish.jpg',
   video:'assets/videos/zarnish.mp4', videoPoster:'assets/videos/zarnish-poster.jpg',
   gender:'unisex',
   desc:'Zarnish is a 50 ml Eau de Parfum for everyone, mixed and bottled by us in Karachi.'},
];

const INSPIRED = [
  {id:'sauvagenoir', name:'Sauvage Noir', inspiredBy:'Dior Sauvage', notes:'Bergamot · Ambroxan', price:5500,
   gender:'men', family:'fresh', intensity:'bold',
   desc:'Our interpretation of the modern fresh-spicy classic — sharp bergamot up top, settling into a clean, radiant ambroxan base. Versatile and easy to wear.'},
  {id:'bleuele', short:'Citrus and aromatic woods — clean, sharp and office-friendly.', name:'Bleu Elegance', inspiredBy:'Chanel Bleu de Chanel', notes:'Citrus · Woods', price:5500,
   gender:'men', family:'fresh', intensity:'bold',
   desc:'Citrus and aromatic woods in a clean, confident composition inspired by one of the most iconic men\'s fragrances. Sharp, elegant, and office-appropriate.'},
  {id:'oudreserve', name:'Oud Wood Reserve', inspiredBy:'Tom Ford Oud Wood', notes:'Oud · Sandalwood', price:6500,
   gender:'men', family:'woody', intensity:'bold',
   desc:'Smooth oud layered over creamy sandalwood and a hint of spice — our take on a luxury house classic, bottled at a fraction of the price.'},
  {id:'blackopu', short:'Dark coffee and sweet vanilla — a bold evening scent.', name:'Black Opulence', inspiredBy:'YSL Black Opium', notes:'Coffee · Vanilla', price:5900,
   gender:'women', family:'sweet', intensity:'bold',
   desc:'Dark coffee and sweet vanilla collide in this bold, addictive evening scent inspired by a modern icon. Not for the faint-hearted.'},
  {id:'baccbloom', name:'Baccarat Bloom', inspiredBy:'MFK Baccarat Rouge 540', notes:'Saffron · Amber', price:6900,
   gender:'unisex', family:'sweet', intensity:'bold',
   desc:'Saffron, amber and a crystalline musk base — our tribute to one of the most talked-about niche fragrances of the decade.'},
  {id:'aventusn', name:'Aventus Noir', inspiredBy:'Creed Aventus', notes:'Pineapple · Birch', price:6900,
   gender:'men', family:'fresh', intensity:'bold',
   desc:'Fruity top notes over smoky birch and musk — inspired by the fragrance that changed how the world thinks about "confidence in a bottle".'},
];

const ALL_PRODUCTS = PRODUCTS.concat(SHOW_INSPIRED ? INSPIRED : []);   // SHOW_INSPIRED lives in partials.js

/* ============ FRAGRANCE PYRAMID (Top / Heart / Base) ============
   NOTE FOR OWNER: these are working notes derived from each scent's description.
   Replace them with your real formula notes before launch.
   They are hidden on product pages while SHOW_FRAGRANCE_PYRAMID (partials.js) is false. */
const PYRAMIDS = {
  sauvagenoir: {top:['Bergamot'],       heart:['Spice'],                    base:['Ambroxan']},
  bleuele:     {top:['Citrus'],         heart:['Aromatic Herbs'],           base:['Woods']},
  oudreserve:  {top:['Spice'],          heart:['Oud'],                      base:['Sandalwood']},
  blackopu:    {top:['Coffee'],         heart:['Floral Accord'],            base:['Vanilla']},
  baccbloom:   {top:['Saffron'],        heart:['Jasmine'],                  base:['Amber','Musk']},
  aventusn:    {top:['Pineapple'],      heart:['Birch'],                    base:['Musk']},
};
ALL_PRODUCTS.forEach(p => { p.pyramid = SHOW_FRAGRANCE_PYRAMID ? (PYRAMIDS[p.id] || null) : null; });

const FAMILY_LABEL = {fresh:'Fresh', floral:'Floral', sweet:'Warm & Sweet', woody:'Woody'};
const GENDER_LABEL = {men:'For him', women:'For her', unisex:'Unisex'};
const INTENSITY_LABEL = {light:'Light — everyday', bold:'Bold — statement'};

function getProductById(id){
  return ALL_PRODUCTS.find(p=>p.id===id);
}

// 'ok' = can be ordered, 'sold' = marked soldOut:true
function orderState(p){
  return p.soldOut ? 'sold' : 'ok';
}

// Each product has its own static page, e.g. noir-eau-de-parfum.html
function productUrl(p){
  return p.id + '-eau-de-parfum.html';
}

// inject dynamic liquid-fill CSS rules once per page
(function injectLiquidStyles(){
  const styleTag = document.createElement('style');
  document.head.appendChild(styleTag);
  let rules = '';
  Object.keys(LIQUID).forEach(k=>{
    rules += `.liquid-${k}{ --liquid:${LIQUID[k]}; }\n`;
  });
  styleTag.textContent = rules;
})();

function bottleVisualHTML(p){
  const st = orderState(p);
  const badge = st === 'sold' ? `<div class="sale-badge sold-badge">Sold out</div>`
              : (p.compareAtPrice ? `<div class="sale-badge">Sale</div>` : '');
  if(p.image){
    return `<div class="bottle-wrap photo-wrap">${badge}<img src="${p.image}" alt="${p.name}" loading="lazy"></div>`;
  }
  return `<div class="bottle-wrap liquid-${p.id}">${badge}<svg viewBox="0 0 120 240"><use href="#bottle-shape"/></svg></div>`;
}

function priceHTML(p){
  if(p.compareAtPrice && p.compareAtPrice > p.price){
    return `<div class="price">PKR ${p.price.toLocaleString()} <span class="compare-price">PKR ${p.compareAtPrice.toLocaleString()}</span></div>`;
  }
  return `<div class="price">PKR ${p.price.toLocaleString()}</div>`;
}

function shortDesc(p){
  if(p.short) return p.short;
  if(!p.desc) return '';
  const max = 100;
  const sentences = p.desc.match(/[^.!?]+[.!?]+(\s|$)/g) || [p.desc];
  let out = '';
  for(const s of sentences){
    if((out + s).trim().length <= max) out += s; else break;
  }
  out = out.trim();
  if(out) return out;
  const clause = p.desc.split(' — ')[0].trim();
  if(clause.length >= 25 && clause.length <= max) return clause.replace(/[,;:]$/, '') + '.';
  return p.desc.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

function renderProductCard(p, container){
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  const visual = bottleVisualHTML(p);
  const priceBlock = priceHTML(p);
  card.innerHTML = `
    <a href="${productUrl(p)}" class="card-media-link">
      ${visual}
      ${p.inspiredBy ? `<div class="inspired-tag">Inspired by ${p.inspiredBy}</div>` : ''}
      <h3>${p.name}</h3>
      ${p.notes ? `<div class="notes">${p.notes}</div>` : ''}
      <div class="size-tag">${p.inspiredBy ? '100 ML' : '50 ML'}</div>
      <p class="card-desc">${shortDesc(p)}</p>
      ${priceBlock}
    </a>
    <div class="card-actions">
      <a href="${productUrl(p)}" class="view-details-btn">View Details</a>
      ${orderState(p) === 'ok' ? `<button class="add-btn" data-id="${p.id}">Add to bag</button>` : `<button class="add-btn" disabled>Sold out</button>`}
    </div>
  `;
  container.appendChild(card);
}

/* ============ WHATSAPP ORDER MESSAGE ============ */
// items: array of {name, price, qty}. Uses WA_BASE from partials.js
/* ============ CUSTOMER REVIEWS ============
   Add ONLY real reviews from real customers (with their permission).
   Format: {name:'Ali R.', city:'Karachi', product:'Noir', rating:5, text:'Their own words.'}
   While this list is empty, the site shows an honest "be the first" message instead. */
const REVIEWS = [];
