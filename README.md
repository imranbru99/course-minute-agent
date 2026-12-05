# Course Minute

Course Minute is a ledger for courses counted in whole minutes. A course has a title and the minutes it requires. Logged sessions add minutes. A job named COURSE_PCT files done divided by required as a whole percent. The percent inside the sentence is capped at 100. The raw sum of logged minutes is stored even when it passes the requirement.

The seeded course is exact:

- Title: Safety briefing
- Required: 60
- Sessions: 25 and 20
- Raw sum stored: 45
- Filed line: 45 of 60, 75 percent

`courseEnabled` is on. It only allows or skips that filing job. The ledger does not issue certificates, send email, or take payment.

Night shift handover is left unfiled on purpose: required 40, sessions 25 and 30, raw sum 55 already stored. After COURSE_PCT runs, the sentence is 55 of 40, 100 percent, and the uncapped whole percent 138 stays beside the raw sum.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Middleware protects the desk, the office, and the CSV route. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those server actions refuse the request.

There is no Redis, no outbound email, no checkout, no file upload, and no live model.

## Setup

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

`npm run jobs` processes due COURSE_PCT rows. The same action is the **Run due jobs** button on the office overview and the jobs page. The seed leaves Night shift handover waiting in that queue.

Copy `.env.example` if you need a fresh secret. `JWT_SECRET` must be at least 32 characters. `DATABASE_URL` points at `file:./dev.db`.

## Sign in

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@courseminute.test | Admin12345! |
| Staff | staff@courseminute.test | Staff12345! |
| Member | user@courseminute.test | User12345! |

A new registration becomes USER. Members see their own courses. Staff can work the office, edit ledgers, and run jobs. Only an admin can change role permissions or delete an account. Staff also cannot assign or change a role; a crafted form is rejected in the server action.

## What you can do

The public site explains the method, the hundred cap, the roster, pricing (listed only — nothing is charged here), and a journal. After sign-in, the desk holds courses, sessions, still-short and minute-met lists, courses past the required minute, a week, a calendar, the copper minute bar, CSV export, notices, and profile. The office adds every course, filings, charts, accounts, roles, the job queue, audit, journal editing, messages, quotes, pricing copy, the media register, and the `courseEnabled` switch.

Themes: Light paper and Graphite. The copper minute bar stays in both.

## Boundaries

No certificates. No email. No checkout. No upload. No `/500` route. Errors use `error.tsx`, `global-error.tsx`, `/server-error`, and `/forbidden`.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
