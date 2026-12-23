const storeApi = window.RagnarStore;
let store = storeApi.getStore();
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); }
function persist(message = 'Alterações guardadas') { store = storeApi.saveStore(store); render(); toast(message); }
function money(value) { return storeApi.formatPrice(value); }
function render() {
  $('#products-count').textContent = store.products.length;
  $('#active-count').textContent = store.products.filter((product) => product.active).length;
  $('#orders-count').textContent = store.orders.length;
  $('#revenue-count').textContent = money(store.orders.reduce((sum, order) => sum + Number(order.total || 0), 0));
  renderProducts(); renderOrders(); renderReports();
}
function renderProducts() {
  const rows = store.products.map((product) => `<tr><td><div class="product-cell"><img src="${product.image || 'assets/tshirt-gta.jpg'}" alt=""><span>${product.name}<small class="muted"><br>${product.category}</small></span></div></td><td>${money(product.price)}</td><td>${product.stock}</td><td><span class="status ${product.active ? '' : 'off'}">${product.active ? 'Publicado' : 'Oculto'}</span></td><td><div class="action-row"><button class="small-button" data-action="edit-product" data-id="${product.id}">Editar</button><button class="small-button" data-action="toggle-product" data-id="${product.id}">${product.active ? 'Ocultar' : 'Publicar'}</button><button class="small-button danger" data-action="delete-product" data-id="${product.id}">Remover</button></div></td></tr>`).join('');
  $('#products-table').innerHTML = rows || '<tr><td colspan="5"><div class="empty">Ainda não existem produtos.</div></td></tr>';
}
function renderOrders() {
  const rows = store.orders.map((order) => `<tr><td><b>${order.id}</b><br><small class="muted">${new Date(order.createdAt).toLocaleString('pt-PT')}</small></td><td>${order.customer || 'Cliente'}<br><small class="muted">${order.email || ''}</small></td><td>${money(order.total)}</td><td><span class="status ${order.status === 'Concluído' ? 'done' : 'pending'}">${order.status}</span></td><td><select data-order-status="${order.id}" class="toolbar-select"><option ${order.status === 'Novo' ? 'selected' : ''}>Novo</option><option ${order.status === 'Em preparação' ? 'selected' : ''}>Em preparação</option><option ${order.status === 'Enviado' ? 'selected' : ''}>Enviado</option><option ${order.status === 'Concluído' ? 'selected' : ''}>Concluído</option><option ${order.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option></select></td></tr>`).join('');
  $('#orders-table').innerHTML = rows || '<tr><td colspan="5"><div class="empty">Os pedidos da loja aparecerão aqui.</div></td></tr>';
}
function renderReports() {
  const total = store.orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  $('#report-revenue').textContent = money(total);
  $('#report-orders').textContent = store.orders.length;
  $('#report-average').textContent = money(store.orders.length ? total / store.orders.length : 0);
  $('#report-stock').textContent = store.products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
  $('#report-products').innerHTML = store.products.map((product) => `<tr><td>${product.name}</td><td>${product.category}</td><td>${product.stock}</td><td><span class="status ${product.stock > 0 ? '' : 'off'}">${product.stock > 0 ? 'Disponível' : 'Esgotado'}</span></td></tr>`).join('');
}
function openProduct(product = null) {
  $('#product-id').value = product?.id || ''; $('#product-name').value = product?.name || ''; $('#product-category').value = product?.category || 'Vestuário'; $('#product-price').value = product?.price || ''; $('#product-stock').value = product?.stock ?? 0; $('#product-image').value = product?.image || ''; $('#product-active').checked = product ? product.active : true; $('#product-form-title').textContent = product ? 'Editar produto' : 'Novo produto'; $('#product-form').hidden = false; $('#product-name').focus();
}

$$('.side-link').forEach((button) => button.addEventListener('click', () => { $$('.side-link').forEach((item) => item.classList.remove('active')); button.classList.add('active'); $$('.view').forEach((view) => view.classList.toggle('active', view.id === `view-${button.dataset.view}`)); }));
$('#new-product').addEventListener('click', () => openProduct());
$('#cancel-product').addEventListener('click', () => { $('#product-form').hidden = true; });
$('#product-form').addEventListener('submit', (event) => { event.preventDefault(); const data = { id: $('#product-id').value || `product-${Date.now()}`, name: $('#product-name').value.trim(), category: $('#product-category').value.trim(), price: Number($('#product-price').value), stock: Number($('#product-stock').value), image: $('#product-image').value.trim() || 'assets/tshirt-gta.jpg', active: $('#product-active').checked }; const existing = store.products.findIndex((item) => item.id === data.id); if (existing >= 0) store.products[existing] = data; else store.products.unshift(data); $('#product-form').hidden = true; persist('Produto guardado'); });
document.addEventListener('click', (event) => { const button = event.target.closest('[data-action]'); if (!button) return; const product = store.products.find((item) => item.id === button.dataset.id); if (button.dataset.action === 'edit-product') openProduct(product); if (button.dataset.action === 'toggle-product') { product.active = !product.active; persist(product.active ? 'Produto publicado' : 'Produto ocultado'); } if (button.dataset.action === 'delete-product' && confirm(`Remover ${product.name}?`)) { store.products = store.products.filter((item) => item.id !== product.id); persist('Produto removido'); } });
document.addEventListener('change', (event) => { if (!event.target.matches('[data-order-status]')) return; const order = store.orders.find((item) => item.id === event.target.dataset.orderStatus); if (order) { order.status = event.target.value; persist('Estado do pedido atualizado'); } });
$('#settings-form').addEventListener('submit', (event) => { event.preventDefault(); store.settings = { ...store.settings, brand: $('#settings-brand').value, whatsapp: $('#settings-whatsapp').value, currency: 'EUR', paymentGateway: $('#settings-gateway').value }; persist('Configurações guardadas'); });
$('#print-report').addEventListener('click', () => window.print());
function fillSettings() { $('#settings-brand').value = store.settings.brand || ''; $('#settings-whatsapp').value = store.settings.whatsapp || ''; $('#settings-gateway').value = store.settings.paymentGateway || ''; }
fillSettings(); render();

