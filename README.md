# VConnect - College Community Platform

A mobile-first web application for college communities featuring role-based access, announcements, group chats, and an events calendar.

## Features

- **Role-based Authentication**: Different access levels for students, faculty, and club leaders
- **Announcements System**: Faculty and club leaders can post announcements
- **Group Chats**: Communication within academic and social groups
- **Events Calendar**: Keep track of upcoming events and exams
- **Mobile-friendly Interface**: Designed for smartphone use with responsive layout

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- PostgreSQL database

### Installation

1. Clone the repository or extract the downloaded zip file
```bash
git clone <repository-url>
cd vconnect
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory with your database credentials:
```
DATABASE_URL=postgresql://postgres:admin@localhost:5432/vconnect
PGHOST=localhost
PGUSER=postgres
PGPASSWORD=admin
PGDATABASE=vconnect
PGPORT=5432
```

4. Create the database in PostgreSQL
```bash
createdb vconnect
```

5. Run database migrations to create tables
```bash
npx drizzle-kit push
```

6. (Optional) Seed the database with sample data
```bash
npx tsx scripts/seed.js
```

7. Start the development server
```bash
npm run dev
```

8. Open your browser and navigate to:
```
http://localhost:5000
```

## Default Users (if using seed script)

The seed script creates these users (all with password: `password123`):

- **Admin**: collegeId: admin123, role: Faculty
- **Faculty**: collegeId: faculty456, role: Faculty
- **Club Leader**: collegeId: leader789, role: Club Leader
- **Student**: collegeId: student101, role: Student

## Mobile View

This application is designed for mobile devices. For the best experience:
- Use a smartphone to access the application
- OR use Chrome DevTools device emulation (mobile view)

## Project Structure

- `client/` - Frontend React application
- `server/` - Express backend API
- `shared/` - Shared code (data schemas, types)
- `scripts/` - Utility scripts for setup and maintenance

## Technologies Used

- Frontend: React, TailwindCSS, Shadcn UI
- Backend: Express.js, PostgreSQL
- ORM: Drizzle ORM
- Authentication: Passport.js with session-based auth