const STORE_KEY = 'ragnar-store-v1';

const defaultStore = {
  settings: {
    brand: 'Ragnar Industries',
    whatsapp: '+351 932 937 103',
    currency: 'EUR',
    paymentGateway: 'Ainda não configurado'
  },
  products: [
    { id: 'tee-gta', name: 'T-shirt GTA VI', category: 'Vestuário', price: 24.90, stock: 12, active: true, image: 'assets/tshirt-gta.jpg' },
    { id: 'sweat-macao', name: 'Sweatshirt Mação', category: 'Vestuário', price: 39.90, stock: 8, active: true, image: 'assets/sweatshirt-macao.jpg' },
    { id: 'sweat-natal', name: 'Sweatshirt Natal', category: 'Edição especial', price: 44.90, stock: 6, active: true, image: 'assets/sweatshirt-natal.jpg' }
  ],
  orders: []
};

function getStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.products && saved.orders) return saved;
  } catch (_) {}
  return structuredClone(defaultStore);
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
  window.dispatchEvent(new CustomEvent('ragnar-store-updated', { detail: store }));
  return store;
}

function formatPrice(value) {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(Number(value) || 0);
}

window.RagnarStore = { STORE_KEY, defaultStore, getStore, saveStore, formatPrice };

