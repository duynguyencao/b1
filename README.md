# 123fakturera Backend API

Backend API for 123fakturera SOW project built with Express.js, Sequelize ORM, and PostgreSQL.

## Features

- **RESTful API** for Terms and Pricelist management
- **PostgreSQL Database** with Sequelize ORM
- **CORS enabled** for frontend integration
- **Health check endpoints** for monitoring
- **Seed data** for initial setup
- **Environment-based configuration**

## API Endpoints

### Health Check
- `GET /health` - Basic health check
- `GET /health/db` - Database health check

### Terms
- `GET /api/terms` - Get all terms content
- `GET /api/terms/:section` - Get terms by section
- `PUT /api/terms/:id` - Update terms content

### Pricelist
- `GET /api/pricelist` - Get all pricelist items
- `GET /api/pricelist/:id` - Get pricelist item by ID
- `POST /api/pricelist` - Create new pricelist item
- `PUT /api/pricelist/:id` - Update pricelist item
- `DELETE /api/pricelist/:id` - Delete pricelist item

## Environment Variables

```env
NODE_ENV=production
PORT=3001
DB_HOST=your_database_host
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
FRONTEND_URL=https://your-frontend-domain.com
```

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your database credentials

3. Start development server:
```bash
npm run dev
```

4. Seed database with sample data:
```bash
npm run seed
```

## Production Deployment

This project is configured for deployment on Render.com:

1. Connect your GitHub repository to Render
2. Create a PostgreSQL database on Render
3. Set environment variables
4. Deploy automatically

## Database Schema

### TermsContent
- id, section, title_en, title_sv, content_en, content_sv, order, is_active

### PricelistItem
- id, article_no, product_service, description, in_price, price, vat, unit, in_stock, category, sort_order, is_active

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for PostgreSQL
- **PostgreSQL** - Database
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
