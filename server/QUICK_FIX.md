# 🚨 QUICK FIX - Server Not Starting

## Try This First (Test Server)

Run this to test if your network/firewall is blocking:

```bash
cd C:\Users\hi\Desktop\jayjo\server
node test-server.js
```

If you see "TEST SERVER IS RUNNING", then your network is OK.
Open browser: http://localhost:5000/api/health

## Then Start Real Server

**STEP 1: Start XAMPP MySQL**
- Open XAMPP Control Panel
- Click "Start" next to MySQL
- Wait for GREEN status

**STEP 2: Start Server**
```bash
cd C:\Users\hi\Desktop\jayjo\server
npm start
```

**STEP 3: Look for this message:**
```
✅ SERVER IS RUNNING!
🚀 Server: http://localhost:5000
```

**STEP 4: Test in browser:**
http://localhost:5000/api/health

**STEP 5: Try login again**

## If Server Won't Start

Check the error message:

- "Failed to connect to database" → Start XAMPP MySQL
- "Port 5000 already in use" → Close other apps
- "Cannot find module" → Run `npm install` in server folder

## Still Not Working?

1. Open Command Prompt
2. Go to server folder: `cd C:\Users\hi\Desktop\jayjo\server`
3. Run: `npm start`
4. **Copy the ENTIRE error message** and share it

