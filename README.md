# Employee Management System (MERN Stack)

A lightweight employee management web application built with the **MERN** stack (MongoDB, Express, React, Node.js) for creating, viewing, updating, and deleting employee records.

## Project Overview

The Employee Management System provides a CRUD interface for employee data stored in a local MongoDB database. It exposes four RESTful endpoints under `/api/employees`:

- **POST** `/api/employees` — Add a new employee
- **GET** `/api/employees` — List all employees
- **PUT** `/api/employees/:id` — Update an employee
- **DELETE** `/api/employees/:id` — Remove an employee

The system includes a React 19 frontend (Vite) with form-based UI, tables, inline editing, and delete actions.

## Technologies Used

| Layer | Technology |
|-------|------------|
| Frontend | React 19 + Vite |
| Backend | Express 5 |
| Database | MongoDB (local, 127.0.0.1:27017) |
| ORM | Mongoose 9.x |
| Styling | Plain CSS (in `App.css`) |
| Build Tool | Vite |
| Dev Server | `vite` |
| Environment Handling | `dotenv` (wired in `backend/server.js`) |

## Features

- **Add employee** via form submission (POST)
- **List employees** via API call (GET)
- **Edit employee** via PUT (partial updates)
- **Delete employee** via DELETE (with confirmation prompt)
- Form fields: Name, Email, Department, Designation, Salary, Phone
- Client-side HTML5 validation hints (required, min length, format patterns) — bypassable, backend validates too
- CORS restricted to the frontend dev origin (`http://localhost:5173`) and `FRONTEND_ORIGIN`
- Local MongoDB connection on `mongodb://127.0.0.1:27017/employee_management` (overridable via `MONGO_URI`)
- Responsive HTML/CSS grid layout for the form and employee list

## Project Structure

```
.
├── backend/
│   ├── models/
│   │   └── Employee.js          # Mongoose schema/model with validation
│   ├── routes/
│   │   └── employeeRoutes.js    # Express router with 4 CRUD routes
│   ├── server.js                # Express app, MongoDB connect, route mount
│   ├── .env.example             # Environment variable template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main React component (forms, fetch, table)
│   │   ├── main.jsx             # React 19 + Vite bootstrap
│   │   ├── App.css              # Styles
│   │   └── index.html           # HTML template
│   ├── public/
│   ├── assets/
│   ├── vite.config.js
│   ├── .env.example             # Environment variable template
│   └── package.json
└── .gitignore                   # Ignores node_modules, .env, dist, .env.*
```

## Installation Steps

1. **Clone / prepare the folder structure** (see above).
2. Navigate into the project root.
3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
5. Start MongoDB locally (or via Docker):
   ```bash
   mongod --dbpath /path/to/mongodata.db
   # Example Docker:
   docker run -d -p 27017:27017 mongo:latest
   ```
6. Run the backend server:
   ```bash
   cd backend
   node server.js
   ```
   - Expected output: `MongoDB connected successfully` and `Server running on port 5000`.
7. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
   - Frontend loads at `http://localhost:5173` (Vite default port).
8. Test the API:
   - Visit `http://localhost:5000/api/employees` in browser or use `curl`.

### Environment variables

Copy `backend/.env.example` → `backend/.env` and `frontend/.env.example` → `frontend/.env`, then adjust values as needed.

| Variable | Default | Used by | Purpose |
|----------|---------|---------|---------|
| `MONGO_URI` | `mongodb://127.0.0.1:27017/employee_management` | Backend | MongoDB connection URI |
| `PORT` | `5000` | Backend | Server port |
| `FRONTEND_ORIGIN` | `http://localhost:5173` (plus `127.0.0.1`) | Backend | CORS-allowed frontend origin |
| `VITE_API_URL` | `http://localhost:5000` | Frontend | API base URL for fetch calls |

## API Endpoints

All URLs are relative to the base server address `http://localhost:5000`.

### Create an employee

