## Task Manager API

Simple Node.js Express API with JWT auth and personal task CRUD.

- Node.js, Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- Validation (celebrate/Joi)

1. Copy environment file:
```
cp .env.example .env
```
2. Edit `.env` with your values.
3. Install dependencies:
```
npm install
```
4. Run dev server:
```
npm run dev
```

- `PORT` (default 4000)
- `MONGODB_URI` (e.g. mongodb://localhost:27017/task_manager)
- `JWT_SECRET` (required)
- `JWT_EXPIRES_IN` (default 7d)

```
npm start    # production
npm run dev  # dev with nodemon
```


Base URL: `/api`

Auth
- POST `/auth/register`
  - body: `{ name, email, password }`
  - 201: `{ user: {id,name,email}, token }`
  - 409: email exists
- POST `/auth/login`
  - body: `{ email, password }`
  - 200: `{ user: {id,name,email}, token }`
  - 401: invalid credentials

Tasks (requires `Authorization: Bearer <token>`)
- POST `/tasks`
  - body: `{ title, description?, dueDate?, status? }`
  - 201: task
- GET `/tasks`
  - 200: task[] (only current user's)
- GET `/tasks/:id`
  - 200: task | 404 if not found
- PATCH `/tasks/:id`
  - body: any of `{ title, description, dueDate, status }`
  - 200: updated task | 404
- DELETE `/tasks/:id`
  - 200: `{ message: 'Task deleted' }` | 404

Health
- GET `/health` -> `{ status: 'ok' }`

### Notes
- All tasks are scoped by `user` on queries/updates/deletes.
- Validation errors return 400 with details via celebrate.


