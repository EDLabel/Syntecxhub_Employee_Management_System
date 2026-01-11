# Employee Management System

A full-stack employee management system built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete employee records
- **Employee Dashboard**: View all employees with pagination and filtering
- **Search & Filter**: Search by name/email, filter by department and role
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Form Validation**: Both frontend and backend validation
- **RESTful API**: Clean API architecture with proper error handling

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (Ready to implement)
- **Styling**: Tailwind CSS with custom components

## Project Structure
```
employee-management-system/
├── backend/
│ ├── controllers/
│ │ └── employeeController.js
│ ├── models/
│ │ └── Employee.js
│ ├── routes/
│ │ └── employeeRoutes.js
│ ├── .env
│ ├── package.json
│ └── server.js
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ ├── App.js
│ │ └── index.js
│ ├── package.json
│ └── README.md
└── README.md (this file)
```
## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- Git

## Installation

### 1. Clone the Repository
```
git clone https://github.com/yourusername/employee-management-system.git
cd employee-management-system
```
### 2. Backend Setup
```
cd backend
npm install
```
### 3. Frontend Setup
```
cd ../frontend
npm install
```

## Running the Application
### Development Mode
#### 1. Start the backend server:
```
cd backend
npm run dev
```
#### 2. Start the frontend development server:
```
cd frontend
npm start
```

### Production Build
#### 1. Build the frontend:
```
cd frontend
npm run build
```
#### 2. Start the backend in production:
```
cd backend
npm start
```

## Features in Detail
### Employee Management
- Add new employees with detailed information

- Edit existing employee records

- Delete employees with confirmation

- View employee details in card format

### Search & Filter
- Search by employee name or email

- Filter by department (IT, HR, Sales, etc.)

- Filter by role (Developer, Manager, etc.)

- Combined search and filters

### Data Validation
- Frontend validation with real-time feedback

- Backend validation with Mongoose schemas

- Duplicate email prevention

- Phone number and email format validation

### Responsive UI
- Mobile-first responsive design

- Clean, modern interface with Tailwind CSS

- Loading states and error messages

- Pagination for large datasets