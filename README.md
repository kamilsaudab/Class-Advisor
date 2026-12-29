# StudentHub

## Run locally
1. Install Node.js LTS if needed.
2. Run `npm install`, then `npm start`.

## Connect Firebase
1. Replace `REPLACE_WITH_YOUR_FIREBASE_PROJECT_ID` in `.firebaserc` with your Firebase project ID.
2. In `src/environments/environment.ts`, paste the Web app configuration from Firebase Console → Project settings → Your apps.
3. Run `npx firebase login` once, then `npm run deploy`.

The app currently uses local starter data. The `StudentService` is deliberately isolated so Firestore can be connected without changing the views.

## StudentHub Architecture
Version 1.0.1 — Student Master module introduced as an isolated Angular feature module. The Student Master record contains only the defined permanent student fields; Batch/Cohort and Current Semester are intentionally excluded.
