/* Demo API for the Cloudflare Pages deployment (no database).
   Serves the catalogue from server/seed-products.js, accepts orders without
   storing them (no customer data is kept), and answers the chatbot with a
   fixed reply. The full Express + MongoDB backend lives in server/. */

const sizes = (s, m, l) => [{ size: 'S', stock: s }, { size: 'M', stock: m }, { size: 'L', stock: l }];

const PRODUCTS = [
  {
    _id: '000000000000000000000001',
    name: 'Quarter Zipper',
    description: 'Premium quarter zipper jacket with modern design and comfortable fit. Perfect for casual and semi-formal occasions.',
    price: 850,
    features: ['High-quality zipper material', 'Comfortable fit', 'Modern design', 'Durable construction', 'Easy to maintain'],
    sizes: sizes(15, 20, 15),
  },
  {
    _id: '000000000000000000000002',
    name: 'Pants',
    description: 'Stylish and comfortable pants designed for everyday wear. Made with premium fabric for maximum comfort and durability.',
    price: 650,
    features: ['Premium fabric material', 'Comfortable waistband', 'Perfect fit design', 'Easy care fabric', 'Versatile styling'],
    sizes: sizes(25, 30, 20),
  },
  {
    _id: '000000000000000000000003',
    name: 'Shirt',
    description: 'Classic shirt with contemporary styling. Perfect for both casual and formal occasions with superior comfort.',
    price: 450,
    features: ['Breathable cotton material', 'Classic collar design', 'Comfortable fit', 'Easy iron fabric', 'Versatile styling'],
    sizes: sizes(30, 40, 30),
  },
];

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequest({ request, params }) {
  const [resource, id] = params.path || [];
  const method = request.method;

  if (resource === 'products' && method === 'GET') {
    if (!id) return json({ products: PRODUCTS });
    const p = PRODUCTS.find((x) => x._id === id);
    return p ? json(p) : json({ message: 'Product not found' }, 404);
  }

  if (resource === 'orders') {
    if (method === 'GET') return json({ orders: [] });
    if (method === 'POST' && !id) {
      const orderNumber = 'DEMO-' + Date.now().toString(36).toUpperCase();
      return json({ orderNumber, demo: true, message: 'Demo order: nothing was charged or stored.' }, 201);
    }
    return json({ message: 'Read-only demo' }, 403);
  }

  if (resource === 'chat' && method === 'POST') {
    return json({
      reply: 'This is a demo of Beyound Store. We sell a Quarter Zipper (850 EGP), Pants (650 EGP) and a Shirt (450 EGP), each in S, M and L.',
    });
  }

  if (method !== 'GET') return json({ message: 'Read-only demo' }, 403);
  return json({ message: 'Not found' }, 404);
}
