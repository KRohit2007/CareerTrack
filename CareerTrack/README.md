# CareerTrack – Job & Internship Application Manager

A MERN-stack application for tracking job and internship applications in one place.

## Features
- Register and log in using JWT authentication.
- Create, view, edit and delete applications.
- Track company, role, location, application date, job link, notes and status.
- Filter by status and search by company or role.
- Dashboard with total, interview, selected and rejected counts.
- Responsive interface.
- Server-side validation and centralized error handling.

## Technology
React + Vite, Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs.

## Project structure
```text
CareerTrack/
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles/
├── server/                 # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── .gitignore
└── README.md
```

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- MongoDB Atlas account or local MongoDB
- Git and a GitHub account

## Setup

### 1. Clone or extract the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerTrack
```

### 2. Configure the backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env`, then fill in:
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/careertrack?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Do not commit `.env`.

### 3. Start the backend
From `server/`:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 4. Configure and start the frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Then:
```bash
npm run dev
```
Open `http://localhost:5173`.

## Main API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications` | List current user's applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/:id` | Get one application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

All application routes require `Authorization: Bearer <token>`.

## Testing checklist
- [ ] Register with a valid name, email and password.
- [ ] Try registering with the same email again.
- [ ] Log in with correct and incorrect credentials.
- [ ] Create an application with required fields.
- [ ] Try submitting without a company or role.
- [ ] Edit an application and refresh the page.
- [ ] Filter by status and search by company/role.
- [ ] Delete an application.
- [ ] Log out and confirm protected data is not accessible.

## Code0 AI development record
Complete this section only after using the Code0 VS Code extension. Keep real prompts and outcomes; do not claim an activity you did not perform.

| Activity | Prompt/task given to Code0 | What I changed or checked independently | Outcome |
|---|---|---|---|
| Architecture review | [Add your actual prompt] | Checked client/server separation and route flow | [Record actual result] |
| API development review | [Add your actual prompt] | Tested endpoints and validation | [Record actual result] |
| MongoDB integration review | [Add your actual prompt] | Checked schema, connection and saved documents | [Record actual result] |
| React component review | [Add your actual prompt] | Tested form states, loading and error messages | [Record actual result] |
| Debugging/refactoring | [Add your actual prompt] | Reproduced the bug and verified the fix | [Record actual result] |

## Known limitations
- This is a starter application intended for a practical assessment, not a production deployment.
- Password reset, email verification, OAuth, pagination and automated test suites are not included.
- For production, use HTTPS, a managed secrets store, rate limiting, stricter security headers, automated tests and deployment monitoring.

## Screenshots
Add genuine screenshots from your running application to `screenshots/` and embed them here, for example:
```md
![Dashboard](screenshots/dashboard.png)
```

## Author
K Rohit
