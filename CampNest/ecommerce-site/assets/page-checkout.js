function attachCheckoutValidation(){
  const form = document.getElementById('checkoutForm');
  if(!form) return;
  const rules = {
    fullName: v => v.trim().length>=2,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    phone: v => /^[0-9]{10}$/.test(v.trim()),
    pincode: v => /^[0-9]{6}$/.test(v.trim()),
    address: v => v.trim().length>=4,
    city: v => v.trim().length>=2,
    state: v => v.trim().length>=2,
  };
  form.addEventListener('submit', e=>{
    e.preventDefault();
    let valid = true;
    const data = {};
    Object.keys(rules).forEach(name=>{
      const input = form.querySelector(`[name="${name}"]`);
      const wrap = form.querySelector(`[data-field="${name}"]`);
      const ok = rules[name](input.value);
      wrap.classList.toggle('error', !ok);
      data[name] = input.value.trim();
      if(!ok) valid = false;
    });
    if(!valid){ showToast('Please fix the highlighted fields'); return; }
    const orderNo = 'BC' + Date.now().toString().slice(-8);
    localStorage.setItem('bc_last_order', JSON.stringify({orderNo, customer:data, items:cartItemsWithData(), total: cartTotal()}));
    setCart([]);
    location.href = 'confirmation.html';
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('cart.html');

  const items = cartItemsWithData();
  const main = document.getElementById('mainContent');

  if(!items.length){
    location.href = 'cart.html';
    return;
  }

  const total = cartTotal();
  const shipping = total>5000?0:299;

  main.innerHTML = `
    <div class="page-head wrap"><div class="breadcrumb"><a href="home.html">Home</a> / <a href="cart.html">Cart</a> / Checkout</div><h1 style="font-size:2rem;">Checkout</h1></div>
    <section class="section wrap">
      <div class="checkout-layout">
        <div>
          <h3 style="margin-bottom:18px;">Shipping Information</h3>
          <form id="checkoutForm" novalidate>
            <div class="form-grid">
              <div class="field" data-field="fullName"><label>Full Name</label><input name="fullName" type="text" placeholder="Jordan Rivera"><span class="err-msg">Please enter your full name.</span></div>
              <div class="field" data-field="email"><label>Email</label><input name="email" type="email" placeholder="jordan@example.com"><span class="err-msg">Enter a valid email address.</span></div>
            </div>
            <div class="form-grid">
              <div class="field" data-field="phone"><label>Phone</label><input name="phone" type="tel" placeholder="98765 43210"><span class="err-msg">Enter a valid 10-digit phone number.</span></div>
              <div class="field" data-field="pincode"><label>Pincode</label><input name="pincode" type="text" placeholder="600001"><span class="err-msg">Enter a valid 6-digit pincode.</span></div>
            </div>
            <div class="field" data-field="address"><label>Address</label><input name="address" type="text" placeholder="Street, area"><span class="err-msg">Please enter your address.</span></div>
            <div class="form-grid">
              <div class="field" data-field="city"><label>City</label><input name="city" type="text" placeholder="Chennai"><span class="err-msg">Please enter your city.</span></div>
              <div class="field" data-field="state"><label>State</label><input name="state" type="text" placeholder="Tamil Nadu"><span class="err-msg">Please enter your state.</span></div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Place Order</button>
          </form>
        </div>
        <div class="cart-summary">
          <h3 style="margin-bottom:16px;">Order Summary</h3>
          ${items.map(i=>`<div class="summary-row"><span>${i.product.title} × ${i.qty}</span><span>${fmt(i.product.price*i.qty)}</span></div>`).join('')}
          <div class="summary-row"><span>Shipping</span><span>${shipping?fmt(shipping):'Free'}</span></div>
          <div class="summary-row total"><span>Total</span><span>${fmt(total+shipping)}</span></div>
        </div>
      </div>
    </section>`;

  attachCheckoutValidation();
});
