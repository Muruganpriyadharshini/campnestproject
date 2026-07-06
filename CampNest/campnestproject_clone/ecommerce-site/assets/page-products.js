function applyProductFilter(){
  const cat = document.querySelector('input[name="catf"]:checked').value;
  const max = document.getElementById('priceSlider').value;
  let url = 'products.html?max='+max;
  if(cat) url += '&cat='+cat;
  location.href = url;
}

document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('products.html');

  const catFilter = qparam('cat') || '';
  const maxPrice = parseInt(qparam('max') || '30000');

  document.getElementById('priceSlider').value = maxPrice;
  document.getElementById('priceLabel').textContent = fmt(maxPrice);

  document.getElementById('catFilterList').innerHTML = `
    <label class="filter-opt"><input type="radio" name="catf" value="" ${!catFilter?'checked':''} onchange="applyProductFilter()"> All Categories</label>
    ${CATEGORIES.map(c=>`
      <label class="filter-opt">
        <input type="radio" name="catf" value="${c.id}" ${catFilter===c.id?'checked':''} onchange="applyProductFilter()"> ${c.name}
      </label>`).join('')}
  `;

  let list = PRODUCTS.filter(p=>p.price<=maxPrice);
  if(catFilter) list = list.filter(p=>p.cat===catFilter);

  document.getElementById('resultCount').textContent = `${list.length} product${list.length!==1?'s':''} found`;
  document.getElementById('productListArea').innerHTML = list.length
    ? `<div class="prod-grid">${list.map(productCard).join('')}</div>`
    : emptyState('No products match those filters', 'Try widening your price range or choosing a different category.');
});
