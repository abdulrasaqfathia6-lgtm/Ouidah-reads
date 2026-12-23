
# Ouidah Reads Library

## Project Overview

Ouidah Reads is a simple library management application built to help members view books, check their availability, and borrow available books.

## Features

- Display a list of books.
- Show book titles and authors.
- Show whether a book is available or on loan.
- Allow members to borrow available books.
- Prevent members from borrowing books that are already on loan.
- Save borrowing records in the database.
- Manage books, members, and loans through Django Admin.

## Technologies Used

**Frontend**
- React
- JavaScript
- HTML
- CSS

**Backend**
- Python
- Django
- SQLite

## Project Structure

```text
ouidah-reads/
├── backend/
├── frontend/
└── README.md
```

## How to Run the Project

### Backend

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL: http://127.0.0.1:8000/

### Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Running Tests

Navigate to the backend folder and run:

```bash
python manage.py test
```

## Django Admin

The administrator can manage books, members, and loan records through Django Admin.

URL: http://127.0.0.1:8000/admin/

## What I Learned

- Creating Django models.
- Building API endpoints using Django function views and JsonResponse.
- Connecting React to Django using fetch().
- Sending POST requests.
- Managing database records.
- Writing and running Django tests.

## AI Assistance

AI tools were used to help me understand Django, React, API requests, debugging, and testing.


## AI Assistance

I used ChatGPT throughout the development of this project to understand concepts, write and review code, solve errors, and complete different parts of the application.

### Prompts Used

**1. Building the Django Backend**

"Guide me step by step as a beginner to build the backend of my Ouidah Reads Library application using Django. Help me create the Book, Member, and Loan models, connect them to the database, register them in Django Admin, and create API endpoints using Django function views and JsonResponse. Keep the code simple and explain each step."

**2. Connecting React to Django**

"Help me connect my React frontend to my Django backend using the fetch() method. I want to display books from the Django API, show their titles, authors, and availability status, and add a Borrow button that sends a POST request to borrow an available book. Guide me step by step using simple beginner-friendly code."

**3. Writing the Django Test**

"Help me write a simple Django test for my Ouidah Reads application to check that a member cannot borrow a book that is already on loan. Use Django TestCase and explain the code in a beginner-friendly way."

### What AI Got Wrong and What I Changed

During development, I encountered an issue when connecting the React frontend to the Django borrowing API. After clicking the Borrow button, the application displayed "Something went wrong. Please try again."

Initially, the problem was caused by an incorrect or missing URL configuration for the borrowing endpoint. The React application was sending a POST request to `/api/borrowings/`, but Django did not have the correct URL connected to the `borrow_book` view.

I corrected this by adding the borrowing URL to Django's `config/urls.py` and making sure the `borrow_book` function was properly defined in `library/views.py`.

I also updated the successful borrowing response to return HTTP status code 201.

This experience helped me understand the importance of matching frontend API requests with the correct backend URL and checking error messages when debugging an application.

## Project Demonstration Video
(https://drive.google.com/file/d/10mRwifc6kEch9YlpyWqm0170yjolQ8B-/view?usp=drivesdk)
