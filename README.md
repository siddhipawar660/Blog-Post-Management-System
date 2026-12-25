# Blog Post Management System

A full-stack web application developed using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** to create, view, update, and delete blog posts.

## Project Overview

The Blog Post Management System allows users to manage blog posts through a simple and user-friendly interface.

This project was developed as an internship project for **Webteam Pvt. Ltd.**

## Technologies Used

- MongoDB – Database
- Express.js – Backend Framework
- React.js – Frontend Library
- Node.js – JavaScript Runtime
- CSS – Styling
- JavaScript – Programming Language

## Features

- Create new blog posts.
- View all blog posts.
- Read individual blog posts.
- Edit existing blog posts.
- Delete blog posts with confirmation.
- Store blog data in MongoDB.
- Required field validation.
- Draft and Published status.
- Automatic created and updated dates.

## Project Folder Structure

```text
blog-post-management-system/
│
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### Step 2: Open Project Folder

```bash
cd blog-post-management-system
```

### Step 3: Run Backend Server

Open the first terminal in VS Code.

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev
```

Backend server will run at:

```text
http://localhost:5000
```

API endpoint:

```text
http://localhost:5000/api/posts
```

### Step 4: Configure MongoDB

Create a `.env` file inside the server folder.

Add your MongoDB connection details:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

For local MongoDB, you can use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/blog_management
```

Make sure MongoDB is running before starting the application.

### Step 5: Run React Frontend

Open a second terminal in VS Code.

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

Start React application:

```bash
npm run dev
```

### Step 6: Open Website

Open the following URL in your browser (use the URL displayed in your terminal):

```text
http://localhost:5173
```

Your Blog Post Management System is now ready to use!

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/posts | Create a blog post |
| GET | /api/posts | Get all blog posts |
| GET | /api/posts/:id | Get a single blog post |
| PUT | /api/posts/:id | Update a blog post |
| DELETE | /api/posts/:id | Delete a blog post |

## Blog Post Fields

- Title
- Content
- Author Name
- Category
- Status (Draft / Published)
- Created Date
- Updated Date

## How to Run the Project

**Important:** Always run Backend and Frontend in two separate terminals.

| Application | URL |
|---|---|
| Backend | http://localhost:5000 |
| Backend API | http://localhost:5000/api/posts |
| Frontend | http://localhost:5173 |

## Internship Project

**Organization:** Webteam Pvt. Ltd.

**Project Name:** Blog Post Management System

**Technology:** MERN Stack

**Main Objective:** To implement complete CRUD operations and connect a React frontend with a MongoDB database using Node.js and Express.js.

## Author

Developed as part of the Webteam Pvt. Ltd. Internship Project.

---

⭐ If you find this project useful, feel free to explore the repository!
