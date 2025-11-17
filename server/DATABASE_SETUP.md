# Database Setup Instructions for XAMPP

## Method 1: Using phpMyAdmin (Recommended)

1. **Start XAMPP**
   - Open XAMPP Control Panel
   - Start Apache and MySQL services

2. **Open phpMyAdmin**
   - Go to: http://localhost/phpmyadmin
   - Or click "Admin" button next to MySQL in XAMPP

3. **Import SQL File**
   - Click on "SQL" tab at the top
   - Copy the contents of `database.sql` file
   - Paste into the SQL text area
   - Click "Go" button
   - You should see success messages

4. **Verify Database Created**
   - Check left sidebar for `scheduler_db` database
   - Click on it to see `users` and `events` tables

## Method 2: Using MySQL Command Line

1. **Open MySQL Command Line**
   - Open XAMPP Control Panel
   - Click "Shell" button
   - Or open Command Prompt/Terminal and navigate to:
     ```
     cd C:\xampp\mysql\bin
     mysql.exe -u root
     ```

2. **Run SQL Commands**
   ```sql
   source C:/path/to/your/project/server/database.sql
   ```
   
   Or copy and paste the SQL commands directly

3. **Verify**
   ```sql
   USE scheduler_db;
   SHOW TABLES;
   ```

## Method 3: Manual Setup in phpMyAdmin

1. **Create Database**
   - Click "New" in left sidebar
   - Database name: `scheduler_db`
   - Collation: `utf8mb4_unicode_ci`
   - Click "Create"

2. **Create Users Table**
   - Select `scheduler_db` database
   - Click "SQL" tab
   - Copy and paste this:

   ```sql
   CREATE TABLE users (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) UNIQUE NOT NULL,
       password VARCHAR(255) NOT NULL,
       role ENUM('user', 'admin') DEFAULT 'user',
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
   ```

3. **Create Events Table**
   - Still in SQL tab, paste this:

   ```sql
   CREATE TABLE events (
       id INT AUTO_INCREMENT PRIMARY KEY,
       user_id INT NOT NULL,
       event_name VARCHAR(255) NOT NULL,
       event_date DATE NOT NULL,
       event_time TIME NOT NULL,
       contact_info VARCHAR(255) NOT NULL,
       status ENUM('Pending', 'Approved', 'Declined', 'Cancelled') DEFAULT 'Pending',
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
       FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
   ```

## Database Structure

### Users Table
- `id` - Primary key (auto increment)
- `name` - User's full name
- `email` - User's email (unique)
- `password` - Hashed password (bcrypt)
- `role` - User role: 'user' or 'admin'
- `created_at` - Account creation timestamp
- `updated_at` - Last update timestamp

### Events Table
- `id` - Primary key (auto increment)
- `user_id` - Foreign key to users table
- `event_name` - Name of the event
- `event_date` - Date of the event
- `event_time` - Time of the event
- `contact_info` - Contact email/phone
- `status` - Event status: 'Pending', 'Approved', 'Declined', 'Cancelled'
- `created_at` - Event creation timestamp
- `updated_at` - Last update timestamp

## Testing the Database

After setup, you can test by:

1. **Check if database exists:**
   ```sql
   SHOW DATABASES LIKE 'scheduler_db';
   ```

2. **Check tables:**
   ```sql
   USE scheduler_db;
   SHOW TABLES;
   ```

3. **View table structure:**
   ```sql
   DESCRIBE users;
   DESCRIBE events;
   ```

## Troubleshooting

**If you get "Access denied" error:**
- Make sure MySQL is running in XAMPP
- Default XAMPP MySQL user is `root` with no password
- If you set a password, update it in `server/.env` file

**If foreign key constraint fails:**
- Make sure `users` table is created before `events` table
- Check that both tables use InnoDB engine

**If tables already exist:**
- The SQL uses `CREATE TABLE IF NOT EXISTS` so it's safe to run multiple times
- If you want to start fresh, drop tables first:
  ```sql
  DROP TABLE IF EXISTS events;
  DROP TABLE IF EXISTS users;
  ```

