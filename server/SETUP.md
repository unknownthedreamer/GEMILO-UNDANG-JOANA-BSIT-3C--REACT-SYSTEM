# Quick Setup Guide

## Step 1: Create .env file

Create a `.env` file in the `server` folder with the following content:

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

## Step 2: Start XAMPP MySQL

1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Make sure MySQL is running (green status)

## Step 3: Start the Server

```bash
cd server
npm start
```

You should see:
- ✅ Database connected successfully!
- ✅ Database tables created successfully!
- 🚀 Server is running on http://localhost:5000

## Step 4: Test Registration

1. Go to your React app (usually http://localhost:5173)
2. Click "Get Started"
3. Click "Register"
4. Fill in the form:
   - Name: Your name
   - Email: your@email.com
   - Password: (at least 6 characters)
   - Confirm Password: (same as password)
5. Click "Register"

The account will be saved to your XAMPP MySQL database!

## Step 5: Test Login

1. Use the email and password you just registered
2. Click "Login"
3. You should be redirected to `/user` dashboard

## Troubleshooting

**If you get "Database connection failed":**
- Make sure XAMPP MySQL is running
- Check your `.env` file` has correct credentials
- Default XAMPP MySQL user is `root` with no password

**If you get CORS errors:**
- Make sure the server is running on port 5000
- Check that `cors` is enabled in `server/index.js`

**If registration/login doesn't work:**
- Check browser console for errors
- Check server terminal for error messages
- Make sure the API URL in `client/src/utils/api.js` matches your server port

