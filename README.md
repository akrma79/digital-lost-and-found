# Digital Lost & Found Web Application

This is a full-stack web application for a digital lost and found platform.

## Features

- User registration and login
- Post lost and found items
- Upload item images
- Search and filter items
- Submit claim requests
- Track claim status
- Admin panel for claim approval/rejection

## Tech Stack

**Frontend:**
- React.js
- React Router
- Axios
- Tailwind CSS

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT for authentication
- bcrypt for password hashing
- Multer for image uploads (optional, not implemented in this version)

## Project Structure

The project is organized as a monorepo with two main directories:

- `/client`: Contains the React.js frontend application.
- `/server`: Contains the Node.js/Express.js backend application.

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm
- MongoDB (local or a cloud instance like MongoDB Atlas)

### 1. Clone the repository

```bash
git clone <repository-url>
cd digital-lost-and-found
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add the following environment variables:

```
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
PORT=5000
```

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The application should now be running on `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Items
- `GET /api/items`
- `POST /api/items`
- `GET /api/items/:id`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`

### Claims
- `POST /api/claims`
- `GET /api/claims`
- `PUT /api/claims/:id`

## .env Configuration Template

File: `server/.env`

```
MONGO_URI=mongodb://localhost:27017/digital-lost-and-found
JWT_SECRET=a-very-secret-key
PORT=5000
```

## Sample MongoDB Connection Setup

File: `server/config/db.js`

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
```
