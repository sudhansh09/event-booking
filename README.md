Vercel Deployed URL : https://event-booking-rouge-beta.vercel.app/login

# EventBook — Event Ticket Booking System

A full-stack Event Ticket Booking System built with Test-Driven Development (TDD), SOLID design principles, and a modern React + Tailwind CSS interface.

## Tech Stack
- Backend: Node.js, TypeScript, Express, Prisma ORM, PostgreSQL, Zod, JWT (`jsonwebtoken`), `bcryptjs`
- Testing: Vitest, Supertest (`@vitest/coverage-v8`)
- Frontend: React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide React

## Architecture
The backend follows a layered architecture adhering to Single Responsibility and Dependency Inversion (SOLID):
- `routes/` → HTTP route definitions and auth/role middleware
- `controllers/` → Request parsing (Zod) and HTTP responses
- `services/` → Core business rules (unique event codes, whole-number ticket checks, past-event guards, cancellation ownership)
- `repositories/` → Interface contracts (`interfaces.ts`) + Prisma implementations with atomic `$transaction` seat updates

## API Endpoints
| Method | Endpoint | Access | Description |

| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Authenticate & receive JWT |
| `GET`  | `/api/events` | Protected | List all upcoming events |
| `GET`  | `/api/events/search` | Protected | Filter by name, venue, category, date, or price |
| `POST` | `/api/events` | Admin | Create a new event (unique `code`) |
| `PUT`  | `/api/events/:id` | Admin | Update event details |
| `DELETE` | `/api/events/:id` | Admin | Delete an event |
| `POST` | `/api/events/:id/add-seats` | Admin | Add seats to an event |
| `POST` | `/api/events/:id/book` | Protected | Book tickets (atomic seat deduction) |
| `GET`  | `/api/bookings/me` | Protected | View logged-in user's bookings |
| `POST` | `/api/bookings/:id/cancel` | Protected | Cancel own booking & restore seats |


## Local Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL running locally

