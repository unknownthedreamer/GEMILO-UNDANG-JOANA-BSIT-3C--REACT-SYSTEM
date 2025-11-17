# Scheduler Server

Express.js backend server for the Scheduler application with MySQL database connection.

## Prerequisites

- Node.js (v14 or higher)
- XAMPP with MySQL running
- MySQL service started in XAMPP

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update database credentials in `.env` file:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=scheduler_db
     DB_PORT=3306
     ```

3. **Start XAMPP MySQL:**
   - Open XAMPP Control Panel
   - Start MySQL service
   - Make sure MySQL is running on port 3306

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### User Routes (`/api/users`)

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/all` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID

### Health Check

- `GET /api/health` - Check if server is running

## Database Schema

The server automatically creates the following tables:

### Users Table
- id (INT, Primary Key, Auto Increment)
- name (VARCHAR)
- email (VARCHAR, Unique)
- password (VARCHAR, Hashed)
- role (ENUM: 'user', 'admin')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Events Table
- id (INT, Primary Key, Auto Increment)
- user_id (INT, Foreign Key)
- event_name (VARCHAR)
- event_date (DATE)
- event_time (TIME)
- contact_info (VARCHAR)
- status (ENUM: 'Pending', 'Approved', 'Declined', 'Cancelled')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Notes

- Default MySQL user is `root` with no password (XAMPP default)
- If you have set a MySQL password, update it in `.env` file
- The database `scheduler_db` will be created automatically if it doesn't exist
- Tables will be created automatically on first server start

