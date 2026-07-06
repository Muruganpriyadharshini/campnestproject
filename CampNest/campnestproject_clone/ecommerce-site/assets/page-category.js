document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('products.html');

  const catId = qparam('id');
  const cat = CATEGORIES.find(c=>c.id===catId);
  const main = document.getElementById('mainContent');

  if(!cat){
    main.innerHTML = `<section class="section wrap">${emptyState('Category not found','Choose a category from the menu.')}</section>`;
    return;
  }

  const list = PRODUCTS.filter(p=>p.cat===catId);

  main.innerHTML = `
    <div class="page-head wrap">
      <div class="breadcrumb"><a href="home.html">Home</a> / ${cat.name}</div>
      <h1 style="font-size:2rem;">${cat.name}</h1>
      <p style="max-width:560px; color:#555; margin-top:10px;">${cat.desc}</p>
    </div>
    <section class="section wrap">
      <div class="prod-grid">${list.map(productCard).join('')}</div>
    </section>
  `;
});
