# Troubleshooting "Failed to fetch" Error

## Quick Checklist

1. ✅ **Is the server running?**
   - Open terminal in `server` folder
   - Run: `npm start`
   - You should see: `🚀 Server is running on http://localhost:5000`

2. ✅ **Is XAMPP MySQL running?**
   - Open XAMPP Control Panel
   - MySQL should show green "Running" status
   - If not, click "Start" next to MySQL

3. ✅ **Is the server on the correct port?**
   - Check server terminal for: `Server is running on http://localhost:5000`
   - Check `server/.env` file has: `PORT=5000`
   - Check `client/src/utils/api.js` has: `http://localhost:5000/api`

4. ✅ **Can you access the health endpoint?**
   - Open browser and go to: http://localhost:5000/api/health
   - You should see JSON response: `{"success":true,"message":"Server is running"}`

## Step-by-Step Fix

### Step 1: Check Server Status

```bash
cd server
npm start
```

**Expected output:**
```
✅ Database connected successfully!
✅ Database tables created successfully!
✅ Default admin user created!
🚀 Server is running on http://localhost:5000
```

**If you see errors:**
- Database connection failed → Start XAMPP MySQL
- Port already in use → Change PORT in `.env` file

### Step 2: Test Server Manually

Open browser and visit:
- http://localhost:5000/api/health

**If this works:** Server is running correctly
**If this fails:** Server is not running or wrong port

### Step 3: Check Browser Console

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Try to login
4. Look for error messages

**Common errors:**
- `Failed to fetch` → Server not running
- `CORS error` → CORS not configured (should be fixed)
- `Network error` → Check firewall/antivirus

### Step 4: Verify API URL

Check `client/src/utils/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

This should match your server port.

### Step 5: Check .env File

In `server` folder, create/check `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=scheduler_db
DB_PORT=3306
PORT=5000
JWT_SECRET=your-secret-key
```

## Common Solutions

### Solution 1: Server Not Running
```bash
cd server
npm start
```

### Solution 2: Wrong Port
- Check server terminal for actual port
- Update `client/src/utils/api.js` if different

### Solution 3: Database Connection Issue
- Start XAMPP MySQL
- Check `.env` file credentials
- Run `npm run verify-admin` to test connection

### Solution 4: Firewall/Antivirus Blocking
- Temporarily disable firewall
- Add exception for Node.js
- Check Windows Firewall settings

## Test Commands

```bash
# Test server health
curl http://localhost:5000/api/health

# Or open in browser:
# http://localhost:5000/api/health
```

## Still Not Working?

1. Check server terminal for error messages
2. Check browser console for detailed errors
3. Verify both server and client are running
4. Make sure no other application is using port 5000

