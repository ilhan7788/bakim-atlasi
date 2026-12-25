# Project Test Results

## Project: Bakım Atlası

## 1. Development Environment

- Node.js
- Nuxt 3
- Vue 3
- TypeScript
- Express.js
- Firebase Authentication
- Cloud Firestore
- Chromium and Google Chrome

## 2. Automated Test Results

The following tests were completed during
AI-assisted development.

| Test | Result |
|---|---|
| npm run typecheck | Passed |
| npm test | Passed - 4 API test groups |
| npm run build | Passed |
| npm run generate | Passed - 14 prerender outputs |
| Product catalog | Passed |
| Search, filtering and sorting | Passed |
| Pagination | Passed |
| Server-side rendering | Passed |
| Form validation | Passed |
| Route protection | Passed |
| Responsive design | Passed |
| Browser hydration | Passed in final test |

Responsive testing covered mobile (390px),
tablet (820px), and desktop (1440px) layouts.

## 2a. Final recheck (December 25, 2026)

The original source revision was rechecked in the development workspace. TypeScript checking and all four API test groups passed again, and the production build succeeded. The repository was confirmed public with 92 commits at the time of inspection.

A fresh offline dependency installation could not complete because a required npm package was not cached. This is an environment limitation, not proof of a project installation failure. A fresh online installation from the public repository on the student's Windows computer remains necessary. The repeat browser test was blocked because Chromium's executable was missing in the current environment. Earlier browser results remain recorded above; the mobile filter interaction still requires a direct check.

## 3. Student Manual Testing

The following tests were performed by the
student on a Windows computer.

| Feature | Result |
|---|---|
| Local frontend server | Passed |
| Backend API | Passed |
| Firebase configuration | Passed |
| User registration | Passed |
| User login and logout | Passed |
| User profile | Passed |
| Shopping cart | Passed |
| Product quantity update | Passed |
| Favorites | Passed |
| Delivery address | Passed |
| Shipping method selection | Passed |
| Demo payment | Passed |
| Order confirmation | Passed |
| Order history | Passed |
| Firestore data storage | Passed |
| GitHub upload | Passed |

## 4. Database Verification

The following collections were observed in
the live Firestore project:

- users
- carts
- favorites
- addresses
- orders

User registration and order storage were
verified through the Firebase Console.

## 5. Issues and Solutions

- An invalid Firebase API key prevented
  registration. The configuration was
  corrected and registration succeeded.

- Initial hydration issues were addressed
  during development.

- Static generation was limited to designated
  SSG pages to improve build reliability.

- A generic profile name appeared after
  login. The student updated the profile
  and confirmed the updated information.

## 6. Limitations

- Password reset, review submission, and
  cross-user data isolation have not yet
  been verified in the live Firebase project.

- Payment processing is simulated.

- No real banking information or financial
  transactions are required.

## 7. Screenshots

- screenshots/desktop.png
- screenshots/tablet.png
- screenshots/mobile.png

## Conclusion

The core shopping workflow was successfully
tested, from product selection and account
registration to checkout, order confirmation,
and Firestore data storage.
