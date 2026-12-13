# FixFlow – College Maintenance Management System

FixFlow is a MERN-stack web application for reporting and managing maintenance complaints in a college or hostel environment. It provides a central place to submit issues, view reported complaints, update their details and track their status.

> **Project status:** Core complaint-management functionality has been implemented and manually tested. See [Known Limitations](#known-limitations) for areas that may be extended.

## Features

- Dashboard showing complaint statistics and recent complaints.
- Create and submit maintenance complaints.
- View complaints stored in MongoDB.
- Edit existing complaint details.
- Delete complaints with a confirmation step.
- Search complaints.
- Filter complaints by status.
- Complaint fields include title, description, category, location, impact, urgency and status.
- Frontend validation for trimmed input, minimum lengths and text content.
- Backend schema validation using Mongoose, including required fields, allowed enum values and minimum lengths.
- API health-check endpoint.

## Technology Stack

- **Frontend:** React, JavaScript, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Version control:** Git and GitHub

## Application Architecture

FixFlow follows a client–server architecture:

1. The React frontend displays the dashboard, complaint form and complaint list.
2. The frontend sends HTTP requests to the Express REST API.
3. Express routes direct requests to controller functions.
4. Controllers use the Mongoose `Complaint` model to read and write complaint records.
5. MongoDB stores the complaint data.

```text
User
  |
  v
React frontend (client)
  |
  | HTTP requests
  v
Express API (server)
  |
  v
Routes -> Controllers -> Mongoose model
                         |
                         v
                      MongoDB
```

### Main project structure

```text
FixFlow/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Reusable UI components
│       └── App.jsx         # Main application UI
├── server/                 # Express backend
│   ├── config/             # Server/database configuration
│   ├── controllers/        # Complaint request handlers
│   ├── middleware/         # Error-handling middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── .env.example        # Environment variable template
│   └── server.js           # Backend entry point
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Sanjana1304R/fixflow-smart-maintenance-system.git
cd fixflow-smart-maintenance-system
```

If the latest work is on the feature branch, check it out with:

```bash
git checkout feature/fixflow-dashboard-ui
```

### 2. Configure the backend

Open a terminal in the `server` directory:

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory using `.env.example` as a reference. Add the MongoDB connection string and any other variables required by the server configuration.

**Do not commit `.env` or publish database credentials.** The repository ignores `server/.env`.

### 3. Start the backend

From the `server` directory, run:

```bash
node server.js
```

The backend runs on port `5000` in the tested local setup. The server should report that MongoDB has connected successfully.

### 4. Install and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite in the terminal. The frontend was tested at `http://localhost:5173`.

> If your local package scripts or configured ports differ, follow the values in the relevant `package.json` and environment configuration files.

## API and Health Check

The backend exposes complaint-management API endpoints for creating, listing, retrieving, updating and deleting complaints, as well as complaint statistics.

The health endpoint is:

```text
GET /api/health
```

A successful response includes `success: true` and a message indicating that the FixFlow API is running.

The complaints API is mounted under `/api/complaints` in the tested application. Refer to the server routes for the exact supported methods and query parameters.

## Validation and Error Handling

The frontend trims submitted title, description and location values and checks minimum lengths:

- Title: at least 3 characters.
- Description: at least 10 characters.
- Location: at least 3 characters.
- These fields must contain letters.

The Mongoose schema also validates required fields, maximum lengths for title and description, allowed category/impact/urgency/status values, and minimum lengths for title, description and location. The backend uses error-handling middleware to process request errors.

## Testing Performed

The following checks were manually performed during development:

- Confirmed the API health endpoint returned a successful response.
- Retrieved complaint records from the API and confirmed records were stored in MongoDB.
- Created a complaint and confirmed it appeared in the dashboard/list and persisted after refresh.
- Edited a complaint and confirmed the updated values persisted after refresh.
- Tested delete confirmation: cancelling kept the record; confirming deletion removed it.
- Tested complaint search and status filtering.
- Tested frontend validation with too-short or non-letter input in the title, description and location.
- Ran the frontend lint command and production build successfully.
- Ran `node --check models/Complaint.js` successfully after the backend schema validation update.

These are manual development checks, not a claim of a comprehensive automated test suite.

## Screenshots and Demo

### Dashboard
![FixFlow Dashboard](screenshots/dashboard.png)

### Complaint List
![Complaint List](screenshots/complaints-list.png)

### New Complaint Form
![New Complaint Form](screenshots/complaint-form.png)

### Delete Confirmation
![Delete Confirmation](screenshots/delete-confirmation.png)

**Live demo:** Not deployed yet.

## AI-Assisted Development and Code0

Code0 was used as an AI-assisted development tool during the development of FixFlow. It helped accelerate implementation and improve the application. All suggested changes were reviewed, and the application was manually tested to verify the expected behaviour.

### Code0 Activities

1. **Dashboard UI Development**
   - **AI assistance:** Helped build and improve the dashboard layout and user interface.
   - **Independent verification:** Ran the React application and checked that dashboard components displayed correctly.
   - **Outcome:** A functional dashboard displaying complaint statistics and recent complaints.

2. **Complaint Form Development**
   - **AI assistance:** Helped develop the complaint submission form and its input fields.
   - **Independent verification:** Submitted complaints through the form and checked that they appeared in the application.
   - **Outcome:** Users can submit maintenance complaints with the required details.

3. **Backend API Integration**
   - **AI assistance:** Helped connect the React frontend with the Express backend APIs.
   - **Independent verification:** Checked API responses and confirmed that complaint records were retrieved from MongoDB.
   - **Outcome:** Frontend and backend communicate to manage complaint data.

4. **Complaint CRUD Functionality**
   - **AI assistance:** Helped implement create, read, update and delete operations.
   - **Independent verification:** Created, edited and deleted complaints, refreshed the application and checked that changes persisted.
   - **Outcome:** Core complaint-management operations work with MongoDB persistence.

5. **Search and Filtering**
   - **AI assistance:** Helped implement complaint search and status filtering.
   - **Independent verification:** Tested search queries and status filters using the complaint list.
   - **Outcome:** Users can find and filter complaints more easily.

### Independent Development and Verification

AI assistance was used as a development aid, not as a replacement for understanding or testing the application. The developer independently ran the frontend and backend, checked API responses, verified database persistence, tested CRUD operations and reviewed the application behaviour.

Bug fixing and validation improvements were handled with limited AI assistance and were separately checked during development.
## Known Limitations

- The application currently focuses on core complaint reporting and management.
- User authentication and role-based access are not documented as implemented; do not assume they are available.
- A live deployment/demo URL has not yet been added.
- Screenshots have not yet been added to this repository.
- Automated test coverage has not yet been established; the checks listed above were performed manually.

Update this section if additional functionality is implemented before submission.

## Repository

[FixFlow – GitHub repository](https://github.com/Sanjana1304R/fixflow-smart-maintenance-system)

Current development branch: `feature/fixflow-dashboard-ui`
