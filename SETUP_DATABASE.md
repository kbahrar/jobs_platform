# PostgreSQL Setup Guide for Job Platform

## After Installing PostgreSQL

### Step 1: Create the Database

Open **SQL Shell (psql)** from the Start Menu or Command Prompt and run:

```bash
# Connect to PostgreSQL (press Enter for defaults, enter your password when prompted)
psql -U postgres

# Once connected, create the database:
CREATE DATABASE jobplatform;

# Exit psql
\q
```

### Step 2: Update .env File

Edit `server/.env` file with your PostgreSQL credentials:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/jobplatform
PORT=3001
UPLOAD_DIR=./uploads
```

Replace `YOUR_PASSWORD` with the password you set during PostgreSQL installation.

### Step 3: Run Migrations

```bash
npm run db:migrate
```

### Step 4: Seed Sample Data (Optional)

```bash
npm run db:seed --workspace=server
```

### Step 5: Start the Project

```bash
npm run dev
```

## Alternative: Using pgAdmin 4

1. Open **pgAdmin 4** from Start Menu
2. Connect to your server (enter your password)
3. Right-click on "Databases" → "Create" → "Database"
4. Name it `jobplatform`
5. Click "Save"

Then update your `.env` file as shown above.

