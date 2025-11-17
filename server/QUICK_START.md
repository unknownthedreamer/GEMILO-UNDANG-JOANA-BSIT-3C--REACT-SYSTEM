# Quick Start Guide - Running the Server

## Prerequisites Checklist

Before starting the server, make sure:

- [ ] XAMPP is installed
- [ ] XAMPP MySQL is running (green status in XAMPP Control Panel)
- [ ] Node.js is installed (check with `node --version`)
- [ ] Dependencies are installed (`npm install` has been run)

## Step-by-Step Instructions

### Step 1: Start XAMPP MySQL

1. Open **XAMPP Control Panel**
2. Click **"Start"** button next to **MySQL**
3. Wait until status turns **green** (running)
4. MySQL should be running on port **3306**

### Step 2: Create .env File (If Not Exists)

1. Navigate to the `server` folder
2. Create a file named `.env` (if it doesn't exist)
3. Add this content:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=scheduler_db
DB_PORT=3306
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

**Note:** If your XAMPP MySQL has a password, add it to `DB_PASSWORD=`

### Step 3: Set Up Database (First Time Only)

**Option A: Using phpMyAdmin (Recommended)**
1. Go to http://localhost/phpmyadmin
2. Click **"SQL"** tab
3. Copy and paste the contents of `database.sql`
4. Click **"Go"**

**Option B: Let Server Create It Automatically**
- The server will create the database and tables automatically on first run

### Step 4: Navigate to Server Folder

Open terminal/command prompt and navigate to server folder:

```bash
cd server
```

Or if you're in the project root:
```bash
cd C:\Users\hi\Desktop\jayjo\server
```

### Step 5: Start the Server

**Option A: Normal Start (Production)**
```bash
npm start
```

**Option B: Development Mode (Auto-reload on changes)**
```bash
npm run dev
```

### Step 6: Verify Server is Running

You should see output like:

```
✅ Database connected successfully!
✅ Database tables created successfully!
✅ Default admin user created!
   Email: admin@gmail.com
   Password: 111111
🚀 Server is running on http://localhost:5000
📊 Database: scheduler_db
🔗 API endpoints available at http://localhost:5000/api
```

### Step 7: Test the Server

Open your browser and go to:
- http://localhost:5000/api/health

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "..."
}
```

## Running Both Server and Client

You need **TWO terminal windows**:

### Terminal 1: Backend Server
```bash
cd C:\Users\hi\Desktop\jayjo\server
npm start
```

### Terminal 2: Frontend Client
```bash
cd C:\Users\hi\Desktop\jayjo\client
npm run dev
```

Then open: http://localhost:5173 (or the port shown in terminal)

## Common Issues & Solutions

### Issue: "Database connection failed"
**Solution:**
- Make sure XAMPP MySQL is running (green status)
- Check `.env` file has correct credentials
- Default XAMPP MySQL user is `root` with no password

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT=5000` to another port (e.g., `PORT=5001`) in `.env` file
- Update `API_BASE_URL` in `client/src/utils/api.js` to match

### Issue: "Cannot find module"
**Solution:**
```bash
cd server
npm install
```

### Issue: "ECONNREFUSED"
**Solution:**
- Make sure XAMPP MySQL is running
- Check MySQL port is 3306 in XAMPP
- Verify `.env` file has correct `DB_PORT`

## Server Commands Summary

```bash
# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Create/update admin account manually
npm run create-admin
```

## Server Endpoints

Once running, these endpoints are available:

- `GET http://localhost:5000/api/health` - Health check
- `POST http://localhost:5000/api/users/register` - Register user
- `POST http://localhost:5000/api/users/login` - Login user
- `GET http://localhost:5000/api/users/all` - Get all users
- `GET http://localhost:5000/api/users/:id` - Get user by ID

## Next Steps

1. ✅ Server is running
2. ✅ Start your React client (`cd client && npm run dev`)
3. ✅ Test registration and login
4. ✅ Login with admin@gmail.com / 111111 to access admin panel

