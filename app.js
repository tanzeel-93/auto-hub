

/* ══════════════════════════════════════════════════
   AUTOHUB MARKETPLACE — script.js
   Complete SPA logic: cart, wishlist, filters,
   modals, theme, search, countdown, charts
══════════════════════════════════════════════════ */

'use strict';

/* ══ DATA ══════════════════════════════════════════ */
const PRODUCTS = [
  // Car Accessories
  {id:1,  name:'Premium Wireless Car Charger Mount', category:'car',    emoji:'📱', price:2499,  original:3999,  rating:4.8, reviews:312, badge:'hot',  tags:['wireless','charging','mount'],     specs:{Brand:'AutoDrive',Compatibility:'Universal',Charging:'15W Fast',Mount:'Magnetic'}},
  {id:2,  name:'Dashboard Camera 4K HDR Night Vision', category:'car',   emoji:'📷', price:6999,  original:9999,  rating:4.9, reviews:189, badge:'new',  tags:['dashcam','4k','safety'],           specs:{Resolution:'4K UHD',FOV:'170°',Storage:'128GB max',GPS:'Built-in'}},
  {id:3,  name:'Car Air Purifier HEPA Filter',         category:'car',   emoji:'🌬️', price:1899,  original:2499,  rating:4.6, reviews:94,  badge:null,  tags:['air','purifier','health'],          specs:{Coverage:'Car interior',Filter:'HEPA H13',Noise:'<25dB',Power:'USB-C'}},
  {id:4,  name:'Universal Roof Box Carrier 450L',      category:'car',   emoji:'📦', price:18999, original:24999, rating:4.7, reviews:67,  badge:'hot',  tags:['roof','storage','travel'],          specs:{Capacity:'450L',Load:'75kg',Material:'ABS',Color:'Matte Black'}},
  {id:5,  name:'LED Interior Ambient Light Kit',       category:'car',   emoji:'💡', price:899,   original:1299,  rating:4.5, reviews:445, badge:null,  tags:['led','ambient','interior'],         specs:{Colors:'16M RGB',Length:'4×1.5m',Control:'App/Remote',Power:'12V'}},
  {id:6,  name:'Car Seat Organizer Leather Premium',   category:'car',   emoji:'🗂️', price:1299,  original:null,  rating:4.4, reviews:221, badge:'new',  tags:['organizer','storage','leather'],   specs:{Material:'PU Leather',Pockets:'8',Fit:'Universal',Style:'Premium'}},
  // Bike Accessories
  {id:7,  name:'Motorcycle Tank Bag 15L Waterproof',   category:'bike',  emoji:'🎒', price:3299,  original:4499,  rating:4.8, reviews:156, badge:'hot',  tags:['tank','bag','waterproof'],         specs:{Capacity:'15L',Material:'Nylon 600D',Waterproof:'IPX6',Attachment:'Magnetic'}},
  {id:8,  name:'Handlebar Phone Mount Pro',            category:'bike',  emoji:'📲', price:799,   original:1199,  rating:4.6, reviews:389, badge:null,  tags:['mount','phone','handlebar'],       specs:{Compatibility:'4.7"–7.2"',Material:'Aluminium',Rotation:'360°',Lock:'Anti-vibration'}},
  {id:9,  name:'Bike GPS Tracker Real-time',           category:'bike',  emoji:'📍', price:4499,  original:5999,  rating:4.7, reviews:82,  badge:'new',  tags:['gps','tracker','security'],        specs:{Network:'4G LTE',Battery:'30 days',Alert:'Theft/Tow',App:'iOS+Android'}},
  {id:10, name:'Motorcycle Cover Waterproof XL',       category:'bike',  emoji:'🛡️', price:1499,  original:1999,  rating:4.5, reviews:203, badge:null,  tags:['cover','protection','outdoor'],    specs:{Size:'XL Universal',Material:'Polyester 210T',UV:'Resistant',Bag:'Storage bag included'}},
  // Riding Gear
  {id:11, name:'Full-Face Helmet DOT/ECE Certified',   category:'gear',  emoji:'🪖', price:7999,  original:11999, rating:4.9, reviews:445, badge:'hot',  tags:['helmet','safety','fullface'],      specs:{Certification:'DOT + ECE 22.06',Shell:'ABS+Fiberglass',Visor:'Anti-scratch',Weight:'1.4kg'}},
  {id:12, name:'Riding Jacket CE Level 2 Armor',       category:'gear',  emoji:'🧥', price:12999, original:16999, rating:4.8, reviews:178, badge:null,  tags:['jacket','armor','safety'],         specs:{Material:'Cordura 600D',Armor:'CE Level 2',Fit:'European cut',Ventilation:'12 zips'}},
  {id:13, name:'Anti-Vibration Riding Gloves Pro',     category:'gear',  emoji:'🧤', price:2499,  original:3499,  rating:4.7, reviews:290, badge:'new',  tags:['gloves','vibration','touchscreen'],specs:{Palm:'Anti-vibration gel',Touchscreen:'Yes',Wrist:'Velcro adjust',Knuckle:'Carbon fiber'}},
  {id:14, name:'Waterproof Riding Boots Adventure',    category:'gear',  emoji:'👢', price:9499,  original:12999, rating:4.8, reviews:134, badge:null,  tags:['boots','waterproof','ankle'],      specs:{Material:'Full-grain leather',Sole:'Vibram',Ankle:'CE certified',Waterproof:'GORE-TEX'}},
  // Vehicle Care
  {id:15, name:'Nano Ceramic Car Polish Kit 500ml',    category:'care',  emoji:'✨', price:2199,  original:2999,  rating:4.7, reviews:567, badge:'hot',  tags:['polish','ceramic','paint'],        specs:{Volume:'500ml',Type:'Nano Ceramic',Gloss:'Duration 12m',Application:'Machine/Hand'}},
  {id:16, name:'Foam Cannon Snow Wash Kit',            category:'care',  emoji:'🫧', price:3499,  original:4999,  rating:4.6, reviews:231, badge:null,  tags:['foam','wash','detailing'],         specs:{Ratio:'16:1 adj.',Thread:'1/4" QC',Material:'Brass+SS',Compatible:'All pressure washers'}},
  {id:17, name:'OBD2 Scanner Bluetooth Diagnostic',   category:'care',  emoji:'🔧', price:1299,  original:1899,  rating:4.5, reviews:445, badge:'new',  tags:['obd2','diagnostic','scanner'],     specs:{Protocol:'OBD2 All',Bluetooth:'5.0',App:'Free iOS+Android',Codes:'15,000+ DTC'}},
  {id:18, name:'Tyre Inflator Digital Cordless 150PSI',category:'care',  emoji:'🔩', price:3999,  original:5499,  rating:4.8, reviews:312, badge:null,  tags:['tyre','inflator','cordless'],      specs:{Max:'150 PSI',Battery:'2500mAh',Time:'4 min car tyre',Display:'Digital LCD'}},
  // Electronics
  {id:19, name:'Apple CarPlay Android Auto Adapter',   category:'electronics', emoji:'🎛️', price:4999, original:6999, rating:4.8, reviews:198, badge:'hot', tags:['carplay','android','wireless'],  specs:{Type:'Wireless dongle',Latency:'<150ms',Compatibility:'iOS 10+/Android 9+',USB:'Type-A'}},
  {id:20, name:'360° Bird Eye View Camera System',     category:'electronics', emoji:'📹', price:8999, original:12999,rating:4.7, reviews:89,  badge:null,  tags:['camera','360','parking'],        specs:{Resolution:'4×720p AHD',View:'360° panoramic',Night:'Starlight',Waterproof:'IP69K'}},
  {id:21, name:'Car Audio Amplifier 1000W Class D',    category:'electronics', emoji:'🔊', price:7499, original:9999, rating:4.6, reviews:144, badge:'new', tags:['audio','amplifier','sound'],     specs:{Power:'1000W Max',Channels:'4',Impedance:'2-8Ω',THD:'<0.1%'}},
  {id:22, name:'LED Headlight Conversion H4 8000lm',   category:'electronics', emoji:'💡', price:2799, original:3999, rating:4.7, reviews:678, badge:'hot', tags:['led','headlight','conversion'],  specs:{Lumens:'8000lm/pair',Color:'6000K',Fan:'Active cooling',Warranty:'3 years'}},
  // Travel Essentials
  {id:23, name:'Rooftop Tent 2-Person Quick Setup',    category:'travel', emoji:'⛺', price:32999, original:44999,rating:4.9, reviews:56,  badge:'new',  tags:['tent','rooftop','camping'],       specs:{Persons:'2',Setup:'60 sec',Mattress:'75mm foam',Weight:'45kg'}},
  {id:24, name:'Portable Power Station 500Wh',         category:'travel', emoji:'🔋', price:18999, original:24999,rating:4.8, reviews:124, badge:'hot',  tags:['power','portable','camping'],     specs:{Capacity:'500Wh',Output:'AC+USB+DC',Solar:'200W input',Weight:'6.3kg'}},
  {id:25, name:'Dual Action Air Compressor 12V 150PSI',category:'travel', emoji:'⚙️', price:2999, original:3999, rating:4.6, reviews:289, badge:null,   tags:['compressor','air','tyre'],        specs:{PSI:'150 max',Cable:'3m power',Gauge:'Digital',Auto:'Stop at preset PSI'}},
  {id:26, name:'Biker Travel Backpack 30L Waterproof', category:'travel', emoji:'🎒', price:5499, original:7499, rating:4.7, reviews:345, badge:null,   tags:['backpack','travel','waterproof'],  specs:{Capacity:'30L',Material:'Ripstop Nylon',Rain:'Cover included',Laptop:'17" sleeve'}},
  // Performance
  {id:27, name:'Cold Air Intake Performance Kit',      category:'performance', emoji:'🌀', price:9999,  original:13999,rating:4.6, reviews:78,  badge:'new', tags:['intake','performance','hp'],     specs:{Gain:'+8-12 HP',Material:'Aluminium + Foam',Fit:'Universal 2.75" pipe',Filter:'Washable'}},
  {id:28, name:'Sport Exhaust System Stainless 304',   category:'performance', emoji:'🏎️', price:24999, original:34999,rating:4.8, reviews:45,  badge:'hot', tags:['exhaust','sport','sound'],       specs:{Material:'SS304',Flow:'+15% improved',Sound:'Sport tone',Fitment:'Custom order'}},
];

