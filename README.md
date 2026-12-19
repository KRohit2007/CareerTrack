# CareerTrack — Job & Internship Application Manager

CareerTrack is a MERN application for organizing job and internship applications. Users can record opportunities, update their status, and review their search progress from a dashboard.

## Problem Statement

Job seekers often track applications across notes, spreadsheets, and email. This makes it difficult to keep application details current and follow opportunities through the hiring process.

CareerTrack provides a single authenticated workspace to organize, search, and manage job and internship applications.

## Objectives

- Provide account registration and sign-in.
- Allow users to manage their own application records.
- Make applications searchable and filterable by status.
- Summarize application progress on a dashboard.
- Validate application data in both the frontend and backend.

## Implemented Features

- Account registration and sign-in using email and password.
- JWT authentication and protected application routes.
- Create, view, edit, and delete application records.
- Track company, role, location, status, applied date, job-posting URL, and notes.
- Search by company or role and filter by application status.
- Dashboard counts for total applications, interviews, selected applications, and rejected applications.
- Loading, empty, and error states.
- Responsive layout with mobile navigation and horizontally scrollable tables.

Supported application statuses are `Applied`, `Shortlisted`, `Interview`, `Selected`, and `Rejected`.

## Technology Stack

- **Frontend:** React, Vite, React Router, Lucide React
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens and bcryptjs
- **Validation:** express-validator and Mongoose schema validation

## MERN Architecture

The React application sends JSON requests to the Express API. Protected API routes verify the bearer token, then use Mongoose to read or update MongoDB documents associated with the authenticated user.

## Project Structure

The repository root contains the application in the `CareerTrack` folder:

```text
repository-root/
├── README.md
└── CareerTrack/
    ├── client/
    │   ├── .env.example
    │   └── src/
    │       ├── components/         # Forms, layout, protected route, status badge
    │       ├── context/            # Authentication state
    │       ├── pages/              # Auth, dashboard, applications, editor
    │       ├── services/           # API request helper
    │       ├── styles/             # Global responsive styles
    │       ├── App.jsx
    │       └── main.jsx
    └── server/
        ├── .env.example
        ├── config/                 # MongoDB connection
        ├── controllers/            # Authentication and application handlers
        ├── middleware/             # Authentication and error handling
        ├── models/                 # User and application schemas
        ├── routes/                 # Authentication and application endpoints
        └── server.js
```

## Requirements

- Node.js compatible with Vite 6: `^18`, `^20`, or `>=22`
- npm
- MongoDB Atlas account or a local MongoDB instance

A currently maintained Node.js release matching Vite's supported ranges is recommended. Node 20 is not a strict requirement.

## Windows Setup with PowerShell

The commands below assume you run `git clone` from a normal parent directory. Cloning creates a repository folder named `CareerTrack`; that repository root contains the application folder, also named `CareerTrack`.

**1. Clone the repository and enter its root**

```powershell
git clone https://github.com/KRohit2007/CareerTrack.git
Set-Location .\CareerTrack
```

**2. Configure and start the backend**

Run these commands from the repository root:

```powershell
Set-Location .\CareerTrack\server
Copy-Item .env.example .env
notepad .env
```

Use these values in `CareerTrack\server\.env`:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<database-user>:<database-password>@<cluster-host>/careertrack?retryWrites=true&w=majority
JWT_SECRET=<replace-with-a-long-random-secret>
```

For MongoDB Atlas, create a database user and configure network access for your development machine. Replace the URI placeholders with your own values; URL-encode special characters in the database password when necessary.

The server reads `MONGO_URI`, matching the checked-in `server/.env.example`. Never commit or share `.env` values.

Install dependencies and start the API:

```powershell
npm install
npm run dev
```

The API runs at `http://localhost:5000`. The health endpoint is `http://localhost:5000/api/health`.

**3. Configure and start the frontend**

Open a second PowerShell terminal in the same parent directory where you cloned the repository:

```powershell
Set-Location .\CareerTrack
Set-Location .\CareerTrack\client
Copy-Item .env.example .env
npm install
npm run dev
```

The frontend `.env.example` uses the variable read by the application:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`. The server currently allows frontend origins on ports `5173` and `5174`; it does not read `CLIENT_URL` from the backend environment file.

## API Endpoints

Application endpoints require this header:

```text
Authorization: Bearer <JWT>
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| `GET` | `/api/health` | API health check | No |
| `POST` | `/api/auth/register` | Register an account | No |
| `POST` | `/api/auth/login` | Sign in | No |
| `GET` | `/api/auth/me` | Get the authenticated user | Yes |
| `GET` | `/api/applications` | List applications; accepts `search` and `status` query parameters | Yes |
| `POST` | `/api/applications` | Create an application | Yes |
| `GET` | `/api/applications/:id` | Get one application | Yes |
| `PUT` | `/api/applications/:id` | Update an application | Yes |
| `DELETE` | `/api/applications/:id` | Delete an application | Yes |

## Validation and Error Handling

- Registration requires a non-empty name of up to 60 characters, a valid email address, and a password of at least 8 characters.
- Applications require a company and role, each limited to 100 characters.
- `appliedDate` is required on create and update. It must be a valid `YYYY-MM-DD` calendar date and cannot be in the future.
- Status must be one of the supported application statuses.
- Location is limited to 100 characters, notes to 1,000 characters, and a supplied job URL must be a valid URL.
- Protected API requests require a valid JWT. The backend returns JSON errors for validation failures and unknown routes.

## Screenshots

![Screenshot 2026-12-19 154616](CareerTrack/screenshots/Screenshot%202026-12-19%20154616.png)
![Screenshot 2026-12-19 154914](CareerTrack/screenshots/Screenshot%202026-12-19%20154914.png)
![Screenshot 2026-12-19 155114](CareerTrack/screenshots/Screenshot%202026-12-19%20155114.png)
![Screenshot 2026-12-19 155131](CareerTrack/screenshots/Screenshot%202026-12-19%20155131.png)
![Screenshot 2026-12-19 155203](CareerTrack/screenshots/Screenshot%202026-12-19%20155203.png)
![Screenshot 2026-12-19 155226](CareerTrack/screenshots/Screenshot%202026-12-19%20155226.png)

## Testing and Verification

There is no automated test script or application test suite in the current package configuration.

Checks that have been performed:

- Frontend production build with `npm run build` — passed.
- Backend syntax checks for the application routes and model — passed.
- Local API date-validation checks:
  - **Create:**
    - Without `appliedDate` — HTTP 400.
    - With `2026-02-30` — HTTP 400.
    - With a future date — HTTP 400.
    - With today’s date — HTTP 201.
  - **Update:**
    - With a future date — HTTP 400.
- The valid application created for API verification was deleted afterward.

## CodeZero Development Activities

| Activity | Work completed |
|---|---|
| Initial codebase review | Reviewed the frontend, backend, MongoDB integration, authentication, and application-management flow. |
| Application-date validation | Implemented frontend and backend validation for required, valid, non-future applied dates. Verification included the API checks listed above. |

## Future Enhancements

These features are not currently implemented:

- Follow-up reminders and deadlines.
- Pagination for application lists.
- CSV export and additional job-search analytics.
- Password reset and email verification.
- Automated frontend and backend tests.

## Author

**K Rohit**

GitHub repository: [KRohit2007/CareerTrack](https://github.com/KRohit2007/CareerTrack)
