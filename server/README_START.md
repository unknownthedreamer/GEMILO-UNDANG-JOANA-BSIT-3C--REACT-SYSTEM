# 🚀 HOW TO START THE SERVER

## ⚠️ IMPORTANT: Read This First!

The server MUST be running for login/registration to work!

## Step-by-Step Instructions

### Step 1: Start XAMPP MySQL
1. Open **XAMPP Control Panel**
2. Click **"Start"** button next to **MySQL**
3. Wait until it shows **green "Running"** status
4. ✅ MySQL must be running BEFORE starting the server!

### Step 2: Start the Server

**Option A: Using Command Prompt/Terminal (Recommended)**
1. Open **Command Prompt** or **PowerShell**
2. Navigate to server folder:
   ```bash
   cd C:\Users\hi\Desktop\jayjo\server
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. **Keep this window open!** Don't close it!

**Option B: Using the Batch File**
1. Double-click `start.bat` in the server folder
2. Follow the prompts

### Step 3: Verify Server is Running

You should see this output:
```
✅ Database connected successfully!
✅ Database tables created successfully!
✅ Default admin user created!
   Email: admin@gmail.com
   Password: 111111
🚀 Server is running on http://localhost:5000
```

### Step 4: Test in Browser

Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{"success":true,"message":"Server is running","timestamp":"..."}
```

### Step 5: Now Try Login

Go back to your React app and login with:
- Email: `admin@gmail.com`
- Password: `111111`

## ⚠️ Common Issues

### "Database connection failed"
- **Fix:** Start XAMPP MySQL first!

### "Port 5000 already in use"
- **Fix:** Close other applications using port 5000, or change PORT in `.env` file

### "Cannot connect to server"
- **Fix:** Make sure server terminal shows "Server is running on http://localhost:5000"

### Server starts but immediately closes
- **Fix:** Check XAMPP MySQL is running
- **Fix:** Check `.env` file exists and has correct database credentials

## 📝 Remember

- ✅ **XAMPP MySQL must be running FIRST**
- ✅ **Keep the server terminal window open**
- ✅ **You need TWO terminals:**
  - Terminal 1: Server (`cd server` → `npm start`)
  - Terminal 2: Client (`cd client` → `npm run dev`)

## 🆘 Still Not Working?

1. Check server terminal for error messages
2. Verify XAMPP MySQL is running (green status)
3. Test: http://localhost:5000/api/health in browser
4. Check browser console (F12) for detailed errors

