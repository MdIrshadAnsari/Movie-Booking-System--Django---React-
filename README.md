# Movie Booking System – Django + React

This project is a full-stack movie ticket booking system built using
**Django REST Framework (Backend)** and **React.js (Frontend)**

The system allows:
* User Signup & Login (JWT Authentication)  
* View Movies & their Shows  
* Book Seats  
* View & Cancel Bookings  
* Admin Dashboard to manage Movies, Shows, and Bookings  
* Automatically generated API Docs (Swagger UI)  
* Seed script to populate database  


# Backend Setup (Django)

1. Create & activate virtual environment:
   python -m venv .venv

   # IMPORTANT for Windows PowerShell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\.venv\Scripts\activate

2. Install dependencies:
   pip install -r requirements.txt
   # OR manually:
   pip install django djangorestframework djangorestframework-simplejwt drf-spectacular django-cors-headers

3. Run migrations:
   py manage.py migrate

4. Start the backend server:
   py manage.py runserver

Backend runs on:
**http://127.0.0.1:8000**



# Frontend Setup (React)

1. Navigate to frontend folder:
   cd movie_booking_frontend

2. IMPORTANT for Windows PowerShell:
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

3. Install dependencies:
   npm install

4. Start frontend:
   npm start

Frontend runs on: **http://localhost:3000**


# Admin Panel

Create a superuser:
   py manage.py createsuperuser
   You will see this in the terminal:
   Username: admin
   Email address: admin@example.com

Password:
Password (again):
Superuser created successfully.


Open admin dashboard:
   http://127.0.0.1:8000/admin

You can add Movies, Shows, and manage bookings directly here.


# Database Seed Script

A seed script is included to quickly populate sample Movies and Shows.

Run:
   py seed_script.py

This script:
- Adds 3 demo movies  
- Adds 3 shows for each movie  
- Makes testing easier  


# API Documentation

Swagger UI:
http://127.0.0.1:8000/swagger/

Automatically generated using **drf-spectacular**.


# Approach Summary

- Used DRF Generic Views for clean and modular API structure.  
- Applied JWT Auth for all booking operations.  
- Movies & Shows are kept **public** for easy browsing.  
- Added CORS configuration for React integration.  
- Used Django Admin for internal data management.  
- Created a seed script for quick database setup.  
- Frontend uses Axios + React Router + Protected Routes.  

This approach keeps the project simple, clean, and easy to evaluate.
