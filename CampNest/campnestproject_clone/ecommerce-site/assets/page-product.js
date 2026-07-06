function stepQty(delta){
  const el = document.getElementById('pvQty');
  let v = Math.max(1, parseInt(el.value)+delta);
  el.value = v;
}

document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('products.html');

  const id = parseInt(qparam('id'));
  const p = PRODUCTS.find(pr=>pr.id===id);
  const main = document.getElementById('mainContent');

  if(!p){
    main.innerHTML = `<section class="section wrap">${emptyState('Product not found', 'It may have been removed from the catalog.')}</section>`;
    return;
  }

  const cat = CATEGORIES.find(c=>c.id===p.cat);
  const related = PRODUCTS.filter(pr=>pr.cat===p.cat && pr.id!==p.id).slice(0,4);

  main.innerHTML = `
    <div class="page-head wrap">
      <div class="breadcrumb"><a href="home.html">Home</a> / <a href="products.html">Products</a> / ${p.title}</div>
    </div>
    <section class="section wrap">
      <div class="pv-grid">
        <div class="pv-thumb-main" style="background:${cat.color}14; color:${cat.color};">${ICONS[p.icon]}</div>
        <div class="pv-info">
          <div class="prod-cat">${cat.name}</div>
          <h1>${p.title}</h1>
          <div class="pv-rating"><span class="stars">${stars(p.rating)}</span><span style="font-size:0.85rem; color:#777;">${p.rating} · ${p.reviews} reviews</span></div>
          <div class="pv-price">${fmt(p.price)}</div>
          <p class="pv-desc">${p.desc}</p>
          <div class="qty-row">
            <div class="qty-box">
              <button onclick="stepQty(-1)">−</button>
              <input id="pvQty" type="text" value="1" readonly>
              <button onclick="stepQty(1)">+</button>
            </div>
            <button class="btn btn-primary" onclick="addToCart(${p.id}, parseInt(document.getElementById('pvQty').value));">Add to Cart</button>
          </div>
          <a href="cart.html" class="btn btn-outline btn-block">Go to Cart</a>
        </div>
      </div>

      <div class="contour-divider" style="margin:56px 0 40px;"></div>
      <div class="section-head"><h2>Related Products</h2></div>
      <div class="prod-grid">${related.map(productCard).join('')}</div>
    </section>
  `;
});
