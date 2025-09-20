# 🎥 Video Management System

A React + JSON Server based Video Management System with separate Admin and User dashboards.
Admins can manage videos, while users can explore, like, comment, and search tutorials.

# 🚀 Features
## 👨‍💻 Admin

Login with admin credentials

Add new videos (title, description, category, YouTube embed link, etc.)

Edit existing videos

Delete videos

Manage categories

Dashboard view of all videos

## 👤 User

Register and login

View all available videos

Search and filter videos by category

Watch tutorials inside dashboard

Like / dislike videos

Add comments

Track views

## 🏗️ Tech Stack

Frontend: React, React Router, Formik, Axios, Bootstrap / Tailwind CSS

Backend: JSON Server (db.json)

Database: Local JSON file (db.json at project root)

⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/your-username/video-management-system.git
cd video-management-system

2. Install dependencies
npm install

3. Run JSON Server
npx json-server --watch db.json --port 3000


Mock backend will run at http://localhost:3000

4. Run React App
npm start


React app will run at http://localhost:3001 (or 3000 if available)

## 📌 API Endpoints (via json-server)
Users

GET /users → list all users

POST /users → register a new user

GET /users/:id → get user by ID

Admin

GET /admin → fetch admin credentials

Categories

GET /categories → list categories

POST /categories → add a category

Videos

GET /videos → list all videos

POST /videos → add a new video

PUT /videos/:id → update a video

DELETE /videos/:id → delete a video

## 🔑 Default Credentials (from db.json)

Admin:

ID: bose_admin

Password: bose@123

Sample User:

ID:pavan_user

Password: pavan@9