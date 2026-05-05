# Mukti Enterprises — Full-Stack Business Website

A production-ready, mobile-first business website for Mukti Enterprises, a plumbing and hardware supplier. Built with Next.js, Node.js/Express, and Turso (LibSQL/SQLite).

## 🌐 Live URLs
- **Frontend**: https://muktienterprises.live (Vercel)
- **Backend API**: https://api.muktienterprises.live (Render)

## 🏗️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | Node.js, Express, ES Modules |
| Database | Turso (LibSQL / SQLite) |
| Auth | JWT (Bearer token) |
| Hosting | Vercel (frontend), Render (backend) |
| Validation | Zod |
| File import | CSV (csv-parse) |

## 📁 Project Structure
```text
muktienterprises/
├── backend/          # Express API
│   └── src/
│       ├── config/   # App config
│       ├── controllers/
│       ├── db/       # Turso client, schema, seed, migrations
│       ├── middleware/  # auth, validate, errorHandler
│       ├── routes/   # auth, public, admin
│       ├── services/ # Business logic
│       ├── utils/    # response helpers, slug utils
│       └── validators/  # Zod schemas
├── frontend/         # Next.js app
│   ├── app/         # Pages (App Router)
│   │   ├── admin/   # Protected dashboard
│   │   └── (public pages)
│   ├── components/
│   ├── contexts/
│   ├── lib/         # API clients
│   └── types/
├── render.yaml       # Render deployment config
└── README.md
```

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- npm 9+
- Turso CLI (optional for local): `npm install -g @turso/cli`

### 1. Clone the repo
```bash
git clone https://github.com/ayush528/muktienterprises.git
cd muktienterprises
```

### 2. Backend setup
```bash
cd backend
cp .env.example .env
# Edit .env with your Turso credentials and JWT secret
npm install
npm run migrate     # Apply schema to Turso
npm run seed        # (Optional) Load sample data
npm run dev         # Start on port 5000
```

### 3. Frontend setup
```bash
cd frontend
cp .env.example .env.local
# Edit .env.local: set NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
npm install
npm run dev         # Start on port 3000
```

### 4. Access
- Public site: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin
- Default admin: username `admin`, password `Admin@123` (change after first login)
- Backend health: http://localhost:5000/health

---

## 🗄️ Database Setup (Turso)

### Create Turso database
```bash
# Install Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Login
turso auth login

# Create database
turso db create muktienterprises

# Get connection URL
turso db show muktienterprises --url
# Output: libsql://muktienterprises-yourname.turso.io

# Create auth token
turso db tokens create muktienterprises
# Output: eyJhbGci... (long token)
```

### Apply schema
```bash
cd backend
# Set .env with TURSO_DATABASE_URL and TURSO_AUTH_TOKEN, then:
npm run migrate
npm run seed   # Optional: load sample categories, products, content
```

### Verify connection
```bash
turso db shell muktienterprises
# Run: SELECT name FROM sqlite_master WHERE type='table';
```

---

## ☁️ Backend Deployment (Render)

### Render settings
| Setting | Value |
|---------|-------|
| Service type | Web Service |
| Environment | Node |
| Root directory | `backend` |
| Build command | `npm install` |
| Start command | `npm start` |
| Health check path | `/health` |
| Node version | 18 |

### Required environment variables on Render
```env
NODE_ENV=production
PORT=10000
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your-token
JWT_SECRET=your-long-random-secret
CORS_ORIGIN=https://muktienterprises.live
```

> After first deploy, SSH into Render or use the shell to run:
> `node src/db/migrate.js` and optionally `node src/db/seed.js`

### Render auto-deploy
- Connect GitHub repo
- Set root directory to `backend`
- Render detects Node.js automatically

---

## 🌍 Frontend Deployment (Vercel)

### Vercel settings
| Setting | Value |
|---------|-------|
| Framework preset | Next.js |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Output directory | `.next` |
| Node version | 18 |

### Required environment variables on Vercel
```env
NEXT_PUBLIC_API_BASE_URL=https://api.muktienterprises.live
NEXT_PUBLIC_SITE_URL=https://muktienterprises.live
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_PHONE=+91-XXXXXXXXXX
```

### Custom domain on Vercel
1. Go to Vercel project → Settings → Domains
2. Add `muktienterprises.live`
3. Add DNS records as instructed by Vercel (usually A + CNAME records)

---

## 🌐 Domain & DNS Setup

