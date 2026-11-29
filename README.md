
# MiniHort – Kita Management System

## 1. Project Overview

MiniHort is a web-based Kita Management System developed to simplify and organize daily administrative tasks in a kindergarten or after-school childcare facility.

The application provides a central platform to manage children, classes, teachers and daily attendance records.

The project was developed using **Python, FastAPI, SQLite and React**.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLite | Database |
| SQLAlchemy | Database ORM |
| Pydantic | Data validation |
| React | Frontend development |
| JavaScript | Frontend logic |
| Axios | API communication |
| HTML | Application structure |
| CSS | Styling |
| Vite | Frontend development server |
| Pytest | Unit testing |


## 3. Installation and Setup

### Prerequisites

Install the following software:

- Python 3.10 or later
- Node.js and npm
- Visual Studio Code

### Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
python -m pip install fastapi uvicorn sqlalchemy pytest
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

http://localhost:8000

API documentation:

http://localhost:8000/docs

### Frontend Setup

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## 4. Database

The application uses SQLite as its database.

SQLAlchemy is used to communicate with the database through ORM models.

The main database tables are:

- `children`
- `classes`
- `teachers`
- `attendance`

Attendance records are connected to children through a foreign key (`child_id`).


## 5. Testing

The REST API endpoints can be tested using the interactive FastAPI Swagger documentation:

http://localhost:8000/docs

The application supports Create, Read, Update and Delete (CRUD) operations for all four modules.

Unit tests can be executed using:

```bash
python -m pytest -v
```

## 6. Future Improvements

Possible future enhancements include:

- Dashboard with statistics.
- Parent and guardian management.
- User authentication and role-based access.
- Export attendance reports to PDF or Excel.
- Improved application design and responsive layout.

## 7. Conclusion

MiniHort demonstrates a full-stack web application developed using modern Python and JavaScript technologies.

The project combines a FastAPI backend, SQLite database and React frontend to provide basic management functionality for a Kita or after-school childcare facility.

**Project Name:** MiniHort – Kita Management System  
**Backend:** Python, FastAPI, SQLAlchemy  
**Frontend:** React, JavaScript, Axios  
**Database:** SQLite