const REVIEWS = [
  {name:'Karthik Rajan',   avatar:'👨',  stars:5, product:'LED Headlight Conversion', text:'Absolutely transformed my car\'s night visibility. Installation was straightforward and the difference is night and day. Worth every rupee!', verified:true, date:'Dec 2024'},
  {name:'Priya Menon',     avatar:'👩',  stars:5, product:'Full-Face Helmet',          text:'The safety certifications give me confidence and the fit is perfect. Ventilation is excellent even in summer heat. Highly recommended for daily riders.', verified:true, date:'Nov 2024'},
  {name:'Rahul Sharma',    avatar:'🧔',  stars:4, product:'OBD2 Scanner',              text:'Works great with my Maruti Swift. The app interface could be better designed but the diagnostic data is accurate. Good value product.', verified:true, date:'Nov 2024'},
  {name:'Sneha Iyer',      avatar:'👩‍💼', stars:5, product:'Riding Jacket CE Level 2',  text:'Bought for long-distance touring. The armor is CE certified and the ventilation zips are a lifesaver. Premium build quality at a fair price.', verified:true, date:'Oct 2024'},
  {name:'Vikram Nair',     avatar:'🧑',  stars:5, product:'Nano Ceramic Polish',       text:'My car\'s paint looked brand new after one application. The hydrophobic effect is real — water beads off beautifully. Will buy again.', verified:true, date:'Oct 2024'},
  {name:'Ananya Das',      avatar:'👱‍♀️', stars:4, product:'Portable Power Station',    text:'Took it on a 3-day Ladakh trip. Kept our phones, camera, and lights charged the whole trip from solar charging. Slight weight is expected for 500Wh.', verified:true, date:'Sep 2024'},
];