### Frontend: muktienterprises.live (Vercel)
| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 (Vercel IP) |
| CNAME | www | cname.vercel-dns.com |

### Backend: api.muktienterprises.live (Render)
| Type | Name | Value |
|------|------|-------|
| CNAME | api | your-service.onrender.com |

> Get the Render service URL from Render dashboard → your service → Settings → Custom Domain.
> After adding the CNAME in your DNS provider, add the custom domain in Render dashboard too.

### CORS configuration
The backend uses `CORS_ORIGIN=https://muktienterprises.live` in production.
During development, set `CORS_ORIGIN=http://localhost:3000`.
If you need multiple origins, update `src/index.js` to accept an array.

---

## 📋 API Reference

### Public endpoints (no auth)
| Method | Path | Description |
|--------|------|-------------|
| GET | /health | Health check |
| GET | /categories | All active categories |
| GET | /products | Products list (supports ?category=, ?search=, ?page=, ?limit=) |
| GET | /products/:slug | Single product |
| GET | /featured | Featured products |
| GET | /site-content | Homepage/site content |
| POST | /enquiries | Submit enquiry |
| POST | /service-requests | Submit service request |

### Auth endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /auth/login | Login (returns JWT) |
| POST | /auth/logout | Logout |
| GET | /auth/me | Get current admin |

### Admin endpoints (Bearer token required)
| Method | Path | Description |
|--------|------|-------------|
| GET | /admin/stats | Dashboard stats |
| GET/POST | /admin/categories | List / create |
| PUT/DELETE | /admin/categories/:id | Update / delete |
| GET/POST | /admin/products | List / create |
| PUT/DELETE | /admin/products/:id | Update / delete |
| POST | /admin/products/import | CSV bulk import |
| GET | /admin/enquiries | List enquiries |
| PATCH | /admin/enquiries/:id/status | Update status |
| GET | /admin/service-requests | List service requests |
| PATCH | /admin/service-requests/:id | Update status |
| GET/PUT | /admin/site-content | Get / update site content |
| GET/POST | /admin/featured | List / add featured |
| DELETE | /admin/featured/:id | Remove featured |

---

## 📤 CSV Import

Upload a CSV file at `/admin/import`. Download the template from the import page.

### Required columns
| Column | Required | Example |
|--------|----------|---------|
| name | ✅ | Supreme PVC Pipe 1 inch |
| price | ✅ | 125.00 |
| category | | Pipes & Fittings |
| stock | | 50 |
| description | | High quality pipe |
| brand | | Supreme |
| sku | | PVC-001 |
| image_url | | https://... |
| unit | | piece |
| is_featured | | false |
| is_active | | true |

- Duplicate SKUs are rejected with a row-level error
- Category matched by name or slug; blank = no category
- Import log saved to database

---

## 🔐 Security

- Admin JWT expires in 7 days
- Login rate-limited to 5 attempts per 15 minutes
- Public forms rate-limited to 10 per minute
- Helmet.js security headers on all responses
- Passwords hashed with bcrypt (12 rounds)
- Admin routes protected server-side via JWT middleware
- Frontend route guard redirects to `/admin/login` on 401

---

## 🧩 Features

### Public site
- Mobile-first responsive design
- Product catalog with search and category filter
- Product detail pages
- Service booking forms (plumber, electrician, callback, general)
- Contact/enquiry form
- Sticky header + mobile bottom bar (call/WhatsApp/book)
- About and FAQ pages
- SEO metadata

### Admin dashboard
- Secure login with JWT
- Dashboard stats overview
- Product CRUD (create, edit, delete, search)
- Category CRUD
- Enquiry management with status tracking
- Service request management with status tracking
- Site content editor (hero, contact info, hours)
- Featured product management
- CSV bulk import with error reporting

---

## 📝 Notes

- **Image hosting**: Store image URLs (Cloudinary, ImgBB, or any CDN). The backend stores URLs, not files.
- **Admin password**: Default seed password is `Admin@123`. Change it by updating the hash in `seed.sql` or building a change-password endpoint.
- **Electrical services**: The schema and UI already support `electrician` service type. Expand product categories when ready.
- **Local SQLite**: Set `TURSO_DATABASE_URL=file:./local.db` for local development without Turso.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Make changes
4. Run `npm run lint` and `npm run build` in frontend
5. Commit with descriptive message
6. Open a PR

---

*Built for Mukti Enterprises — Quality plumbing & hardware since day one.*
