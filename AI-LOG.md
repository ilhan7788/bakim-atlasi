# AI Usage and Development Log

Project: Bakım Atlası | Web Programming

## Scope and attribution

ChatGPT assisted with project planning, substantial code implementation, test execution, debugging and documentation starting on December 22, 2026. The student configured and ran the application locally, tested the live Firebase integration, troubleshot setup issues and published the repository on December 25, 2026. The development history contains 83 assistant-generated commits before the student's subsequent GitHub updates. These are not presented as code written independently by the student.

The following entries summarize recorded requests and development tasks. Request descriptions are paraphrases, not invented verbatim quotations. Manual corrections are identified only where observed.

| No. | Tool and request/task | Output and evaluation | Review or correction |
|---|---|---|---|
| 1 | ChatGPT: interpret the course requirements and plan the project | Planned Nuxt, Vue, TypeScript, Express, Firebase and Atomic Design against the assignment checklist. | Compared minimum counts with the teacher's PDF. |
| 2 | ChatGPT: develop an educational beauty e-commerce interface | Produced the original Bakım Atlası identity and demo catalog design. | Avoided copying Watsons logos, product photos, text or proprietary interfaces; similarity is limited to supported shopping workflows. |
| 3 | ChatGPT: configure Nuxt 3 and strict TypeScript | Added route rules, runtime configuration, Pinia and layouts. | Typecheck exposed issues that were addressed in the assistant-led development process. |
| 4 | ChatGPT: prepare local demonstration catalog data | Generated 100 products, 10 categories and 8 brands in JSON. | Automated catalog minimums test verified the counts. |
| 5 | ChatGPT: implement the Express API | Added 15 GET endpoints, list filters, sorting, pagination, search and JSON error responses. | API tests verified catalog routes and invalid-record handling. |
| 6 | ChatGPT: separate UI into Atomic Design components | Implemented atoms, molecules, organisms, layouts and pages. | Reviewed component responsibilities and counted the files against the requirements. |
| 7 | ChatGPT: implement shopping, account and informational routes | Added catalog, product, cart, checkout, profile, orders and error pages. | Browser tests verified core guest navigation, cart persistence and route protection. |
| 8 | ChatGPT: implement Firebase integration and access rules | Created email/password authentication, Firestore data synchronization and UID-based rules. | The student configured the live project, enabled authentication and published rules. Five collections were observed in Firestore. |
| 9 | ChatGPT: implement Vue state and interactions | Used ref, reactive state, computed properties, watchers, props, emits, slots and lifecycle hooks. | Form validation and guest interaction tests verified selected workflows. |
| 10 | ChatGPT and image generation: prepare original demonstration visuals | Created an original hero illustration and CSS-based product artwork. | Reviewed the responsive interface; the product gallery remains a simplified educational representation. |
| 11 | ChatGPT: troubleshoot build and hydration issues | Adjusted client initialization and restricted prerendering to intended routes. | Re-ran typecheck, production build, generation and browser checks. |
| 12 | ChatGPT: verify and document the implementation | Ran four API test groups and browser checks at 390, 820 and 1440 px. | Recorded verified results and screenshots; did not claim unperformed live Firebase tests. |
| 13 | ChatGPT: guide local Firebase configuration | Explained environment settings, authentication and Firestore setup. | The student corrected the failed Firebase configuration and successfully registered and logged in. |
| 14 | ChatGPT: assist manual shopping-flow verification | Provided guidance for testing favorites, cart, checkout and the order history. | The student completed the workflow and verified stored order data in Firebase Console. A generic profile name was manually updated. |
| 15 | ChatGPT: guide public GitHub delivery | Explained Git working directory, ignored environment files, remote setup and authentication. | The student corrected the working directory, authenticated Git, pushed the repository and confirmed public visibility. |
| 16 | ChatGPT: translate and audit submission documentation | Translated documentation into English and compared the project with the teacher's seven-page requirements. | Kept the Turkish PDF report as requested, added explicit route inventory and documented remaining tests instead of claiming completion. |

## Student verification

The student personally installed dependencies and ran the local frontend and API, configured Firebase, tested registration and sign-in, updated the profile, tested favorites and cart, completed a simulated order, inspected Firestore documents and published the source repository.

Live password reset, review submission and two-account isolation still require direct verification. The student is responsible for reviewing the architecture and demonstrating understanding during the oral defense.

No service-account credentials or private keys belong in the repository. Keep local environment values out of Git.
