document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('search.html');

  const q = (qparam('q')||'').trim();
  const results = q ? PRODUCTS.filter(p=>
    p.title.toLowerCase().includes(q.toLowerCase()) ||
    CATEGORIES.find(c=>c.id===p.cat).name.toLowerCase().includes(q.toLowerCase())
  ) : [];

  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="page-head wrap">
      <div class="breadcrumb"><a href="home.html">Home</a> / Search</div>
      <h1 style="font-size:2rem;">${q ? `Results for "${escapeHtml(q)}"` : 'Search Products'}</h1>
    </div>
    <section class="section wrap">
      ${!q ? emptyState('Start typing to search', 'Use the search bar above to find tents, packs, footwear, and cookware.') :
        results.length ? `<p style="font-size:0.85rem; color:#666; margin-bottom:18px;">${results.length} result${results.length!==1?'s':''} found</p><div class="prod-grid">${results.map(productCard).join('')}</div>` :
        emptyState('No products found', `We couldn't find anything matching "${escapeHtml(q)}". Try a different keyword.`)}
    </section>`;
});
