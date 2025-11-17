# Event Routes Information

## Available Event API Endpoints

All endpoints are prefixed with: `http://localhost:5000/api/events`

### 1. Create Event
- **Method:** POST
- **Endpoint:** `/api/events/create`
- **Body:**
  ```json
  {
    "userId": 1,
    "eventName": "Meeting",
    "eventDate": "2024-01-15",
    "eventTime": "14:00:00",
    "contactInfo": "user@example.com"
  }
  ```

### 2. Get All Events (Admin)
- **Method:** GET
- **Endpoint:** `/api/events/all`

### 3. Get User Events
- **Method:** GET
- **Endpoint:** `/api/events/user/:userId`

### 4. Get Approved Events
- **Method:** GET
- **Endpoint:** `/api/events/approved`

### 5. Update Event Status
- **Method:** PUT
- **Endpoint:** `/api/events/:id/status`
- **Body:**
  ```json
  {
    "status": "Approved"
  }
  ```

### 6. Update Event
- **Method:** PUT
- **Endpoint:** `/api/events/:id`

### 7. Get Event by ID
- **Method:** GET
- **Endpoint:** `/api/events/:id`

### 8. Test Endpoint
- **Method:** GET
- **Endpoint:** `/api/events/test`

## Troubleshooting "Cannot POST /api/events/create"

### Issue: Server not running
**Solution:**
1. Open terminal in `server` folder
2. Run: `npm start`
3. Wait for: "✅ SERVER IS RUNNING!"

### Issue: Route not found
**Solution:**
1. Make sure `server/routes/eventRoutes.js` exists
2. Make sure `server/index.js` has: `app.use('/api/events', eventRoutes);`
3. Restart the server after adding routes

### Test the Route
1. Start server: `npm start`
2. Test in browser: http://localhost:5000/api/events/test
3. Should see: `{"success":true,"message":"Events route is working!"}`

### Verify Server is Running
Open browser and go to:
- http://localhost:5000/api/health (should work)
- http://localhost:5000/api/events/test (should work if routes are loaded)

If both work, the server is running correctly!