/* ══ STATE ═════════════════════════════════════════ */
const state = {
  cart:      JSON.parse(localStorage.getItem('ah_cart')     || '[]'),
  wishlist:  JSON.parse(localStorage.getItem('ah_wish')     || '[]'),
  theme:     localStorage.getItem('ah_theme') || 'light',
  catalog: {
    search: '', category: 'all', sort: 'default',
    maxPrice: 50000, minRating: 0, page: 1, perPage: 8,
  },
  activeModal: null,
  announceClosed: false,
};

/* ══ UTILS ═════════════════════════════════════════ */
const qs  = (s,el=document)=>el.querySelector(s);
const qsa = (s,el=document)=>Array.from(el.querySelectorAll(s));
const fmt = n=>'₹'+n.toLocaleString('en-IN');
const pct = (p,o)=>o?Math.round((o-p)/o*100):0;
const stars = r=>{
  const f=Math.floor(r), h=r%1>=.5;
  return '★'.repeat(f)+(h?'½':'')+'☆'.repeat(5-f-(h?1:0));
};
const save = ()=>{
  localStorage.setItem('ah_cart',  JSON.stringify(state.cart));
  localStorage.setItem('ah_wish',  JSON.stringify(state.wishlist));
};

/* ══ TOAST ═════════════════════════════════════════ */
const toastContainer = Object.assign(document.createElement('div'),{className:'toast-container'});
document.body.appendChild(toastContainer);
function toast(msg, type='success', duration=3000){
  const icons={success:'bi-check-circle-fill',error:'bi-x-circle-fill',info:'bi-info-circle-fill',warning:'bi-exclamation-triangle-fill'};
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<i class="bi ${icons[type]||icons.info} toast-icon"></i><span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button><div class="toast-bar"></div>`;
  toastContainer.appendChild(t);
  requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('show')));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400)},duration);
}

/* ══ THEME ═════════════════════════════════════════ */
function applyTheme(t){
  document.documentElement.classList.toggle('dark',t==='dark');
  localStorage.setItem('ah_theme',t);
  state.theme=t;
  qsa('.theme-toggle-btn').forEach(b=>b.textContent=t==='dark'?'☀️':'🌙');
}
applyTheme(state.theme);

/* ══ PAGE LOADER ═══════════════════════════════════ */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const l=qs('#page-loader');
    if(l)l.classList.add('done');
  },900);
});

/* ══ SCROLL REVEAL ═════════════════════════════════ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

function initReveal() {
  qsa('.reveal').forEach(el => revealObs.observe(el));
}

/* ══ COUNTERS ══════════════════════════════════════ */
function animNum(el){
  const target=parseInt(el.dataset.target||0),suf=el.dataset.suf||'';
  let cur=0;const step=target/60;
  const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=Math.round(cur).toLocaleString()+suf;if(cur>=target)clearInterval(t)},16);
}
const numObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){animNum(e.target);numObs.unobserve(e.target)}});
},{threshold:.5});

/* ══ NAVBAR ════════════════════════════════════════ */
function initNavbar(){
  const nav=qs('#navbar');
  window.addEventListener('scroll',()=>nav?.classList.toggle('scrolled',scrollY>10),{passive:true});

  // Hamburger
  qs('.hamburger')?.addEventListener('click',()=>{
    qs('.mobile-nav')?.classList.add('open');
    qs('.nav-overlay')?.classList.add('open');
  });
  qs('.mobile-nav-close')?.addEventListener('click',closeMobileNav);
  qs('.nav-overlay')?.addEventListener('click',closeMobileNav);
  function closeMobileNav(){
    qs('.mobile-nav')?.classList.remove('open');
    qs('.nav-overlay')?.classList.remove('open');
  }

  // Theme btn
  qsa('.theme-toggle-btn').forEach(b=>b.addEventListener('click',()=>applyTheme(state.theme==='dark'?'light':'dark')));

  // Announce close
  qs('.announce-close')?.addEventListener('click',()=>{
    qs('#announce-bar')?.remove();
  });

  // Cart btn
  qs('#cart-btn')?.addEventListener('click',openCart);
  qs('#mobile-cart-btn')?.addEventListener('click',openCart);

  // Wishlist btn
  qs('#wish-btn')?.addEventListener('click',openWishlist);

  // Nav search
  qs('#nav-search-input')?.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      state.catalog.search=e.target.value.trim();
      scrollToCatalog();
      renderCatalog();
    }
  });
  qs('#nav-search-btn')?.addEventListener('click',()=>{
    state.catalog.search=qs('#nav-search-input')?.value.trim()||'';
    scrollToCatalog();
    renderCatalog();
  });

  // Nav category pills
  qsa('.nav-cat-item').forEach(item=>{
    item.addEventListener('click',()=>{
      qsa('.nav-cat-item').forEach(x=>x.classList.remove('active'));
      item.classList.add('active');
      state.catalog.category=item.dataset.cat||'all';
      scrollToCatalog();
      renderCatalog();
    });
  });
}

/* ══ CART ══════════════════════════════════════════ */
function openCart(){
  qs('#cart-sidebar')?.classList.add('open');
  qs('#cart-overlay')?.classList.add('open');
  document.body.style.overflow='hidden';
  renderCart();
}
function closeCart(){
  qs('#cart-sidebar')?.classList.remove('open');
  qs('#cart-overlay')?.classList.remove('open');
  document.body.style.overflow='';
}
function addToCart(productId, qty=1){
  const prod=PRODUCTS.find(p=>p.id===productId);
  if(!prod)return;
  const existing=state.cart.find(i=>i.id===productId);
  if(existing){existing.qty=Math.min(existing.qty+qty,10)}
  else{state.cart.push({id:productId,qty})}
  save();
  updateCartBadge();
  renderCart();
  toast(`<strong>${prod.name.slice(0,28)}...</strong> added to cart 🛒`,'success');
  // Update btn state
  qsa(`[data-add="${productId}"]`).forEach(b=>{
    b.classList.add('added');b.innerHTML='<i class="bi bi-check"></i> Added';
    setTimeout(()=>{b.classList.remove('added');b.innerHTML='<i class="bi bi-bag-plus"></i> Add to Cart'},2000);
  });
}
function removeFromCart(productId){
  state.cart=state.cart.filter(i=>i.id!==productId);
  save();updateCartBadge();renderCart();
}
function updateCartQty(productId, delta){
  const item=state.cart.find(i=>i.id===productId);
  if(!item)return;
  item.qty=Math.max(1,Math.min(item.qty+delta,10));
  save();updateCartBadge();renderCart();
}
function updateCartBadge(){
  const count=state.cart.reduce((s,i)=>s+i.qty,0);
  qsa('.cart-badge').forEach(b=>{b.textContent=count;b.style.display=count?'flex':'none'});
}
function renderCart(){
  const body=qs('#cart-body');
  if(!body)return;
  if(state.cart.length===0){
    body.innerHTML=`<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p><button class="btn-link" onclick="closeCart();scrollToCatalog()"><i class="bi bi-bag"></i> Start Shopping</button></div>`;
    renderCartTotals();return;
  }
  body.innerHTML=state.cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return'';
    return`<div class="cart-item">
      <div class="cart-item-img">${p.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${fmt(p.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateCartQty(${p.id},-1)"><i class="bi bi-dash"></i></button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${p.id},1)"><i class="bi bi-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${p.id})" title="Remove"><i class="bi bi-x-lg"></i></button>
    </div>`;
  }).join('');
  renderCartTotals();
}
function renderCartTotals(){
  const sub=state.cart.reduce((s,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0)},0);
  const ship=sub>2000?0:99;const disc=sub>5000?Math.round(sub*.05):0;const total=sub+ship-disc;
  const el=qs('#cart-totals');
  if(!el)return;
  el.innerHTML=`
    <div class="cart-total-row"><span>Subtotal</span><span>${fmt(sub)}</span></div>
    ${disc?`<div class="cart-total-row" style="color:var(--success)"><span>Discount (5%)</span><span>−${fmt(disc)}</span></div>`:''}
    <div class="cart-total-row"><span>Shipping</span><span>${ship===0?'<span style="color:var(--success)">FREE</span>':fmt(ship)}</span></div>
    <div class="cart-total-row grand"><span>Total</span><span class="cart-total-val">${fmt(total)}</span></div>`;
}

/* ══ WISHLIST ══════════════════════════════════════ */
function toggleWishlist(productId){
  const inList=state.wishlist.includes(productId);
  if(inList){state.wishlist=state.wishlist.filter(x=>x!==productId)}
  else{state.wishlist.push(productId)}
  save();
  updateWishBadge();
  qsa(`[data-wish="${productId}"]`).forEach(b=>{
    b.classList.toggle('active',!inList);
    b.innerHTML=!inList?'❤️':'🤍';
  });
  toast(inList?'Removed from wishlist':'Added to wishlist ❤️', inList?'info':'success');
}
function updateWishBadge(){
  qsa('.wish-badge').forEach(b=>{
    b.textContent=state.wishlist.length;
    b.style.display=state.wishlist.length?'flex':'none';
  });
}
function openWishlist(){
  const modal=qs('#wishlist-modal');
  if(!modal)return;
  const grid=qs('#wishlist-grid');
  if(!grid)return;
  if(state.wishlist.length===0){
    grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><i class="bi bi-heart"></i><p>No saved items</p></div>`;
  } else {
    grid.innerHTML=state.wishlist.map(id=>{
      const p=PRODUCTS.find(x=>x.id===id);if(!p)return'';
      return renderProductCard(p);
    }).join('');
    initProductCardListeners(grid);
  }
  modal.classList.add('open');
  document.body.style.overflow='hidden';
}

/* ══ PRODUCT CARD ══════════════════════════════════ */
function renderProductCard(p){
  const disc=pct(p.price,p.original);
  const inWish=state.wishlist.includes(p.id);
  const badgeMap={hot:'badge-hot',new:'badge-new',discount:'badge-discount'};
  return`<div class="prod-card" data-product-id="${p.id}">
    <div class="prod-badges">
      ${p.badge?`<span class="${badgeMap[p.badge]||'badge-hot'}">${p.badge.toUpperCase()}</span>`:''}
      ${disc?`<span class="badge-discount">−${disc}%</span>`:''}
    </div>
    <button class="prod-wish ${inWish?'active':''}" data-wish="${p.id}">${inWish?'❤️':'🤍'}</button>
    <div class="prod-img">
      <span style="pointer-events:none">${p.emoji}</span>
      <div class="prod-img-overlay">
        <button class="prod-quick-btn" data-quick="${p.id}"><i class="bi bi-eye"></i> Quick View</button>
      </div>
    </div>
    <div class="prod-body">
      <div class="prod-category">${p.category.charAt(0).toUpperCase()+p.category.slice(1)}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-rating">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
        <span>${p.rating} (${p.reviews})</span>
      </div>
      <div class="prod-price">
        <span class="price-current">${fmt(p.price)}</span>
        ${p.original?`<span class="price-original">${fmt(p.original)}</span><span class="price-save">${disc}% off</span>`:''}
      </div>
    </div>
    <div class="prod-footer">
      <button class="btn-atc" data-add="${p.id}"><i class="bi bi-bag-plus"></i> Add to Cart</button>
      <button class="btn-buy" onclick="openCheckout(${p.id})"><i class="bi bi-zap-fill"></i></button>
    </div>
  </div>`;
}

function initProductCardListeners(container=document){
  qsa('[data-wish]',container).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();toggleWishlist(parseInt(b.dataset.wish))}));
  qsa('[data-add]',container).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();addToCart(parseInt(b.dataset.add))}));
  qsa('[data-quick]',container).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openProductModal(parseInt(b.dataset.quick))}));
}

