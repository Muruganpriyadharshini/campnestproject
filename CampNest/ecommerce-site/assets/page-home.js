document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('home.html');

  document.getElementById('heroSection').insertAdjacentHTML('afterbegin', topoSvg());

  document.getElementById('catGrid').innerHTML = CATEGORIES.map(c=>`
    <a href="category.html?id=${c.id}" class="cat-card" style="background:${c.color};">
      <span>${c.name}</span>
    </a>`).join('');

  const latest = PRODUCTS.slice().reverse().slice(0,4);
  document.getElementById('latestGrid').innerHTML = latest.map(productCard).join('');
});
