const output = document.getElementById('output');
document.getElementById('btn-full').addEventListener('click', () => fetchAndRender('/menu', renderMenu));
document.getElementById('btn-veg').addEventListener('click', () => fetchAndRender('/menu/vegetarian', renderMenu));
document.getElementById('btn-cats').addEventListener('click', () => fetchAndRender('/menu/categories', renderCategories));

async function fetchAndRender(url, renderer) {
  output.innerHTML = 'Loading...';
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderer(data);
  } catch (err) {
    output.innerHTML = `<div class="error">Error fetching data: ${err.message}</div>`;
  }
}

function renderMenu(items) {
  if (!Array.isArray(items) || items.length === 0) {
    output.innerHTML = '<p>No menu items found.</p>';
    return;
  }
  const html = items.map(item => `
    <div class="menu-item">
      <div class="menu-left">
        <div class="item-name">${escapeHtml(item.name)} 
          <span class="category">(${escapeHtml(item.category)})</span>
        </div>
        <div class="item-desc">${escapeHtml(item.description)}</div>
      </div>
      <div style="text-align:right">
        <div class="price">₹${item.price}</div>
        ${item.isVegetarian ? '<div class="badge veg">Vegetarian</div>' : '<div class="badge">Non-Veg</div>'}
      </div>
    </div>
  `).join('');
  output.innerHTML = html;
}

function renderCategories(obj) {
  const cats = obj && obj.categories;
  if (!Array.isArray(cats) || cats.length === 0) {
    output.innerHTML = '<p>No categories found.</p>';
    return;
  }
  const html = cats.map(c => `
    <div class="category-card">
      <strong>${escapeHtml(c.name)}</strong> — ${c.itemCount} item(s)
    </div>
  `).join('');
  output.innerHTML = `<div class="category-list">${html}</div>`;
}

// simple helper to avoid injection when doing innerHTML with data
function escapeHtml(text) {
  if (typeof text !== 'string') return text;
  return text.replace(/[&<>"']/g, function(m) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
  });
}
