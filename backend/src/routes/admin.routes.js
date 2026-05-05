import { Router } from 'express';
import multer from 'multer';
import db from '../db/client.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { categorySchema, categoryUpdateSchema } from '../validators/category.validator.js';
import { productSchema, productUpdateSchema } from '../validators/product.validator.js';
import * as categoryService from '../services/category.service.js';
import * as productService from '../services/product.service.js';
import * as enquiryService from '../services/enquiry.service.js';
import * as serviceRequestService from '../services/serviceRequest.service.js';
import * as siteContentService from '../services/siteContent.service.js';
import * as statsService from '../services/stats.service.js';
import * as importService from '../services/import.service.js';
import { success, error, paginated } from '../utils/response.js';

const router = Router();
router.use(authenticate);

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const toPositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) || parsed < 1 ? fallback : parsed;
};

router.get('/stats', async (req, res, next) => {
  try { success(res, await statsService.getStats()); } catch (err) { next(err); }
});

router.get('/categories', async (req, res, next) => {
  try { success(res, await categoryService.getAllCategories(true)); } catch (err) { next(err); }
});
router.post('/categories', validate(categorySchema), async (req, res, next) => {
  try { success(res, await categoryService.createCategory(req.validated), 201); } catch (err) { next(err); }
});
router.put('/categories/:id', validate(categoryUpdateSchema), async (req, res, next) => {
  try {
    const cat = await categoryService.updateCategory(parseInt(req.params.id), req.validated);
    if (!cat) return error(res, 'Category not found', 404);
    success(res, cat);
  } catch (err) { next(err); }
});
router.delete('/categories/:id', async (req, res, next) => {
  try {
    const cat = await categoryService.deleteCategory(parseInt(req.params.id));
    if (!cat) return error(res, 'Category not found', 404);
    success(res, { message: 'Deleted' });
  } catch (err) { next(err); }
});

router.get('/products', async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const result = await productService.getProducts({
      category,
      search,
      active: false,
      page: toPositiveInt(page, 1),
      limit: Math.min(toPositiveInt(limit, 20), 100),
    });
    paginated(res, result.products, result.total, result.page, result.limit);
  } catch (err) { next(err); }
});
router.post('/products', validate(productSchema), async (req, res, next) => {
  try { success(res, await productService.createProduct(req.validated), 201); } catch (err) { next(err); }
});
router.put('/products/:id', validate(productUpdateSchema), async (req, res, next) => {
  try {
    const p = await productService.updateProduct(parseInt(req.params.id), req.validated);
    if (!p) return error(res, 'Product not found', 404);
    success(res, p);
  } catch (err) { next(err); }
});
router.delete('/products/:id', async (req, res, next) => {
  try {
    const p = await productService.deleteProduct(parseInt(req.params.id));
    if (!p) return error(res, 'Product not found', 404);
    success(res, { message: 'Deleted' });
  } catch (err) { next(err); }
});

router.post('/products/import', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return error(res, 'No file uploaded', 400);
    const results = await importService.importProducts(req.file.buffer, req.admin.id);
    success(res, results, 201);
  } catch (err) { next(err); }
});

router.get('/enquiries', async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const result = await enquiryService.getEnquiries({
      status,
      page: toPositiveInt(page, 1),
      limit: Math.min(toPositiveInt(limit, 20), 100),
    });
    paginated(res, result.enquiries, result.total, result.page, result.limit);
  } catch (err) { next(err); }
});
router.patch('/enquiries/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['new', 'read', 'replied', 'closed'].includes(status)) return error(res, 'Invalid status', 400);
    const e = await enquiryService.updateEnquiryStatus(parseInt(req.params.id), status);
    if (!e) return error(res, 'Not found', 404);
    success(res, e);
  } catch (err) { next(err); }
});

router.get('/service-requests', async (req, res, next) => {
  try {
    const { status, service_type, page = 1, limit = 20 } = req.query;
    const result = await serviceRequestService.getServiceRequests({
      status,
      service_type,
      page: toPositiveInt(page, 1),
      limit: Math.min(toPositiveInt(limit, 20), 100),
    });
    paginated(res, result.requests, result.total, result.page, result.limit);
  } catch (err) { next(err); }
});
router.patch('/service-requests/:id', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'].includes(status)) return error(res, 'Invalid status', 400);
    const r = await serviceRequestService.updateServiceRequestStatus(parseInt(req.params.id), status);
    if (!r) return error(res, 'Not found', 404);
    success(res, r);
  } catch (err) { next(err); }
});

router.get('/site-content', async (req, res, next) => {
  try { success(res, await siteContentService.getAllContent()); } catch (err) { next(err); }
});
router.put('/site-content', async (req, res, next) => {
  try { success(res, await siteContentService.bulkUpsertContent(req.body)); } catch (err) { next(err); }
});

router.get('/featured', async (req, res, next) => {
  try {
    const result = await db.execute('SELECT fp.*, p.name, p.slug, p.price, p.image_url FROM featured_products fp JOIN products p ON fp.product_id = p.id ORDER BY fp.sort_order');
    success(res, result.rows);
  } catch (err) { next(err); }
});
router.post('/featured', async (req, res, next) => {
  try {
    const { product_id, sort_order = 0 } = req.body;
    if (!product_id) return error(res, 'product_id required', 400);
    const result = await db.execute({
      sql: 'INSERT INTO featured_products (product_id, sort_order) VALUES (?, ?) RETURNING *',
      args: [product_id, sort_order],
    });
    success(res, result.rows[0], 201);
  } catch (err) { next(err); }
});
router.delete('/featured/:id', async (req, res, next) => {
  try {
    const result = await db.execute({ sql: 'DELETE FROM featured_products WHERE id = ? RETURNING *', args: [parseInt(req.params.id)] });
    if (!result.rows[0]) return error(res, 'Not found', 404);
    success(res, { message: 'Deleted' });
  } catch (err) { next(err); }
});

export default router;
