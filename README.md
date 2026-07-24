# Attendance Tracker

MongoDB + Express + React attendance tracker, matching the 8-step plan:

1. MongoDB collection (`Attendance`: studentName, date, status)
2. POST API — add attendance
3. GET API — list attendance
4. PUT API — edit attendance
5. DELETE API — remove attendance
6. React form — add / edit entries
7. Table — displays all entries
8. Present / Absent counts shown as stamps at the top

## ⚠️ Important security note

The `.env` file already has your MongoDB connection string in it (as you shared).
Please, as soon as you can:
- Change the database password in MongoDB Atlas → Database Access (root/root is very weak).
- Never commit `.env` to GitHub or share it publicly again — add `.env` to `.gitignore`.

## Run the backend

```bash
cd backend
npm install
npm start
```

Server runs on `http://localhost:5000`. It reads `MONGO_URI` from `.env`.

## Run the frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Opens on `http://localhost:5173`. It talks to the backend at `http://localhost:5000/api/attendance`.

## API reference

| Method | Route                    | Body                                    |
|--------|---------------------------|------------------------------------------|
| POST   | `/api/attendance`         | `{ studentName, date, status }`          |
| GET    | `/api/attendance`         | —                                        |
| PUT    | `/api/attendance/:id`     | `{ studentName, date, status }`          |
| DELETE | `/api/attendance/:id`     | —                                        |

`status` must be `"Present"` or `"Absent"`.