### 1. Database Setup
Create two PostgreSQL databases:
```sql
CREATE DATABASE event_booking_dev;
CREATE DATABASE event_booking_test;

### 2. Backend Setup:
cd backend
npm install

Create backend/.env:
PORT=4000
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/event_booking_dev?schema=public"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

Create backend/.env.test:
PORT=4001
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/event_booking_test?schema=public"
JWT_SECRET="test-jwt-secret-key"
JWT_EXPIRES_IN="1d"

Run migrations, seed sample data, and start the backend:
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev

Demo Accounts (from seed):
Admin: admin@eventbook.com / Admin@123
User: user@eventbook.com / User@123

### 3. Frontend Setup
cd frontend
npm install

Create frontend/.env:
VITE_API_URL=http://localhost:4000/api

Start the frontend:
npm run dev

Open http://localhost:5173 in your browser.

Test Suite & Report:
Run the full unit and integration test suite with coverage:
cd backend
npm run test:coverage

output:
$ npm run test:coverage

> event-booking-backend@1.0.0 test:coverage
> vitest run --coverage

The CJS build of Vite's' Node API is deprecated. See https://vite.dev/guide/troubleshooting.html#vite-cjs-node-api-deprecated for more details.

 RUN  v2.1.9 C:/Users/dell/Desktop/event-ticket-booking/backend
      Coverage enabled with v8

 ✓ tests/integration/auth.test.ts (3) 3634ms
 ✓ tests/integration/bookings.test.ts (1) 3473ms
 ✓ tests/integration/events.test.ts (3) 3600ms
 ✓ tests/unit/booking.service.test.ts (4) 2745ms
 ✓ tests/unit/event.service.test.ts (6) 3042ms

 Test Files  5 passed (5)
      Tests  17 passed (17)
   Start at  15:59:20
   Duration  21.39s (transform 328ms, setup 366ms, collect 2.00s, tests 16.49s, environment 2ms, prepare 804ms)

 % Coverage report from v8
------------------------|---------|----------|---------|---------|-------------------------------------
File                    | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                   
------------------------|---------|----------|---------|---------|-------------------------------------
All files               |   82.78 |    70.96 |    83.6 |   82.78 |                                     
 src                    |     100 |      100 |     100 |     100 |                                     
  app.ts                |     100 |      100 |     100 |     100 |                                     
 src/controllers        |   73.79 |       60 |   76.47 |   73.79 |                                     
  auth.controller.ts    |     100 |      100 |     100 |     100 |                                     
  booking.controller.ts |    72.5 |      100 |      80 |    72.5 | 25-35                               
  event.controller.ts   |   63.51 |    33.33 |    62.5 |   63.51 | 36-37,54-55,59-66,69-75,78-85       
 src/middleware         |   71.42 |       60 |     100 |   71.42 |                                     
  auth.middleware.ts    |   77.77 |    33.33 |     100 |   77.77 | 21-22,29-30                         
  error.middleware.ts   |   57.89 |       50 |     100 |   57.89 | 17-25                               
  role.middleware.ts    |   83.33 |       80 |     100 |   83.33 | 9-10                                
 src/repositories       |   76.69 |       65 |   68.75 |   76.69 |                                     
  booking.repository.ts |   80.95 |     62.5 |      75 |   80.95 | 15-20,41-42,61-62,64-65             
  event.repository.ts   |   69.64 |    55.55 |    62.5 |   69.64 | 31-32,34-35,40-43,61-62,65-66,69-73 
  interfaces.ts         |       0 |        0 |       0 |       0 |                                     
  prisma.ts             |     100 |      100 |     100 |     100 |                                     
  user.repository.ts    |   83.33 |      100 |   66.66 |   83.33 | 12-13                               
 src/routes             |     100 |      100 |     100 |     100 |                                     
  auth.routes.ts        |     100 |      100 |     100 |     100 |                                     
  booking.routes.ts     |     100 |      100 |     100 |     100 |                                     
  event.routes.ts       |     100 |      100 |     100 |     100 |                                     
 src/services           |   88.81 |    77.08 |   92.85 |   88.81 |                                     
  auth.service.ts       |   94.87 |    85.71 |     100 |   94.87 | 35-36                               
  booking.service.ts    |   84.31 |       85 |      75 |   84.31 | 17-18,41-42,47-48,59-60             
  event.service.ts      |    88.7 |    66.66 |     100 |    88.7 | 42-43,52-53,66,75-76                
 src/utils              |     100 |      100 |     100 |     100 |                                     
  errors.ts             |     100 |      100 |     100 |     100 |                                     
  jwt.ts                |     100 |      100 |     100 |     100 |                                     
  password.ts           |     100 |      100 |     100 |     100 |                                     
------------------------|---------|----------|---------|---------|-------------------------------------

Screenshots: 

Login & Registration:

[./screenshots/login.png]
[./screenshots/registration.png]

Events Dashboard & Search:

[./screenshots/Dashboard.png]

My Bookings:
[./screenshots/booking.png]

Admin Control Center:
[./screenshots/admin.png]

My AI Usage
AI Tools Used
chatgpt

How I Used AI
Architecture & Boilerplate: Used Gemini to design the layered Express + Prisma + TypeScript folder structure following SOLID principles and repository interfaces.

Test-Driven Development: Used Gemini to draft unit and integration test cases (Vitest + Supertest) covering booking edge cases, atomic seat transactions, unique event codes, and role-based access before implementing the services.

Reflection on AI Impact:
Using AI tools accelerated scaffolding, TypeScript type alignment, and Tailwind UI iteration, freeing more time to focus on verifying business rules, transactional integrity. Every generated snippet was reviewed, tested locally against PostgreSQL, and refined. using AI tool helps to define the structure of the project but to make it accounding to the users requirement is what developer are for.