# Bakım Atlası | Web Programming Project

## Student Information

- Name: Ilhan Mohamed Ibrahim
- Student Number: 200101132
- Department: Computer Engineering
- Course: Web Programming
- Reference Website: Watsons Türkiye

## Project Overview

Bakım Atlası is an educational e-commerce
application focused on beauty and personal care
products.

The project uses shopping functionalities inspired
by Watsons Türkiye while maintaining an original
brand identity and visual design.

All products, prices, and payments are simulated
for educational purposes.

## Technologies Used

### Frontend
- Nuxt 3
- Vue 3
- Composition API
- TypeScript
- Pinia
- CSS
- Atomic Design

### Backend
- Node.js
- Express.js
- REST API
- JSON product database

### Database and Authentication
- Firebase Authentication
- Cloud Firestore
- Firestore Security Rules

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Google Chrome

## Main Features

- Responsive homepage
- Product catalog with 100 products
- 10 product categories
- 8 demonstration brands
- Product search
- Category and brand filtering
- Price sorting and pagination
- Product details
- Quick product preview
- Shopping cart
- Favorites
- User registration and login
- User profile management
- Delivery address management
- Shipping method selection
- Simulated checkout
- Order confirmation
- Order history
- Product reviews
- Error handling

## Project Structure

| Directory | Purpose |
|---|---|
| assets | Styles and visual resources |
| components/atoms | Basic reusable components |
| components/molecules | Combined UI components |
| components/organisms | Larger interface sections |
| pages | Application routes |
| layouts | Page layouts |
| stores | Pinia state management |
| composables | Reusable application logic |
| middleware | Route access control |
| plugins | Firebase and application integration |
| server-api | Express backend and catalog data |
| types | TypeScript interfaces |
| utils | Utility functions |
| tests | Automated tests |
| screenshots | Responsive interface screenshots |

## Installation

Install Node.js 22 or 24 and Git.

Clone the repository:

```bash
git clone https://github.com/ilhan7788/bakim-atlasi.git
cd bakim-atlasi
npm install
```

Alternatively, use `npm ci` for installation
based on the package lock file.

## Environment Configuration

Copy `.env.example` to a new file named `.env`.

Add the Firebase web configuration values:

```dotenv
NUXT_PUBLIC_API_BASE=http://127.0.0.1:3001/api
NUXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
NUXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NUXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
```

Keep the local `.env` file outside Git version
control. Do not include Firebase administrator
credentials or service account keys.

## Running the Application

Open two separate terminals.

Terminal 1 - Backend:

```bash
npm run api
```

API address:

http://127.0.0.1:3001/api

Terminal 2 - Frontend:

```bash
npm run dev
```

Application address:

http://localhost:3000

Keep both terminals running.

On Windows, if PowerShell blocks npm commands,
use `npm.cmd` instead of `npm`.

## Firebase Setup

1. Create or select a Firebase project.
2. Register a web application.
3. Enable Email/Password authentication.
4. Create a Cloud Firestore database.
5. Configure localhost as an authorized domain
   if needed.
6. Copy the rules from `firestore.rules` into
   Firebase Console and publish them.
7. Add the Firebase web configuration to `.env`.

The application supports six user-specific
Firestore collections:

- users
- carts
- favorites
- addresses
- orders
- reviews

The security rules restrict document access
according to the authenticated user's UID.

Without Firebase configuration, catalog browsing
and guest shopping features remain available.
Authentication and cloud data storage require
Firebase configuration.

## REST API

The Express backend provides 15 GET endpoints.

| Endpoint | Description |
|---|---|
| /health | API status |
| /products | Product listing |
| /products/:id | Product details |
| /categories | Category listing |
| /categories/:id | Category details |
| /categories/:id/products | Category products |
| /brands | Brand listing |
| /brands/:id | Brand details |
| /brands/:id/products | Brand products |
| /campaigns | Campaign listing |
| /banners | Homepage banners |
| /search | Product search |
| /suggestions | Search suggestions |
| /recommendations/:id | Product recommendations |
| /featured | Featured products |

List endpoints support search, filtering,
sorting and pagination.

## Rendering Strategies

### Server-Side Rendering (SSR)

Used for the homepage, product catalog,
categories, product details, search, brands,
and campaigns.

### Static Site Generation (SSG)

Used for informational pages:

- About
- Help
- Contact
- Privacy
- Returns
- Terms

### Client-Side Rendering (CSR)

Used for personal and interactive pages,
including account management, shopping cart,
favorites, authentication and checkout.

## Testing

```bash
npm run typecheck
npm test
npm run build
npm run generate
```

Production server:

```bash
node .output/server/index.mjs
```

Keep the API server running during development,
generation, and production testing.

Browser testing requires Chromium and the
appropriate CHROMIUM_PATH and TEST_BASE
environment variables.

Detailed results are available in
`TEST-RESULTS.md`.

## Development and AI Assistance

The project was developed with AI assistance.
ChatGPT supported implementation, architecture,
debugging, testing, and documentation.

The student completed local environment setup,
Firebase configuration, manual application
testing, database verification, troubleshooting,
and GitHub repository delivery.

Further details are available in `AI-LOG.md`.

## Verification Status

- Frontend and backend startup: Passed
- Firebase Authentication: Passed
- Firestore data storage: Passed
- Shopping cart and favorites: Passed
- Demo checkout and order history: Passed
- GitHub upload: Completed

Live password reset, review submission, and
cross-user data isolation require further testing.

## Documentation

- REPORT.md
- REPORT.pdf
- REQUIREMENTS-CHECKLIST.md
- TEST-RESULTS.md
- AI-LOG.md
- AGENTS.md

## GitHub Repository

https://github.com/ilhan7788/bakim-atlasi

## Project Limitations

This project is intended for educational use.

It does not process real payments, use the
official Watsons API, or provide commercial
shopping services.

The application is configured for local
development. Remote deployment requires an
accessible backend API and appropriate
runtime configuration.
