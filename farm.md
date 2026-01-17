Tradecare Africa Limited
Back-End Developer
Document No. QP10_F_S102_003
Version No. 01
Revision No. 00
Issued Date Sept 2025
Effective Date Sept 2025

React Native Developer Take‑Home Assignment (1–2 Days)
Project Theme: Farmer Certification Portal
Build a simple React Native app that allows farmers to register and check certification status, and an admin
view to review and update statuses. Use mock data locally. If you can implement a minimal backend
(Node.js/Express or Django REST) to persist in data, that is a PLUS but optional.
Core Requirements
⦁	Farmer Registration (Mobile UI): A screen where a farmer can enter Name, Farm size, and Crop
type. Save to local state or mocked storage.
⦁	Admin Review (Mobile UI): An admin list screen showing all registered farmers (from mock data).
Provide actions to set status: pending, certified, or declined.
⦁	Farmer Status Check (Mobile UI): A simple dashboard showing the farmer’s details and status.
⦁	Display a simple dashboard with their details and status.
Technical Requirements
⦁	Front‑End: React Native (Expo or bare React Native).
⦁	Data: Use mock data (JSON file or in‑memory store). You may simulate persistence with
AsyncStorage.
⦁	State Management: Your choice (Context API, Redux Toolkit, or simple component state).
⦁	Authentication (Mock): Provide two roles: farmer and admin. A simple role switcher/login screen
is sufficient. JWT is not required for the mock; if you add a real backend, you may use JWT.
Optional Backend (Plus Points)
⦁	Implement minimal APIs:
o POST /farmers → register farmers
o GET /farmers → list all farmers (admin)
o PATCH /farmers/:id/status → certify/decline farmer (admin)
o GET /farmers/:id/status → farmer checks status
⦁	Use Node.js/Express or Django REST Framework with an in‑memory store or
SQLite/PostgreSQL.

Tradecare Africa Limited
Back-End Developer
Document No. QP10_F_S102_003
Version No. 01
Revision No. 00
Issued Date Sept 2025
Effective Date Sept 2025

⦁	If implemented, wire the mobile app to the backend and replace mock data calls with real network
requests.
UI/UX Expectations
⦁	Clean, simple screens with clear labels and validation for required fields.
⦁	Status changes should be immediately reflected in the UI.
⦁	Basic navigation using React Navigation (stack or tabs).
Deliverables
⦁	GitHub repository with the mobile app source code.
⦁	README that includes setup instructions (Expo or RN CLI), how to run, any assumptions, and (if
backend added) API documentation.
⦁	Screenshots or a short Loom video (≤ 5 minutes) demonstrating the main flows.
Evaluation Criteria
⦁	Code Quality: readability, modularity, and documentation.
⦁	State & Data Handling: sensible structure for mocking data and updates.
⦁	Role Handling: ability to switch between farmer and admin flows.
⦁	UI/UX: clarity and simplicity.
⦁	Completeness: core mobile functionality working end‑to‑end with mock data. (Backend, if added,
earns extra credit.