/* ══ FEATURED PRODUCTS ═════════════════════════════ */
function renderFeatured(){
  const container=qs('#featured-grid');
  if(!container)return;
  const featured=PRODUCTS.slice(0,8);
  container.innerHTML=featured.map(renderProductCard).join('');
  initProductCardListeners(container);
}

/* ══ TRENDING SLIDER ═══════════════════════════════ */
function renderTrending(){
  const container=qs('#trending-slider');
  if(!container)return;
  const trending=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,10);
  container.innerHTML=trending.map(renderProductCard).join('');
  initProductCardListeners(container);

  qs('#slider-left')?.addEventListener('click',()=>container.scrollBy({left:-280,behavior:'smooth'}));
  qs('#slider-right')?.addEventListener('click',()=>container.scrollBy({left:280,behavior:'smooth'}));
}

/* ══ CATALOG ═══════════════════════════════════════ */
function scrollToCatalog(){
  qs('#catalog')?.scrollIntoView({behavior:'smooth',block:'start'});
}
function getFilteredProducts(){
  let prods=[...PRODUCTS];
  const {search,category,sort,maxPrice,minRating}=state.catalog;
  if(search){const q=search.toLowerCase();prods=prods.filter(p=>p.name.toLowerCase().includes(q)||p.tags.some(t=>t.includes(q))||p.category.includes(q))}
  if(category&&category!=='all'){prods=prods.filter(p=>p.category===category)}
  prods=prods.filter(p=>p.price<=maxPrice&&p.rating>=minRating);
  if(sort==='price-asc')prods.sort((a,b)=>a.price-b.price);
  else if(sort==='price-desc')prods.sort((a,b)=>b.price-a.price);
  else if(sort==='rating')prods.sort((a,b)=>b.rating-a.rating);
  else if(sort==='newest')prods.sort((a,b)=>b.id-a.id);
  return prods;
}
function renderCatalog(){
  const container=qs('#catalog-grid');
  if(!container)return;
  const filtered=getFilteredProducts();
  const {page,perPage}=state.catalog;
  const start=(page-1)*perPage, end=start+perPage;
  const paged=filtered.slice(start,end);

  qs('#catalog-count')&&(qs('#catalog-count').textContent=`${filtered.length} products`);

  if(filtered.length===0){
    container.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><i class="bi bi-search"></i><p>No products match your filters</p><button class="btn-link" onclick="resetFilters()"><i class="bi bi-arrow-counterclockwise"></i> Reset Filters</button></div>`;
    qs('#catalog-pagination')&&(qs('#catalog-pagination').innerHTML='');
    return;
  }
  container.innerHTML=paged.map(renderProductCard).join('');
  initProductCardListeners(container);

  // Pagination
  const totalPages=Math.ceil(filtered.length/perPage);
  const pag=qs('#catalog-pagination');
  if(pag){
    pag.innerHTML=Array.from({length:totalPages},(_,i)=>`<button class="pag-btn ${i+1===page?'active':''}" onclick="setCatalogPage(${i+1})">${i+1}</button>`).join('');
  }
}
function setCatalogPage(p){state.catalog.page=p;renderCatalog();scrollToCatalog()}
function resetFilters(){
  state.catalog={search:'',category:'all',sort:'default',maxPrice:50000,minRating:0,page:1,perPage:8};
  qs('#catalog-search-input')&&(qs('#catalog-search-input').value='');
  qs('#price-range')&&(qs('#price-range').value=50000);
  qs('#price-label')&&(qs('#price-label').textContent='Up to ₹50,000');
  qsa('.filter-pill').forEach(p=>p.classList.remove('active'));
  qs('#sort-select')&&(qs('#sort-select').value='default');
  renderCatalog();
  toast('Filters reset','info');
}

function initCatalogControls(){
  // Search
  qs('#catalog-search-input')?.addEventListener('input',e=>{
    state.catalog.search=e.target.value;
    state.catalog.page=1;
    renderCatalog();
  });
  // Sort
  qs('#sort-select')?.addEventListener('change',e=>{
    state.catalog.sort=e.target.value;
    state.catalog.page=1;
    renderCatalog();
  });
  // Category pills
  qsa('.filter-pill[data-cat]').forEach(pill=>{
    pill.addEventListener('click',()=>{
      qsa('.filter-pill[data-cat]').forEach(p=>p.classList.remove('active'));
      pill.classList.add('active');
      state.catalog.category=pill.dataset.cat;
      state.catalog.page=1;
      renderCatalog();
    });
  });
  // Price range
  qs('#price-range')?.addEventListener('input',e=>{
    state.catalog.maxPrice=parseInt(e.target.value);
    qs('#price-label')&&(qs('#price-label').textContent=`Up to ${fmt(state.catalog.maxPrice)}`);
    state.catalog.page=1;
    renderCatalog();
  });
  // Rating filter checkboxes
  qsa('[data-rating]').forEach(cb=>{
    cb.addEventListener('change',()=>{
      const checked=qsa('[data-rating]:checked');
      state.catalog.minRating=checked.length?Math.min(...checked.map(c=>parseFloat(c.dataset.rating))):0;
      state.catalog.page=1;
      renderCatalog();
    });
  });
}

/* ══ PRODUCT MODAL ═════════════════════════════════ */
function openProductModal(productId){
  const p=PRODUCTS.find(x=>x.id===productId);if(!p)return;
  const modal=qs('#product-modal');if(!modal)return;
  const inWish=state.wishlist.includes(p.id);
  const disc=pct(p.price,p.original);
  qs('#modal-category').textContent=p.category.charAt(0).toUpperCase()+p.category.slice(1);
  qs('#modal-name').textContent=p.name;
  qs('#modal-stars').textContent='★'.repeat(Math.floor(p.rating))+'☆'.repeat(5-Math.floor(p.rating));
  qs('#modal-rating-text').textContent=`${p.rating} (${p.reviews} reviews)`;
  qs('#modal-price-current').textContent=fmt(p.price);
  qs('#modal-price-original').textContent=p.original?fmt(p.original):'';
  qs('#modal-price-save').textContent=disc?`${disc}% off`:'';
  qs('#modal-main-img').textContent=p.emoji;
  qs('#modal-specs').innerHTML=Object.entries(p.specs).map(([k,v])=>`<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`).join('');
  qs('#modal-qty').textContent='1';
  qs('#modal-atc').dataset.id=p.id;
  qs('#modal-wish').dataset.id=p.id;
  qs('#modal-wish').innerHTML=`${inWish?'❤️':'🤍'} ${inWish?'Saved':'Wishlist'}`;
  modal.classList.add('open');
  document.body.style.overflow='hidden';
}
function closeProductModal(){
  qs('#product-modal')?.classList.remove('open');
  document.body.style.overflow='';
}

function initModalListeners(){
  qs('#modal-close')?.addEventListener('click',closeProductModal);
  qs('#product-modal')?.addEventListener('click',e=>{if(e.target===qs('#product-modal'))closeProductModal()});
  qs('#modal-qty-down')?.addEventListener('click',()=>{
    const el=qs('#modal-qty');el.textContent=Math.max(1,parseInt(el.textContent)-1);
  });
  qs('#modal-qty-up')?.addEventListener('click',()=>{
    const el=qs('#modal-qty');el.textContent=Math.min(10,parseInt(el.textContent)+1);
  });
  qs('#modal-atc')?.addEventListener('click',function(){
    const qty=parseInt(qs('#modal-qty')?.textContent||1);
    addToCart(parseInt(this.dataset.id),qty);
    closeProductModal();
    openCart();
  });
  qs('#modal-wish')?.addEventListener('click',function(){
    toggleWishlist(parseInt(this.dataset.id));
    const inWish=state.wishlist.includes(parseInt(this.dataset.id));
    this.innerHTML=`${inWish?'❤️':'🤍'} ${inWish?'Saved':'Wishlist'}`;
  });
}

/* ══ CHECKOUT MODAL ════════════════════════════════ */
function openCheckout(productId){
  // Quick buy: add to cart first if not present
  if(productId){
    const existing=state.cart.find(i=>i.id===productId);
    if(!existing){state.cart.push({id:productId,qty:1});save();updateCartBadge();}
  }
  const modal=qs('#checkout-modal');if(!modal)return;
  renderCheckoutItems();
  modal.classList.add('open');
  document.body.style.overflow='hidden';
}
function renderCheckoutItems(){
  const container=qs('#checkout-order-items');
  if(!container)return;
  container.innerHTML=state.cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return'';
    return`<div class="order-item">
      <div class="order-item-img">${p.emoji}</div>
      <span class="order-item-name">${p.name} <small style="color:var(--muted)">×${item.qty}</small></span>
      <span class="order-item-price">${fmt(p.price*item.qty)}</span>
    </div>`;
  }).join('');
  const sub=state.cart.reduce((s,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0)},0);
  const ship=sub>2000?0:99;const disc=sub>5000?Math.round(sub*.05):0;const total=sub+ship-disc;
  qs('#checkout-total')&&(qs('#checkout-total').textContent=fmt(total));
}
function initCheckoutListeners(){
  qs('#checkout-close')?.addEventListener('click',()=>{qs('#checkout-modal')?.classList.remove('open');document.body.style.overflow=''});
  qs('#checkout-modal')?.addEventListener('click',e=>{if(e.target===qs('#checkout-modal')){qs('#checkout-modal')?.classList.remove('open');document.body.style.overflow=''}});
  qsa('.pay-option').forEach(opt=>{
    opt.addEventListener('click',()=>{
      qsa('.pay-option').forEach(o=>o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input')&&(opt.querySelector('input').checked=true);
    });
  });
  qs('#btn-place-order')?.addEventListener('click',()=>{
    const name=qs('#ch-name')?.value.trim();
    const email=qs('#ch-email')?.value.trim();
    const addr=qs('#ch-addr')?.value.trim();
    if(!name||!email||!addr){toast('Please fill in all required fields','error');return;}
    qs('#checkout-modal')?.classList.remove('open');
    document.body.style.overflow='';
    state.cart=[];save();updateCartBadge();renderCart();
    toast('🎉 Order placed successfully! Check your email for confirmation.','success',5000);
  });
}

/* ══ WISHLIST MODAL ════════════════════════════════ */
function initWishlistModal(){
  qs('#wishlist-close')?.addEventListener('click',()=>{qs('#wishlist-modal')?.classList.remove('open');document.body.style.overflow=''});
  qs('#wishlist-modal')?.addEventListener('click',e=>{if(e.target===qs('#wishlist-modal')){qs('#wishlist-modal')?.classList.remove('open');document.body.style.overflow=''}});
}

/* ══ CATEGORIES SECTION ════════════════════════════ */
function initCategoryCards(){
  qsa('.cat-card[data-cat]').forEach(card=>{
    card.addEventListener('click',()=>{
      qsa('.cat-card').forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      state.catalog.category=card.dataset.cat;
      state.catalog.page=1;
      scrollToCatalog();
      renderCatalog();
    });
  });
}

/* ══ HERO CARDS ════════════════════════════════════ */
function initHeroCards(){
  qsa('.hero-prod-card').forEach(card=>{
    card.addEventListener('click',()=>{
      const id=parseInt(card.dataset.id);
      if(id)openProductModal(id);
    });
  });
}

/* ══ REVIEWS ═══════════════════════════════════════ */
function renderReviews(){
  const container=qs('#reviews-grid');if(!container)return;
  container.innerHTML=REVIEWS.map(r=>`
    <div class="review-card reveal">
      <div class="review-top">
        <div class="reviewer">
          <div class="reviewer-avatar">${r.avatar}</div>
          <div>
            <div class="reviewer-name">${r.name}</div>
            ${r.verified?'<div class="reviewer-verified"><i class="bi bi-patch-check-fill"></i> Verified Purchase</div>':''}
          </div>
        </div>
        <div class="review-stars">${'★'.repeat(r.stars)}</div>
      </div>
      <p class="review-text">"${r.text}"</p>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
        <span class="review-product"><i class="bi bi-bag-check"></i> ${r.product}</span>
        <span class="review-date">${r.date}</span>
      </div>
    </div>
  `).join('');
  initReveal();
}

/* ══ DEALS / COUNTDOWN ═════════════════════════════ */
function renderDeals(){
  const container=qs('#deals-grid');if(!container)return;
  const deals=PRODUCTS.filter(p=>p.original).sort((a,b)=>pct(b.price,b.original)-pct(a.price,a.original)).slice(0,3);
  container.innerHTML=deals.map(p=>`
    <div class="deal-prod-card" onclick="openProductModal(${p.id})">
      <div class="deal-prod-img">${p.emoji}</div>
      <div class="deal-prod-body">
        <div class="deal-prod-name">${p.name}</div>
        <div class="deal-prod-prices">
          <span class="deal-price-new">${fmt(p.price)}</span>
          <span class="deal-price-old">${fmt(p.original)}</span>
          <span class="deal-save">−${pct(p.price,p.original)}%</span>
        </div>
      </div>
    </div>
  `).join('');
}
function startCountdown(){
  const end=new Date();end.setHours(end.getHours()+23,end.getMinutes()+59,end.getSeconds()+59);
  function update(){
    const diff=end-Date.now();if(diff<=0)return;
    const h=Math.floor(diff/36e5),m=Math.floor(diff%36e5/6e4),s=Math.floor(diff%6e4/1e3);
    qs('#cd-h')&&(qs('#cd-h').textContent=String(h).padStart(2,'0'));
    qs('#cd-m')&&(qs('#cd-m').textContent=String(m).padStart(2,'0'));
    qs('#cd-s')&&(qs('#cd-s').textContent=String(s).padStart(2,'0'));
  }
  update();setInterval(update,1000);
}

/* ══ ANALYTICS BARS ════════════════════════════════ */
function renderAnalyticsBars(){
  const container=qs('#bar-chart');if(!container)return;
  const data=[
    {label:'Jan',val:60},{label:'Feb',val:75},{label:'Mar',val:55},
    {label:'Apr',val:88},{label:'May',val:72},{label:'Jun',val:95},
    {label:'Jul',val:80},{label:'Aug',val:91},{label:'Sep',val:68},
    {label:'Oct',val:84},{label:'Nov',val:97},{label:'Dec',val:100},
  ];
  container.innerHTML=data.map(d=>`
    <div class="bar-group">
      <div class="bar" style="height:0" data-h="${d.val}%"></div>
      <span class="bar-label">${d.label}</span>
    </div>
  `).join('');
  const chartObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        qsa('.bar',container).forEach((b,i)=>{
          setTimeout(()=>b.style.height=b.dataset.h,i*40);
        });
        chartObs.disconnect();
      }
    });
  },{threshold:.3});
  chartObs.observe(container);

  qs('#chart-tab-wrap')?.addEventListener('click',e=>{
    const tab=e.target.closest('.chart-tab');if(!tab)return;
    qsa('.chart-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
  });
}

/* ══ SELLER FORM ═══════════════════════════════════ */
function initSellerForm(){
  qs('#seller-form')?.addEventListener('submit',e=>{
    e.preventDefault();
    toast('Application received! We\'ll contact you within 48 hours.','success',4000);
    e.target.reset();
  });
}

/* ══ NEWSLETTER ════════════════════════════════════ */
function initNewsletter(){
  qs('#newsletter-form')?.addEventListener('submit',e=>{
    e.preventDefault();
    const input=qs('#newsletter-email');
    if(!input?.value.includes('@')){toast('Please enter a valid email','error');return;}
    toast('🎉 Subscribed! Get 10% off your first order.','success',4000);
    input.value='';
  });
}

/* ══ CONTACT FORM ══════════════════════════════════ */
function initContactForm(){
  qs('#contact-form')?.addEventListener('submit',e=>{
    e.preventDefault();
    toast('Message sent! We\'ll reply within 24 hours.','success',4000);
    e.target.reset();
  });
}

/* ══ CART OVERLAY / SIDEBAR ════════════════════════ */
function initCartSidebar(){
  qs('#cart-overlay')?.addEventListener('click',closeCart);
  qs('#cart-close')?.addEventListener('click',closeCart);
  qs('#btn-checkout')?.addEventListener('click',()=>{
    if(state.cart.length===0){toast('Cart is empty','warning');return;}
    closeCart();openCheckout();
  });
  qs('#btn-continue-shopping')?.addEventListener('click',closeCart);
}

/* ══ PAGINATION ════════════════════════════════════ */
function initPagStyles(){
  const style=document.createElement('style');
  style.textContent=`.pag-btn{padding:.4rem .85rem;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);color:var(--ink2);font-size:.875rem;font-weight:500;cursor:pointer;transition:all var(--dur) var(--ease)}.pag-btn:hover{border-color:var(--blue);color:var(--blue)}.pag-btn.active{background:var(--blue);color:#fff;border-color:var(--blue)}`;
  document.head.appendChild(style);
}

/* ══ INIT NUMS ═════════════════════════════════════ */
function initCounters(){
  qsa('[data-target]').forEach(el=>numObs.observe(el));
}

/* ══ SCROLL TOP ════════════════════════════════════ */
function initScrollTop(){
  const btn=document.createElement('button');
  btn.className='scroll-top-btn';
  btn.innerHTML='<i class="bi bi-arrow-up"></i>';
  btn.title='Back to top';
  Object.assign(btn.style,{
    position:'fixed',bottom:'5rem',right:'1.5rem',
    width:'42px',height:'42px',borderRadius:'50%',
    background:'var(--blue)',color:'#fff',border:'none',
    fontSize:'1rem',cursor:'pointer',zIndex:'500',
    display:'none',alignItems:'center',justifyContent:'center',
    boxShadow:'var(--sh-blue)',transition:'all .2s'
  });
  btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  window.addEventListener('scroll',()=>{
    btn.style.display=scrollY>600?'flex':'none';
  },{passive:true});
  document.body.appendChild(btn);
}

/* ══ MAIN INIT ═════════════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{
  initNavbar();
  initCartSidebar();
  initModalListeners();
  initCheckoutListeners();
  initWishlistModal();
  initCategoryCards();
  initHeroCards();
  initCatalogControls();
  initSellerForm();
  initNewsletter();
  initContactForm();
  initPagStyles();
  initScrollTop();

  renderFeatured();
  renderTrending();
  renderCatalog();
  renderReviews();
  renderDeals();
  renderAnalyticsBars();
  startCountdown();
  initReveal();
  initCounters();

  updateCartBadge();
  updateWishBadge();

  // Init wishlist heart states
  state.wishlist.forEach(id=>{
    qsa(`[data-wish="${id}"]`).forEach(b=>{b.classList.add('active');b.innerHTML='❤️'});
  });
});
