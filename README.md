**Full-Stack Booking System**
This project is a professional technical assessment developed for Operater. 
It features a decoupled architecture with a Next.js frontend and a NestJS backend , providing a seamless real-time booking experience with full type safety.

**Tech Stack Requirements**
**Frontend:** Next.js (App Router), TypeScript, TailwindCSS.

**Backend:** NestJS (Node.js framework), TypeScript.

**Validation:** Zod (shared schemas for consistent frontend/backend validation).

**Database:** PostgreSQL via Drizzle ORM.

**Infrastructure:** Docker Compose for database orchestration

**Project Structure**
The project follows a decoupled architecture as requested:
apps/web: Next.js application containing components, pages, and API fetching logic.
apps/api: NestJS application containing modules, controllers, services, and database configuration.

**Setup Instructions**
        Follow these steps to get the project running locally:
       ** 1. Prerequisites**
        Node.js (v18 or higher)
        
        Docker Desktop (to run PostgreSQL)
        
        **2. Environment Variables Example**
        Create a .env file in the apps/api/ directory based on the following template:
        DATABASE_URL="postgresql://admin:secretpassword@localhost:5432/booking_db"
        
       ** 3. Database Setup Guide**
        Start the PostgreSQL database using Docker:
        docker compose up -d
        
        **4. Installation & Running**
     
        # Install dependencies from the root
        npm install
        
        # Terminal 1: Start Backend (API)
        cd apps/api
        npm run start:dev
  
        # Terminal 2: Start Frontend (Web)
        cd apps/web
        npm run dev

**API Documentation**
        Detailed endpoint specifications for the booking logic:
        
       ** A. Get Available Sessions**
        Endpoint: GET /bookings/available?date=YYYY-MM-DD.
        Logic: Filters out sessions already stored in the database to prevent overbooking.
        Returns: An array of available time slots for the specific date.
        
     **   B. Book Session**
        Endpoint: POST /bookings.
        Logic: Validates session availability before creating a record to prevent double bookings.
        Body: Requires userId, date, and timeSlot.
        
**UI/UX & Features**
        Booking Widget:Intuitive calendar view with time slot selection.
        Confirmation Modal: A secure step to confirm the session before final booking.
        Loading & Error States: Visual feedback during API calls and clear error messages for the user.
        Responsive Design: Fully optimized for mobile and desktop views.
        
**Testing**
    Unit tests are implemented for critical API functions to ensure reliability:
    cd apps/api
    npm run test
 
 
** Developed by Nurdan Şişman**
 
