# Tanzanite Skills Academy - Student Management System

A full-stack simple student management system built with **Node.js + Express + MySQL** (backend) and **React + Vite** (frontend). I just created it for fun and also it is just a assessment that I have been given.

## Features
- Add new students (name + email required)
- View list of all registered students
- Delete students (with confirmation dialog)
- Mobile-first, fully responsive design
- Loading spinners, success/error messages, empty state handling
- Confirmation before deletion
- Footer with copyright: © Francis Victor Masanja


## Technologies Used
**Backend:** Node.js, Express, MySQL (mysql2), CORS, dotenv  
**Frontend:** React, Vite, Axios, Flexbox + CSS Grid (mobile-first responsive)

## How to Run the Project

### Prerequisites
- Node.js (v18+)
- MySQL (running locally, e.g., via XAMPP)
- Git

### 1. Database Setup
1. Start MySQL (e.g., via XAMPP)
2. Open phpMyAdmin or MySQL command line
3. Run the SQL script from `database.sql`:
   ```sql
   CREATE DATABASE IF NOT EXISTS tsa_db;
   USE tsa_db;

   CREATE TABLE IF NOT EXISTS students (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) NOT NULL UNIQUE,
       phone VARCHAR(20) DEFAULT NULL,
       course VARCHAR(100) DEFAULT NULL,
       enrollment_date DATE DEFAULT (CURRENT_DATE),
       status ENUM('active', 'inactive', 'graduated') DEFAULT 'active',
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );