/* =========================================================
   CART STATE (persisted in localStorage, shared by every page)
========================================================= */
function getCart(){ try{ return JSON.parse(localStorage.getItem('bc_cart')||'[]'); }catch(e){ return []; } }
function setCart(c){ localStorage.setItem('bc_cart', JSON.stringify(c)); renderCartCount(); }
function addToCart(id, qty=1){
  const cart = getCart();
  const existing = cart.find(i=>i.id===id);
  if(existing){ existing.qty += qty; } else { cart.push({id, qty}); }
  setCart(cart);
  showToast('Added to cart');
}
function updateQty(id, qty){
  let cart = getCart();
  if(qty<=0){ cart = cart.filter(i=>i.id!==id); } else {
    const it = cart.find(i=>i.id===id); if(it) it.qty = qty;
  }
  setCart(cart);
}
function removeFromCart(id){ setCart(getCart().filter(i=>i.id!==id)); }
function cartItemsWithData(){
  return getCart().map(ci=>({...ci, product: PRODUCTS.find(p=>p.id===ci.id)})).filter(i=>i.product);
}
function cartTotal(){ return cartItemsWithData().reduce((s,i)=>s+i.product.price*i.qty,0); }
function cartCount(){ return getCart().reduce((s,i)=>s+i.qty,0); }
function renderCartCount(){
  const el = document.getElementById('cartCountBadge');
  if(el) el.textContent = cartCount();
}

/* =========================================================
   FORMAT / MISC HELPERS
========================================================= */
function fmt(n){ return '₹' + n.toLocaleString('en-IN'); }
function stars(rating){
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5-full);
}
function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function qparam(name){ return new URLSearchParams(location.search).get(name); }
function showToast(msg){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>t.classList.remove('show'), 1800);
}

/* =========================================================
   PRODUCT CARD (used on home, products, category, product, search)
========================================================= */
function productCard(p){
  const cat = CATEGORIES.find(c=>c.id===p.cat);
  return `
  <div class="prod-card">
    <a href="product.html?id=${p.id}" class="prod-thumb" style="background:${cat.color}14; color:${cat.color};">
      ${ICONS[p.icon]}
    </a>
    <div class="prod-body">
      <div class="prod-cat">${cat.name}</div>
      <a href="product.html?id=${p.id}" class="prod-title">${p.title}</a>
      <div class="stars">${stars(p.rating)} <span style="color:#999; font-size:0.75rem;">(${p.reviews})</span></div>
      <div class="prod-price">
        <span class="price">${fmt(p.price)}</span>
        <button class="add-btn" onclick="addToCart(${p.id},1)">Add to Cart</button>
      </div>
    </div>
  </div>`;
}

function emptyState(title, sub){
  return `<div class="empty-state"><h3>${title}</h3><p>${sub}</p></div>`;
}

function topoSvg(){
  return `<div class="topo-bg"><svg viewBox="0 0 800 400" preserveAspectRatio="none">
    <path d="M-20,340 C120,300 180,380 320,330 C460,280 520,360 660,300 C740,270 800,300 820,290" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
    <path d="M-20,300 C120,260 180,340 320,290 C460,240 520,320 660,260 C740,230 800,260 820,250" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
    <path d="M-20,260 C120,220 180,300 320,250 C460,200 520,280 660,220 C740,190 800,220 820,210" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
    <path d="M-20,220 C120,180 180,260 320,210 C460,160 520,240 660,180 C740,150 800,180 820,170" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
    <path d="M-20,60 C160,20 260,110 380,60 C500,10 600,90 820,50" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
    <path d="M-20,100 C160,60 260,150 380,100 C500,50 600,130 820,90" stroke="#E8DCC8" stroke-width="1.5" fill="none"/>
  </svg></div>`;
}

/* =========================================================
   SHARED CHROME: navbar + footer, injected into every page
========================================================= */
function navHtml(activePage, query){
  const links = [
    ['home.html','Home'], ['products.html','Products'], ['about.html','About'], ['contact.html','Contact']
  ];
  return `
  <header class="nav">
    <div class="nav-inner">
      <a href="home.html" class="logo">
        <svg class="mark" viewBox="0 0 40 40"><path d="M20 6 L34 32 H6 Z" fill="#1B3A2F"/><path d="M20 6 L27 20 L13 20 Z" fill="#C1622D"/></svg>
        CampNest
      </a>
      <nav class="nav-links">
        ${links.map(([p,l])=>`<a href="${p}" class="${activePage===p?'active':''}">${l}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <form class="nav-search" onsubmit="event.preventDefault(); const q=this.q.value.trim(); if(q) location.href='search.html?q='+encodeURIComponent(q);">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input name="q" type="text" placeholder="Search gear..." value="${query?escapeHtml(query):''}">
        </form>
        <a href="cart.html" class="cart-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="cart-count" id="cartCountBadge">${cartCount()}</span>
        </a>
      </div>
    </div>
  </header>`;
}

function footerHtml(){
  return `
  <footer>
    <div class="footer-inner">
      <div>
        <div class="logo" style="color:#fff; margin-bottom:12px;">
          <svg class="mark" viewBox="0 0 40 40"><path d="M20 6 L34 32 H6 Z" fill="#E8DCC8"/><path d="M20 6 L27 20 L13 20 Z" fill="#C1622D"/></svg>
          CampNest
        </div>
        <p style="font-size:0.85rem; opacity:0.75; line-height:1.6; max-width:260px;">Field-tested gear for people who measure trips in elevation gain, not miles.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="category.html?id=tents">Tents & Shelter</a>
        <a href="category.html?id=packs">Backpacks</a>
        <a href="category.html?id=footwear">Footwear</a>
        <a href="category.html?id=cookware">Cookware</a>
      </div>
      <div>
        <h4>Company</h4>
        <a href="about.html">About Us</a>
        <a href="contact.html">Contact</a>
        <a href="products.html">All Products</a>
      </div>
      <div>
        <h4>Account</h4>
        <a href="cart.html">Cart</a>
        <a href="search.html">Search</a>
      </div>
    </div>
    <div class="footer-bottom">© 2026 CampNest Outdoor Gear Co. — Built as an Internship Studio project.</div>
  </footer>`;
}

/* =========================================================
   PAGE INIT — every page calls this once on load
========================================================= */
function initChrome(activePage){
  document.getElementById('navPlaceholder').innerHTML = navHtml(activePage, qparam('q'));
  document.getElementById('footerPlaceholder').innerHTML = footerHtml();

  const toTopBtn = document.getElementById('toTop');
  if(toTopBtn){
    window.addEventListener('scroll', ()=>{
      toTopBtn.classList.toggle('show', window.scrollY > 500);
    });
    toTopBtn.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));
  }
  renderCartCount();
}
