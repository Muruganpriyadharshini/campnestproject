function renderCartPage(){
  const main = document.getElementById('mainContent');
  const items = cartItemsWithData();

  if(!items.length){
    main.innerHTML = `
      <div class="page-head wrap"><div class="breadcrumb"><a href="home.html">Home</a> / Cart</div></div>
      <section class="section wrap">
        ${emptyState('Your cart is empty', 'Browse the catalog and add some gear before checking out.')}
        <div style="text-align:center;"><a href="products.html" class="btn btn-primary">Shop Products</a></div>
      </section>`;
    return;
  }

  const total = cartTotal();
  const shipping = total>5000?0:299;

  main.innerHTML = `
    <div class="page-head wrap"><div class="breadcrumb"><a href="home.html">Home</a> / Cart</div><h1 style="font-size:2rem;">Your Cart</h1></div>
    <section class="section wrap">
      <div class="checkout-layout">
        <div>
          ${items.map(i=>`
            <div class="cart-row">
              <div class="cart-thumb" style="background:${CATEGORIES.find(c=>c.id===i.product.cat).color}14; color:${CATEGORIES.find(c=>c.id===i.product.cat).color};">${ICONS[i.product.icon]}</div>
              <div>
                <div class="prod-title" style="font-size:0.98rem;">${i.product.title}</div>
                <div class="prod-cat">${CATEGORIES.find(c=>c.id===i.product.cat).name}</div>
                <button class="remove-link" onclick="removeFromCart(${i.id}); renderCartPage();">Remove</button>
              </div>
              <div class="qty-box">
                <button onclick="updateQty(${i.id}, ${i.qty-1}); renderCartPage();">−</button>
                <input type="text" value="${i.qty}" readonly>
                <button onclick="updateQty(${i.id}, ${i.qty+1}); renderCartPage();">+</button>
              </div>
              <div class="mono">${fmt(i.product.price)}</div>
              <div class="mono" style="font-weight:600;">${fmt(i.product.price*i.qty)}</div>
            </div>`).join('')}
        </div>
        <div class="cart-summary">
          <h3 style="margin-bottom:16px;">Order Summary</h3>
          <div class="summary-row"><span>Subtotal</span><span>${fmt(total)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${shipping?fmt(shipping):'Free'}</span></div>
          <div class="summary-row total"><span>Total</span><span>${fmt(total+shipping)}</span></div>
          <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:18px;">Proceed to Checkout</a>
        </div>
      </div>
    </section>`;
}

document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('cart.html');
  renderCartPage();
});
