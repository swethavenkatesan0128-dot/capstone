# Smart Waste Management System
A MERN web app for citizens to report waste and municipal admins to track collection.

## Features
- User registration, login and logout; bcrypt password hashing and JWT authentication.
- Citizens create reports and view their own reports; edit/delete only while Reported.
- Admin views all reports, filters by status, sees counts, advances status and deletes reports.
- Status flow: Reported → In Progress → Collected. Text locations only.

## Stack
React, React Router, Fetch API, Node.js, Express, MongoDB, Mongoose, bcryptjs and JWT.

## Local setup
Install Node.js 20+ and MongoDB locally, or use a MongoDB Atlas connection string.
1. In `server`, run `npm install`. Copy `.env.example` to `.env` and set MONGO_URI and a strong random JWT_SECRET. Set ADMIN_EMAIL and ADMIN_PASSWORD to your chosen test admin credentials.
2. Run `npm run seed:admin` once to create the admin. Use a different email from any registered user. Remove admin password from .env after seeding if not needed.
3. Run `npm run dev` in server.
4. In a second terminal, enter `client`, run `npm install`, copy `.env.example` to `.env` and run `npm run dev`.
5. Open http://localhost:5173. Register a user, or login with the admin credentials you configured. Backend: http://localhost:5000/api/health.

## API endpoints
All report endpoints require `Authorization: Bearer <token>`.

| Method | Path | Access |
|---|---|---|
| POST | /api/auth/register | Public, name/email/password |
| POST | /api/auth/login | Public, email/password; returns token and user |
| POST | /api/reports | User, area/landmark/description/wasteType |
| GET | /api/reports/mine | Own reports |
| GET | /api/reports?status=Reported | Admin, optional status filter |
| PATCH | /api/reports/:id | Owner edits Reported fields; admin sends next status |
| DELETE | /api/reports/:id | Owner while Reported, or admin |

## Postman checklist
Register, login, copy token to Bearer authorization, create and list a report, edit it, login as admin, list/filter and update status, then test delete. Verify unauthorized requests and another user's report access are rejected. Test invalid fields and duplicate email.

## Deployment
Use MongoDB Atlas and a Node hosting service for server, and static hosting for client. Set server MONGO_URI, JWT_SECRET, CLIENT_URL (frontend origin), and PORT as required by host. Set client VITE_API_URL to the public backend URL ending in /api before building. Configure SPA fallback to index.html on static hosting. Create admin via a trusted server-side environment. Free hosting availability varies.

## Screenshots to capture
Login, Register, Report Garbage, My Reports, Admin Dashboard and filtered dashboard. Add your own screenshots after running.

## AI usage log
Example prompts below are templates; replace with the prompts you actually used and describe your own checks.
1. “Generate a Mongoose waste report schema with validation.” Check enum values and required fields against requirements.
2. “Review Express routes for role and ownership checks.” Verify with separate user and admin tokens in Postman.
3. “Draft a README for this MERN project.” Check commands and endpoint paths against the source.

## Submission
Add your GitHub and live URLs after deployment. If deployment is unavailable, record a short local demo. Provide test login credentials privately to the evaluator, or use disposable demo accounts only; never commit real passwords or .env files. Do not commit node_modules.

## Security notes
This is an educational starter. Use HTTPS, strong secrets and restricted database access. Before public production use, add rate limiting, stronger session handling and security review. JWTs are stored in localStorage for simplicity; protect against XSS. No live deployment or database integration is included in the archive.
