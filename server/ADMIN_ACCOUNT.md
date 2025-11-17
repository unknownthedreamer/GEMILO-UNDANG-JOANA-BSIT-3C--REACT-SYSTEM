# Admin Account Setup

## Default Admin Credentials

- **Email:** admin@gmail.com
- **Password:** 111111
- **Role:** admin

## Automatic Creation

The admin account is **automatically created** when you start the server for the first time. The server will:

1. Check if admin@gmail.com exists
2. If not, create it with password "111111" (hashed)
3. If it exists, update the password to "111111"

## Manual Creation (Alternative)

If you want to manually create the admin account, run:

```bash
cd server
npm run create-admin
```

This will create or update the admin account in the database.

## Login Flow

When you login with admin@gmail.com / 111111:

1. Frontend sends credentials to `/api/users/login`
2. Backend verifies credentials against database
3. Backend returns user object with `role: 'admin'`
4. Frontend checks `response.user.role === 'admin'`
5. Frontend redirects to `/admin` (admin.jsx)

## Testing

1. Start your server:
   ```bash
   cd server
   npm start
   ```

2. You should see:
   ```
   ✅ Default admin user created!
      Email: admin@gmail.com
      Password: 111111
   ```

3. Go to your React app and login with:
   - Email: admin@gmail.com
   - Password: 111111

4. You should be redirected to `/admin` dashboard

## Troubleshooting

**If admin account is not created:**
- Make sure database tables are created first
- Check server console for error messages
- Run `npm run create-admin` manually

**If login doesn't redirect to admin:**
- Check browser console for errors
- Verify the API response includes `role: 'admin'`
- Check that login.jsx has the role check (it should)

