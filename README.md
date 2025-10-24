<img width="1901" height="982" alt="image" src="https://github.com/user-attachments/assets/fd187730-36f7-4eda-8ac6-e49d9e828145" />


# PlateMates – Restaurant Management System

PlateMates is a full-stack MERN (MongoDB, Express, React, Node.js) web application designed to solve operational inefficiencies for restaurants. It provides a seamless, real-time solution for managing reservations and tracking table status.

---

## Table of Contents
- [About The Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started & Setup](#getting-started--setup)
- [Contact](#contact)

---

## About The Project

This project addresses common challenges in restaurant operations, such as overbooking, manual table tracking, and inefficient reservation handling. PlateMates digitizes this process with an interactive, real-time dashboard for restaurant staff and a simple, user-friendly interface for managing bookings.

- **Backend:** Node.js + Express.js with RESTful APIs for CRUD operations.
- **Database:** MongoDB for flexible and scalable data storage.
- **Frontend:** React.js single-page application (SPA) providing a responsive and interactive interface.

---

## Key Features

- Full-Stack MERN application
- Reservation management with full CRUD
- Real-time table tracking dashboard
- RESTful API for backend operations
- Responsive and interactive frontend

---

## Tech Stack

- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Version Control:** Git  

---

## Getting Started & Setup

Follow these commands to get a working local copy in **one go**:

```bash
# Clone the repository
git clone https://github.com/kavyavannur14/platemates.git
cd platemates

# Install all dependencies for backend and frontend
npm install --prefix server
npm install --prefix client

# Create .env file in server folder and add:
echo "PORT=5000" >> server/.env
echo "MONGO_URI=your_mongodb_connection_string" >> server/.env

# Start backend and frontend concurrently
# Open two terminals OR use & to run in background (Linux/macOS)
# Terminal 1: Start backend
npm start --prefix server

# Terminal 2: Start frontend
npm start --prefix client
