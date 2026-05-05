import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { validate } from '../middleware/validate.js';
import { enquirySchema } from '../validators/enquiry.validator.js';
import { serviceRequestSchema } from '../validators/serviceRequest.validator.js';
import * as categoryService from '../services/category.service.js';
import * as productService from '../services/product.service.js';
import * as enquiryService from '../services/enquiry.service.js';
import * as serviceRequestService from '../services/serviceRequest.service.js';
import * as siteContentService from '../services/siteContent.service.js';
import { success, error, paginated } from '../utils/response.js';
import { config } from '../config/index.js';

const router = Router();
const formLimiter = rateLimit(config.rateLimit.publicForms);
const toPositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) || parsed < 1 ? fallback : parsed;
};

router.get('/categories', async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories(false);
    success(res, categories);
  } catch (err) { next(err); }
});

router.get('/products', async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const result = await productService.getProducts({
      category,
      search,
      active: true,
      page: toPositiveInt(page, 1),
      limit: Math.min(toPositiveInt(limit, 20), 100),
    });
    paginated(res, result.products, result.total, result.page, result.limit);
  } catch (err) { next(err); }
});

router.get('/products/:slug', async (req, res, next) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    if (!product) return error(res, 'Product not found', 404);
    success(res, product);
  } catch (err) { next(err); }
});

router.get('/featured', async (req, res, next) => {
  try {
    const result = await productService.getProducts({ featured: true, active: true, limit: 12 });
    success(res, result.products);
  } catch (err) { next(err); }
});

router.get('/site-content', async (req, res, next) => {
  try {
    const content = await siteContentService.getAllContent();
    success(res, content);
  } catch (err) { next(err); }
});

router.post('/enquiries', formLimiter, validate(enquirySchema), async (req, res, next) => {
  try {
    const enquiry = await enquiryService.createEnquiry(req.validated);
    success(res, enquiry, 201);
  } catch (err) { next(err); }
});

router.post('/service-requests', formLimiter, validate(serviceRequestSchema), async (req, res, next) => {
  try {
    const request = await serviceRequestService.createServiceRequest(req.validated);
    success(res, request, 201);
  } catch (err) { next(err); }
});

export default router;
