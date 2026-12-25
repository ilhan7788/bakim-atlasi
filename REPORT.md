# Web Programming Project Report: Bakım Atlası

Student: Ilhan Mohamed Ibrahim | Student number: 200101132  
Department: Computer Engineering | Course: Web Programming  
Reference: Watsons Türkiye

## Objective and architecture

Bakım Atlası is an educational beauty and personal-care e-commerce project. Watsons Türkiye was chosen as a functional reference for product browsing, search, cart and account workflows. The project uses an original brand identity and simulated catalog rather than copying its proprietary assets or interface.

The frontend uses Nuxt 3, Vue 3 Composition API, strict TypeScript, Pinia and Atomic Design. The local Express REST API serves JSON catalog data; Firebase Authentication and Cloud Firestore handle accounts and user-specific data. SSR serves public catalog pages, SSG generates static information pages, and CSR handles private and transactional flows.

The implementation includes 26 route files, four layouts, 15 atoms, 13 molecules, 12 organisms, five stores, eight composables, three middleware files, 15 API endpoints, 100 products, 10 categories and eight brands.

## Challenges and solutions

Development encountered TypeScript and hydration issues, reliable API access during static generation, and local Firebase configuration problems. Assistant-led fixes separated browser-only Firebase initialization from SSR and limited prerendering to intended routes. The student corrected local Firebase configuration, enabled authentication, configured Firestore rules and verified a simulated shopping workflow. A generic profile name was manually updated during testing. Git authentication and the working directory were corrected before publishing the repository.

## AI assistance and its limitations

ChatGPT assisted with architecture, code implementation, demo data, debugging, tests and documentation. The student installed and ran the project, configured Firebase, verified registration, sign-in, favorites, cart, delivery address, checkout and order storage, and published the GitHub repository. AI outputs required verification: initial build and hydration issues needed adjustment; generated demo data and assets cannot prove full parity with Watsons, and AI could not independently validate the student's live Firebase account. The AI usage log records these contributions transparently.

## Verification and remaining limitations

Development checks passed for TypeScript, four API test groups, production build, static generation and browser/responsive scenarios at 390, 820 and 1440 px. The student's screenshots and confirmation show five live Firestore collections: users, carts, favorites, addresses and orders.

Payments, shipping and stock are simulated. Visual fidelity and complete page-by-page parity with the reference site have not been verified. Live password reset, review submission and isolation between two user accounts still require testing. A fresh installation, the 3–5 minute demo video and preparation for oral defense are final submission checks.

Repository: https://github.com/ilhan7788/bakim-atlasi
