import db from '../db/client.js';

export const getStats = async () => {
  const [products, categories, enquiries, serviceRequests, newEnquiries, pendingRequests] = await Promise.all([
    db.execute('SELECT COUNT(*) as count FROM products WHERE is_active = 1'),
    db.execute('SELECT COUNT(*) as count FROM categories WHERE is_active = 1'),
    db.execute('SELECT COUNT(*) as count FROM enquiries'),
    db.execute('SELECT COUNT(*) as count FROM service_requests'),
    db.execute("SELECT COUNT(*) as count FROM enquiries WHERE status = 'new'"),
    db.execute("SELECT COUNT(*) as count FROM service_requests WHERE status = 'pending'"),
  ]);
  return {
    products: products.rows[0].count,
    categories: categories.rows[0].count,
    enquiries: enquiries.rows[0].count,
    serviceRequests: serviceRequests.rows[0].count,
    newEnquiries: newEnquiries.rows[0].count,
    pendingRequests: pendingRequests.rows[0].count,
  };
};
