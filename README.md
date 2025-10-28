# Secure Financial Report Sharing

A secure platform for sharing financial reports with end-to-end encryption, built with modern web technologies.

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **Crypto** - File encryption/decryption
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Client-side routing

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd secure-financial-report-sharing-nasgor-goreng
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 3. Environment Configuration

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/financial-reports
JWT_SECRET=your_jwt_secret_key_here
ENCRYPTION_KEY=your_32_character_encryption_key
NODE_ENV=development
```

**Note:** Replace the values with your actual configuration:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A secure random string for JWT token generation
- `ENCRYPTION_KEY`: A 32-character string for file encryption

### 4. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

```bash
cd frontend
npm install
```

### 5. Frontend Configuration

Create or update the `api.js` file in `frontend/src/styles/` (or move it to appropriate location) to configure the API endpoint:

```javascript
const API_BASE_URL = 'http://localhost:5001/api';

export default API_BASE_URL;
```

## Running the Application

### Development Mode

#### 1. Start MongoDB

If you're using a local MongoDB installation:

```bash
# On Linux/Mac
sudo systemctl start mongod

# On Windows
net start MongoDB
```

If using MongoDB Atlas, ensure your connection string in `.env` is correct.

#### 2. Start the Backend Server

In the `backend` directory:

```bash
npm start
# or for development with auto-restart
npm run dev
```

The backend server will run on `http://localhost:5001`

#### 3. Start the Frontend Development Server

In a new terminal, from the `frontend` directory:

```bash
npm run dev
```

The frontend application will run on `http://localhost:5173` (default Vite port)

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## Project Structure

```
secure-financial-report-sharing-nasgor-goreng/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware (auth, etc.)
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions (encryption, etc.)
│   └── server.js        # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable React components
    │   ├── pages/       # Page components
    │   ├── styles/      # CSS files and API config
    │   ├── App.jsx      # Main App component
    │   └── main.jsx     # Entry point
    └── public/          # Static assets
```

## Available Scripts

### Backend

```bash
npm start          # Start the server
npm run dev        # Start with nodemon (auto-restart)
npm test           # Run tests
```

### Frontend

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## Features

- 🔐 User authentication (Register/Login)
- 📁 Secure file upload
- 🔒 End-to-end encryption
- 📊 Performance charts
- 🔗 Secure file sharing
- 📋 File management dashboard

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Files
- `GET /api/files` - Get all user files
- `POST /api/files/upload` - Upload new file
- `GET /api/files/:id` - Download file
- `DELETE /api/files/:id` - Delete file
- `POST /api/files/:id/share` - Share file with another user

## Troubleshooting

### Port Already in Use

If port 5001 or 5173 is already in use, you can change them:

**Backend:** Modify the `PORT` in `.env`

**Frontend:** Add to `vite.config.js`:
```javascript
export default {
  server: {
    port: 3000 // your preferred port
  }
}
```

### MongoDB Connection Issues

- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access if using MongoDB Atlas

### CORS Errors

Make sure the backend has CORS properly configured for the frontend URL.

## Security Notes

- Never commit `.env` files to version control
- Use strong, unique values for `JWT_SECRET` and `ENCRYPTION_KEY`
- Regularly update dependencies to patch security vulnerabilities
- Use HTTPS in production