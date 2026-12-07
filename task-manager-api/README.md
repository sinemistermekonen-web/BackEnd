# Task Manager API

NestJS backend with Users, Auth, Tasks, Uploads and Mail modules behind one shared
request pipeline. No database: users and tasks live in memory and reset on restart.

## Run it

```bash
npm install
cp .env.example .env     # then edit JWT_SECRET, STAFF_*, SMTP_*
npm run start:dev
```

The API listens on `http://localhost:3000` (or `PORT`).

## Endpoints

| Method and path      | Access                  | Success |
| -------------------- | ----------------------- | ------- |
| `POST /auth/register`| Public                  | 201     |
| `POST /auth/login`   | Public, 5 req/min       | 200     |
| `GET /users/me`      | Logged in               | 200     |
| `POST /tasks`        | Logged in               | 201     |
| `GET /tasks/mine`    | Logged in               | 200     |
| `GET /tasks/all`     | Staff only              | 200     |
| `GET /tasks/:id`     | Logged in, owner        | 200     |
| `PATCH /tasks/:id`   | Logged in, owner        | 200     |
| `DELETE /tasks/:id`  | Logged in, owner        | 200     |
| `POST /uploads`      | Logged in (field `file`)| 201     |

Send the token as `Authorization: Bearer <access_token>`.

## Quick test

```bash
curl -X POST localhost:3000/auth/register -H 'Content-Type: application/json' \
  -d '{"name":"Ada","email":"ada@example.com","password":"password123"}'

curl -X POST localhost:3000/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"ada@example.com","password":"password123"}'

curl -X POST localhost:3000/tasks -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' -d '{"title":"Write docs"}'

curl -X POST localhost:3000/uploads -H 'Authorization: Bearer <token>' -F 'file=@photo.png'
```

The seeded staff account (from `STAFF_EMAIL` / `STAFF_PASSWORD`) can call `GET /tasks/all`.

## Layout

```
src/
  main.ts, app.module.ts
  common/        middleware, guards, decorators, filters, interceptors
  users/         in-memory accounts + seeded staff user
  auth/          register, login, JWT strategy
  tasks/         owner-scoped CRUD + staff-only listing
  uploads/       Multer disk storage (5 MB, JPEG/PNG/PDF)
  mail/          Nodemailer welcome email
```

## Notes

- Registration mail failures are logged and never fail registration.
- Other users' tasks return 404, not 403, so IDs are not revealed.
- Uploaded files are stored in `./uploads` and are not served publicly.
- Refresh tokens and revocation are out of scope.
