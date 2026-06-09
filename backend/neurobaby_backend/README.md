# Neurobaby Backend

FastAPI backend for Neurobaby appointment scheduling. Patients can book appointments without registering. Admin users manage services, specialists, availability and appointment status.

## Stack

- Python 3.11+
- FastAPI
- Pydantic v2
- Supabase PostgreSQL
- JWT admin auth
- bcrypt password hashing
- SMTP-ready email service

## Project structure

```text
neurobaby_backend/
  app/
    main.py
    config.py
    database.py
    auth/
    services/
    specialists/
    availability/
    appointments/
    admin/
    emails/
    core/
    tests/
  sql/
    schema.sql
    seed.sql
  .env.example
  requirements.txt
  README.md
  run.py
```

## Setup

```bash
cd backend/neurobaby_backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `.env`:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET_KEY=use_a_long_random_secret
CORS_ORIGINS=http://localhost:5173,https://your-frontend.vercel.app
```

Important: use the Supabase `service_role` key only in this backend. Never expose it in the frontend.

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `sql/schema.sql`.
4. Run `sql/seed.sql`.
5. Generate a bcrypt password hash:

```bash
python -c "from app.core.security import hash_password; print(hash_password('ChangeMe123!'))"
```

6. Insert your first admin using the commented SQL in `seed.sql`.

RLS is enabled in `schema.sql`. With no anon policies, browser clients cannot access tables directly. The backend uses the service role key and bypasses RLS safely on the server.

## Run locally

```bash
python run.py
```

Open:

- Swagger: `http://localhost:8000/docs`
- Health: `http://localhost:8000/health`

## Frontend booking flow

The frontend screen in your screenshot maps cleanly to these endpoints:

### 1. Select service

```http
GET /services
```

Response:

```json
{
  "success": true,
  "message": "Services retrieved",
  "data": [
    {
      "id": "11111111-1111-1111-1111-111111111111",
      "name": "Psicologia pediatrica",
      "price": 120,
      "duration_minutes": 60,
      "is_active": true
    }
  ]
}
```

### 2. Choose specialist

```http
GET /specialists/by-service/{service_id}
```

Use this after the user selects a service. Only active specialists for that service are returned.

### 3. Pick date and load available slots

```http
GET /availability/{specialist_id}/slots?date=2024-12-10&service_id={service_id}
```

Response:

```json
{
  "success": true,
  "message": "Available slots retrieved",
  "data": {
    "specialist_id": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "service_id": "11111111-1111-1111-1111-111111111111",
    "date": "2024-12-10",
    "available_slots": ["09:00", "10:30", "13:00"]
  }
}
```

### 4. Confirm appointment

```http
POST /appointments
Content-Type: application/json
```

```json
{
  "guardian_name": "Maria Perez",
  "patient_name": "Lucas Perez",
  "patient_age": 7,
  "email": "maria@example.com",
  "phone": "809-555-1212",
  "service_id": "11111111-1111-1111-1111-111111111111",
  "specialist_id": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  "appointment_date": "2024-12-10",
  "start_time": "09:00",
  "reason": "Initial evaluation for behavior and learning concerns",
  "notes": "Prefers morning appointments"
}
```

Success response:

```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": {
    "public_code": "NB-2024-A8X92",
    "status": "pending",
    "patient_name": "Lucas Perez",
    "guardian_name": "Maria Perez",
    "email": "maria@example.com",
    "service": "Psicologia pediatrica",
    "specialist": "Dra. Sarah Mitchell",
    "date": "2024-12-10",
    "time": "09:00"
  }
}
```

If another user books the same slot first:

```json
{
  "success": false,
  "message": "The selected time slot is no longer available",
  "error_code": "SLOT_NOT_AVAILABLE"
}
```

When this happens, refresh slots with `GET /availability/{specialist_id}/slots`.

## Example frontend fetch

```js
const API_URL = import.meta.env.VITE_API_URL;

export async function getServices() {
  const res = await fetch(`${API_URL}/services`);
  const body = await res.json();
  if (!body.success) throw new Error(body.message);
  return body.data;
}

export async function getSpecialists(serviceId) {
  const res = await fetch(`${API_URL}/specialists/by-service/${serviceId}`);
  const body = await res.json();
  if (!body.success) throw new Error(body.message);
  return body.data;
}

export async function getSlots({ specialistId, serviceId, date }) {
  const params = new URLSearchParams({ service_id: serviceId, date });
  const res = await fetch(`${API_URL}/availability/${specialistId}/slots?${params}`);
  const body = await res.json();
  if (!body.success) throw new Error(body.message);
  return body.data.available_slots;
}

export async function createAppointment(payload) {
  const res = await fetch(`${API_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json();
  if (!body.success) {
    if (body.error_code === "SLOT_NOT_AVAILABLE") {
      // Refresh available slots and ask the user to choose again.
    }
    throw new Error(body.message);
  }
  return body.data;
}
```

## Admin endpoints

Login:

```http
POST /auth/login
```

```json
{
  "email": "admin@neurobaby.local",
  "password": "ChangeMe123!"
}
```

Use the returned token:

```http
Authorization: Bearer <access_token>
```

Main admin routes:

- `GET /admin/dashboard`
- `GET /admin/stats`
- `GET /admin/appointments?date=YYYY-MM-DD&specialist_id=...&service_id=...&status=pending`
- `PUT /admin/appointments/{id}/status`
- `PUT /admin/appointments/{id}/reschedule`
- `POST /admin/services`
- `POST /admin/specialists`
- `POST /admin/availability`
- `POST /admin/blocked-dates`

## Appointment states

- `pending`
- `confirmed`
- `cancelled`
- `completed`
- `no_show`
- `rescheduled`

Busy states that block slots:

- `pending`
- `confirmed`
- `rescheduled`

Cancelled and no-show appointments do not block slots.

## Error format

```json
{
  "success": false,
  "message": "The selected time slot is no longer available",
  "error_code": "SLOT_NOT_AVAILABLE"
}
```

Common codes:

- `VALIDATION_ERROR`
- `UNAUTHENTICATED`
- `FORBIDDEN`
- `NOT_FOUND`
- `SLOT_NOT_AVAILABLE`
- `SPECIALIST_SERVICE_MISMATCH`
- `RATE_LIMITED`
- `INTERNAL_SERVER_ERROR`

## Tests

```bash
pytest app/tests
```

The included tests are lightweight unit tests. For full integration tests, create a staging Supabase project and run against test credentials.

## Deployment

Recommended options:

### Render / Railway / Fly.io

1. Create a Python web service.
2. Set root directory to `backend/neurobaby_backend`.
3. Build command: `pip install -r requirements.txt`.
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
5. Add environment variables from `.env.example`.

### Docker later

The project is ready for Docker, but no Dockerfile is included to keep the requested stack minimal.

## Production recommendations

- Use a long random `JWT_SECRET_KEY`.
- Restrict `CORS_ORIGINS` to your real frontend domains.
- Keep Supabase `service_role` only in backend environment variables.
- Keep RLS enabled and do not add public anon policies unless absolutely needed.
- Replace in-memory appointment rate limiting with Redis or provider-level rate limiting.
- Use a real email provider such as Resend, SendGrid, SMTP, or Supabase Edge Functions.
- Add structured logs with request IDs.
- Add monitoring for failed email logs and 5xx API responses.
- Back up Supabase and use separate projects for dev/staging/prod.

