document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('cart.html');

  const main = document.getElementById('mainContent');
  let order;
  try{ order = JSON.parse(localStorage.getItem('bc_last_order')); }catch(e){}

  if(!order){
    main.innerHTML = `<section class="section wrap">${emptyState('No recent order found', 'Place an order to see your confirmation here.')}</section>`;
    return;
  }

  main.innerHTML = `
    <section class="section wrap">
      <div class="confirm-box">
        <div class="confirm-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg></div>
        <h1 style="font-size:1.8rem;">Order Confirmed</h1>
        <p style="color:#555; margin-top:10px;">Thanks, ${escapeHtml(order.customer.fullName.split(' ')[0])} — your gear is being packed for the trail.</p>
        <div class="order-no mono">Order No: ${order.orderNo}</div>
        <div style="text-align:left; border:1px solid var(--line); border-radius:var(--radius); padding:20px; margin-top:20px; background:#fff;">
          ${order.items.map(i=>`<div class="summary-row"><span>${i.product.title} × ${i.qty}</span><span>${fmt(i.product.price*i.qty)}</span></div>`).join('')}
          <div class="summary-row total"><span>Total Paid</span><span>${fmt(order.total)}</span></div>
        </div>
        <p style="margin-top:18px; font-family:'JetBrains Mono',monospace; font-size:0.82rem; color:var(--moss);">Status: Processing → Packed → Shipped → Delivered</p>
        <a href="products.html" class="btn btn-outline" style="margin-top:24px;">Continue Shopping</a>
      </div>
    </section>`;
});
