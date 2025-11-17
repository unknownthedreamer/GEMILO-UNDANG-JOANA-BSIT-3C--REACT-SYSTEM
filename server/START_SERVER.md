# How to Start the Server

## Quick Start

1. **Open a terminal/command prompt**

2. **Navigate to server folder:**
   ```bash
   cd C:\Users\hi\Desktop\jayjo\server
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **You should see:**
   ```
   ✅ Database connected successfully!
   ✅ Database tables created successfully!
   ✅ Default admin user created!
      Email: admin@gmail.com
      Password: 111111
   🚀 Server is running on http://localhost:5000
   ```

5. **Keep this terminal open** - Don't close it while using the app!

## Important Notes

- ✅ **XAMPP MySQL must be running** before starting the server
- ✅ **Keep the server terminal open** - closing it stops the server
- ✅ The server runs on **port 5000** by default
- ✅ You need **TWO terminals** - one for server, one for client

## Running Both Server and Client

### Terminal 1 - Server (Backend):
```bash
cd C:\Users\hi\Desktop\jayjo\server
npm start
```

### Terminal 2 - Client (Frontend):
```bash
cd C:\Users\hi\Desktop\jayjo\client
npm run dev
```

## Verify Server is Running

Open browser and visit:
```
http://localhost:5000/api/health
```

You should see:
```json
{"success":true,"message":"Server is running","timestamp":"..."}
```

## Troubleshooting

**If server won't start:**
- Make sure XAMPP MySQL is running (green status)
- Check if port 5000 is already in use
- Verify `.env` file exists in server folder

**If you see "Database connection failed":**
- Start XAMPP MySQL service
- Check `.env` file has correct database credentials

**If port 5000 is busy:**
- Change `PORT=5000` to `PORT=5001` in `.env` file
- Update `API_BASE_URL` in `client/src/utils/api.js` to match