- **Method:** `POST`
- **Path:** `/api/employees`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "designation": "Junior",
    "salary": 55000,
    "phone": "+15551234567"
  }
  ```
- **Success Response:** `201 Created` → `{ "_id": "...", "name": "...", "email": "...", ... }`
- **Validation:** all fields required; `email` unique + lowercase + format check; `department`/`designation` enum values; `salary` 1–1000000; `phone` E.164 `^\+?[1-9]\d{1,14}$`

### View all employees

- **Method:** `GET`
- **Path:** `/api/employees`
- **Response:** `200 OK` → Array of employee documents.

### Update an employee

- **Method:** `PUT`
- **Path:** `/api/employees/:id`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):** Partial field updates, e.g. `{ "salary": 60000 }`
- **Success Response:** `200 OK` → Updated employee document.
- **Note:** Only the six employee fields are accepted; MongoDB operators (`$set`, `$inc`, ...) are stripped before the update runs.

### Delete an employee

- **Method:** `DELETE`
- **Path:** `/api/employees/:id`
- **Success Response:** `200 OK` → `{ "message": "Employee deleted successfully" }`

### Error responses

| Status | When |
|--------|------|
| `400 Bad Request` | Validation errors (missing/invalid fields), invalid employee ID, invalid JSON |
| `404 Not Found` | Employee ID does not exist |
| `409 Conflict` | Duplicate email value |
| `500 Internal Server Error` | Unexpected server failure (should be rare) |

Validation errors return `400` with `{ "message": "Validation failed", "errors": ["field message", ...] }`.

## Running the Application

### Prerequisites
- Node.js (≥14.18.0)
- MongoDB instance (local or remote) running on port 27017
- npm or yarn installed

### Step-by-step

1. Open the project root directory in your terminal.
2. Install backend packages:
   ```bash
   cd backend && npm install
   ```
3. Install frontend packages:
   ```bash
   cd ../frontend && npm install
   ```
4. Start MongoDB (local example):
   ```bash
   mongod --dbpath /path/to/mongodata.db
   ```
   *(Or use Docker: `docker run -d -p 27017:27017 mongo:latest`)*.
5. Launch the backend server:
   ```bash
   cd backend && node server.js
   ```
   - You should see: `MongoDB connected successfully` and `Server running on port 5000`.
6. Launch the frontend dev server:
   ```bash
   cd frontend && npm run dev
   ```
   - Frontend renders at `http://localhost:5173`.
7. Open the browser and navigate to `http://localhost:5173` to view the employee list and interact with forms.

### Quick test with curl

```bash
# Create an employee
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","department":"HR","designation":"Intern","salary":45000,"phone":"+14155550199"}'

# Get all employees
curl http://localhost:5000/api/employees

# Update salary
curl -X PUT http://localhost:5000/api/employees/<ID> \
  -H "Content-Type: application/json" \
  -d '{"salary":52000}'
```

## Security Notes

Several security concerns remain in this starter version and should be addressed before going live:

- **No authentication** on any endpoint — anyone who reaches the server can read/write/delete employees. Deliberately not added yet.
- **Error messages** are still minimal; consider logging more server-side.
- **Rate limiting** and security headers are not configured.

Fixed in this version:
- Operator injection in `PUT /api/employees/:id` — request body is allowlisted to the six employee fields and wrapped in `$set` before `findByIdAndUpdate`.
- Mass assignment on POST — only allowed fields are copied into the new employee.
- Open CORS — restricted to `http://localhost:5173`, `http://127.0.0.1:5173`, and `FRONTEND_ORIGIN`.
- Missing schema constraints — required, unique email, enums, bounds, format patterns added.
- Hardcoded MongoDB URI/port — now environment variables with defaults.
- Invalid ObjectId (`CastError`) — returns `400 Invalid employee ID` instead of leaking a `500` stack trace.

## Known Issues / Pre-submission Checklist

- **Existing data migration**: Documents created before validation may fail validation on update because fields were empty or out of bounds. Read operations still work.
- **`GET /api/employees/:id`** single-record endpoint is not implemented (out of scope).
- **Pagination** on `GET /api/employees` is not implemented (out of scope).
- **`alert()`/`confirm()`** are used for messages; accessible alternatives (toasts/inline errors) are future work.
- **No automated tests** yet; verify manually with the curl examples above.

---

*Generated by CodeZero agent on 2027-01-01.*

## Code0 Development Activities

1. **Input Validation**
   - Code0 helped improve employee field validation.
   - I manually tested employee form inputs.
   - Outcome: Improved input validation.

2. **API Review**
   - Code0 suggested safer employee update handling.
   - I tested CRUD APIs using Postman.
   - Outcome: CRUD operations worked successfully.

3. **CORS Configuration**
   - Code0 suggested restricting allowed frontend origins.
   - I tested communication between React and Express.
   - Outcome: Frontend and backend communicated successfully.

4. **Frontend Error Handling**
   - Code0 suggested improvements to response handling.
   - I manually tested adding, editing and deleting employees.
   - Outcome: Core employee workflows worked successfully.
   