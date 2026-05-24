# TODO - Fix Seena Clinic Website using Firebase (Firestore)

## Step 1 — Confirm/create Firebase integration plan

- [ ] Add `frontend/src/firebase.js` to initialize Firebase using env vars
- [ ] Replace `frontend/src/api.js` with Firestore-based functions:
  - [ ] fetchSpecialties(): read `specialties` and group by `category`
  - [ ] fetchDoctors(): read `doctors`
  - [ ] fetchServices(): read `services`
  - [ ] bookAppointment(): write to `appointments`

## Step 2 — Ensure frontend app can run

- [ ] If `frontend/package.json` is missing, initialize React app inside `frontend/` (keeping existing `src/App.js` and wiring)
- [ ] Install dependencies: firebase + axios (optional) + react tooling

## Step 3 — Update UI for Firestore field naming

- [ ] Ensure React reads Firestore document ids (use `doc.id`) instead of `_id`
- [ ] Ensure the appointment `select` uses doctor name exactly as stored

## Step 4 — Setup runtime configuration (env)

- [ ] Add `.env` example for Firebase config (client-side)
- [ ] Document how to create Firestore collections + example documents

## Step 5 — Testing

- [ ] Start frontend
- [ ] Verify specialties/doctors/services load
- [ ] Submit appointment and confirm it writes to Firestore
