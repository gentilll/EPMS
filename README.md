# Employee Payroll Management System (EPMS)

A web-based application for managing employee payroll and related HR functions.

## Features

- Employee Management
- Department Management
- Salary Processing
- Monthly Payroll Reports
- User Authentication
- Responsive Design

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Setup Instructions

### Database Setup

1. Create a MySQL database named `EPMS`
2. Import the database schema from `backend-project/database.sql`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following content:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=EPMS
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## Default Login Credentials

- Username: admin
- Password: admin123

## Technologies Used

- Frontend:
  - React.js
  - Tailwind CSS
  - Axios
  - React Router

- Backend:
  - Node.js
  - Express.js
  - MySQL
  - Express Session

## Project Structure

```
EPMS/
├── backend-project/
│   ├── config/
│   ├── routes/
│   ├── database.sql
│   ├── package.json
│   └── server.js
└── frontend-project/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── tailwind.config.js
```

## License

This project is created for educational purposes. 