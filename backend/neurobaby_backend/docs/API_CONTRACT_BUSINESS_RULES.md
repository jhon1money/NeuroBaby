# Neurobaby API Contract + Business Rules

Version: 0.1  
Fecha: 2026-06-08  
Backend objetivo: FastAPI + Supabase/PostgreSQL  
Frontend objetivo: landing publica, flujo de agenda, portal admin y portal especialista

## 1. Principios

- Los pacientes no crean cuenta. Reservan con datos del tutor, datos del nino, servicio, especialista, fecha, hora y comprobante de deposito.
- Los administradores, recepcionistas y especialistas si inician sesion.
- El backend es la unica fuente de verdad para disponibilidad, estados, pagos, horarios, notificaciones e ingresos.
- El frontend puede mostrar estados optimistas, pero debe confirmar toda accion critica contra el backend.
- Zona horaria oficial: `America/Santo_Domingo`.
- Moneda oficial: `DOP` / `RD$`.

## 2. Roles

| Rol | Permisos |
| --- | --- |
| `admin` | Acceso total: citas, pagos, servicios, especialistas, disponibilidad, reportes, inventario, DGII, configuracion y auditoria. |
| `receptionist` | Gestiona citas, pagos, comprobantes, contacto con familias y reprogramaciones. No cambia configuracion sensible. |
| `specialist` | Ve sus propias citas, sus pacientes asignados, sus notas clinicas y su propio horario. No edita horarios de otros especialistas. |
| `public` | Consulta servicios, especialistas, slots disponibles y crea/verifica citas por codigo publico. |

## 3. Estados

### 3.1 Citas

Estados permitidos:

- `pending`: cita creada, esperando revision.
- `payment_uploaded`: cita con comprobante cargado, pendiente de validacion.
- `confirmed`: cita aceptada por administracion.
- `declined`: cita rechazada con razon.
- `cancelled`: cita cancelada.
- `completed`: cita realizada.
- `no_show`: paciente no asistio.
- `reschedule_requested`: especialista o admin solicito cambio.
- `rescheduled`: cita movida y aprobada.

Transiciones principales:

| Desde | Hacia | Quien |
| --- | --- | --- |
| `pending` | `payment_uploaded` | public |
| `payment_uploaded` | `confirmed` | admin, receptionist |
| `payment_uploaded` | `declined` | admin, receptionist |
| `confirmed` | `completed` | admin, specialist |
| `confirmed` | `no_show` | admin, specialist |
| `confirmed` | `reschedule_requested` | admin, specialist |
| `reschedule_requested` | `rescheduled` | admin |
| cualquier estado activo | `cancelled` | admin, receptionist |

Estados que bloquean un horario:

- `pending`
- `payment_uploaded`
- `confirmed`
- `reschedule_requested`
- `rescheduled`

Estados que liberan un horario:

- `declined`
- `cancelled`
- `no_show`

### 3.2 Pagos

Estados permitidos:

- `not_required`
- `pending_upload`
- `uploaded`
- `under_review`
- `verified`
- `rejected`
- `refunded`

Reglas:

- Una cita no cuenta como ingreso real hasta que `appointment.status = confirmed` y `payment.status = verified`.
- Si el comprobante es rechazado, la cita vuelve a espera administrativa o se declina con razon.
- El comprobante debe guardarse en Supabase Storage, no como base64 en la base de datos.

### 3.3 Reprogramacion

Estados permitidos:

- `pending`
- `approved`
- `declined`
- `cancelled`

Reglas:

- El especialista puede solicitar reprogramacion solo de sus propias citas.
- La nueva fecha no puede exceder 7 dias desde la fecha actual.
- La administracion debe aprobar el cambio.
- La cita no cambia de horario hasta que la solicitud sea aprobada.

## 4. Entidades Base

### 4.1 Service

Campos:

- `id`
- `name`
- `description`
- `category`
- `duration_minutes`
- `price`
- `deposit_amount`
- `active`
- `online_booking`
- `created_at`
- `updated_at`

### 4.2 Specialist

Campos:

- `id`
- `full_name`
- `specialty`
- `bio`
- `photo_url`
- `email`
- `phone`
- `room`
- `years_experience`
- `active`
- `service_ids`
- `created_at`
- `updated_at`

### 4.3 Appointment

Campos:

- `id`
- `public_code`
- `guardian_name`
- `guardian_email`
- `guardian_phone`
- `patient_names`
- `children_count`
- `children_ages`
- `service_id`
- `specialist_id`
- `appointment_date`
- `appointment_time`
- `timezone`
- `reason`
- `notes`
- `status`
- `payment_status`
- `payment_id`
- `source_ip`
- `user_agent`
- `created_at`
- `updated_at`

### 4.4 Payment

Campos:

- `id`
- `appointment_id`
- `bank_name`
- `amount`
- `reference`
- `receipt_url`
- `status`
- `reviewed_by`
- `review_note`
- `created_at`
- `updated_at`

### 4.5 Specialist Availability

Campos:

- `id`
- `specialist_id`
- `weekday`
- `active`
- `start_time`
- `end_time`
- `break_start`
- `break_end`
- `created_at`
- `updated_at`

### 4.6 Blocked Date

Campos:

- `id`
- `specialist_id`
- `date`
- `start_time`
- `end_time`
- `reason`
- `created_by`
- `created_at`
- `updated_at`

## 5. Endpoints Publicos

### GET `/services`

Lista servicios activos para reserva.

Query:

- `active=true`
- `online_booking=true`

Respuesta:

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Terapia del habla",
      "duration_minutes": 45,
      "price": 2200,
      "deposit_amount": 1200,
      "active": true
    }
  ]
}
```

### GET `/specialists/by-service/{service_id}`

Lista especialistas activos que ofrecen un servicio.

### GET `/availability/{specialist_id}/slots`

Query:

- `date=YYYY-MM-DD`
- `service_id=uuid`

Respuesta:

```json
{
  "success": true,
  "data": {
    "specialist_id": "uuid",
    "service_id": "uuid",
    "date": "2026-06-10",
    "available_slots": ["09:00", "10:30", "13:00"]
  }
}
```

### POST `/appointments`

Crea cita sin registro.

Request:

```json
{
  "guardian_name": "Maria Torres",
  "guardian_email": "maria@example.com",
  "guardian_phone": "809-555-1234",
  "children_count": 1,
  "patient_names": ["Mateo Torres"],
  "children_ages": [6],
  "service_id": "uuid",
  "specialist_id": "uuid",
  "appointment_date": "2026-06-10",
  "appointment_time": "09:00",
  "reason": "Dificultad para mantener atencion en el aula.",
  "notes": "Prefiere horario en la manana."
}
```

Respuesta:

```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": {
    "public_code": "NB-2026-A8X92",
    "status": "pending",
    "payment_status": "pending_upload",
    "patient_names": ["Mateo Torres"],
    "guardian_name": "Maria Torres",
    "email": "maria@example.com",
    "service": "Evaluacion conductual",
    "specialist": "Licda. Carmen Santos",
    "date": "2026-06-10",
    "time": "09:00"
  }
}
```

### POST `/appointments/{public_code}/payment`

Sube comprobante del deposito.

Formato:

- `multipart/form-data`
- `bank_name`
- `reference`
- `amount`
- `receipt_file`

Reglas:

- Archivos permitidos: `jpg`, `jpeg`, `png`, `pdf`.
- Maximo recomendado: 8 MB.
- El monto debe ser mayor que cero y al menos igual al deposito requerido.

### GET `/appointments/{public_code}`

Consulta publica de cita por codigo.

## 6. Endpoints Admin

Todos requieren JWT.

### GET `/admin/appointments`

Filtros:

- `date_from`
- `date_to`
- `specialist_id`
- `service_id`
- `status`
- `payment_status`
- `search`

### PUT `/admin/appointments/{id}/status`

Request:

```json
{
  "status": "confirmed",
  "reason": "Pago verificado y cita aceptada."
}
```

Reglas:

- `declined` requiere razon.
- `confirmed` requiere pago verificado si el servicio exige deposito.

### PUT `/admin/payments/{id}/verify`

Request:

```json
{
  "status": "verified",
  "review_note": "Deposito correcto."
}
```

### POST `/admin/reschedule-requests/{id}/decision`

Request:

```json
{
  "decision": "approved",
  "admin_note": "Cambio aprobado por disponibilidad."
}
```

### CRUD Admin

- `GET /admin/services`
- `POST /admin/services`
- `PUT /admin/services/{id}`
- `DELETE /admin/services/{id}`
- `GET /admin/specialists`
- `POST /admin/specialists`
- `PUT /admin/specialists/{id}`
- `DELETE /admin/specialists/{id}`
- `GET /admin/availability`
- `POST /admin/availability`
- `PUT /admin/availability/{id}`
- `DELETE /admin/availability/{id}`
- `POST /admin/blocked-dates`
- `GET /admin/blocked-dates`
- `DELETE /admin/blocked-dates/{id}`

## 7. Endpoints Specialist

Todos requieren JWT con rol `specialist`.

### GET `/specialist/me/schedule`

Devuelve solo el horario del especialista autenticado.

### PUT `/specialist/me/schedule`

Actualiza solo su propio horario.

Regla critica:

- El backend debe ignorar cualquier `specialist_id` enviado por el frontend y usar el `specialist_id` del JWT.

### GET `/specialist/me/appointments`

Lista solo citas asignadas al especialista autenticado.

### POST `/specialist/reschedule-requests`

Request:

```json
{
  "appointment_id": "uuid",
  "requested_date": "2026-06-13",
  "requested_time": "10:30",
  "reason": "La familia solo puede asistir el sabado."
}
```

Reglas:

- El especialista solo puede reprogramar sus propias citas.
- Maximo 7 dias desde hoy.
- La solicitud queda en `pending`.

## 8. Disponibilidad

Para calcular slots:

Entrada:

- `specialist_id`
- `service_id`
- `date`

Validaciones:

- Servicio existe y esta activo.
- Especialista existe y esta activo.
- Especialista ofrece el servicio.
- Fecha es futura.
- Fecha no esta bloqueada.
- Dia de semana esta activo en disponibilidad.
- Duracion del servicio cabe dentro del horario laboral.
- Slot no cae dentro del descanso.
- Slot no se solapa con citas bloqueantes.

Estados de cita bloqueantes:

- `pending`
- `payment_uploaded`
- `confirmed`
- `reschedule_requested`
- `rescheduled`

## 9. Validaciones Frontend y Backend

El backend siempre valida aunque el frontend ya haya validado.

- `guardian_name`: requerido, minimo 2 caracteres.
- `guardian_email`: email valido.
- `guardian_phone`: formato razonable RD, 10 digitos o con guiones.
- `children_count`: minimo 1, maximo 3.
- `patient_names`: cantidad igual a `children_count`.
- `children_ages`: 0 a 17.
- `reason`: minimo 8 caracteres.
- `appointment_date`: futura.
- `appointment_time`: formato `HH:mm`.
- `payment.amount`: positivo.
- `receipt_file`: tipo y tamano permitido.
- `decline_reason`: requerido al declinar.

## 10. Respuestas de Error

Formato estandar:

```json
{
  "success": false,
  "message": "The selected time slot is no longer available",
  "error_code": "SLOT_NOT_AVAILABLE",
  "details": {}
}
```

Codigos:

- `400 INVALID_REQUEST`
- `401 NOT_AUTHENTICATED`
- `403 NOT_AUTHORIZED`
- `404 RESOURCE_NOT_FOUND`
- `409 SLOT_NOT_AVAILABLE`
- `409 DUPLICATE_APPOINTMENT`
- `422 VALIDATION_ERROR`
- `500 INTERNAL_ERROR`

## 11. Notificaciones

Eventos que generan notificacion:

- Nueva cita creada.
- Comprobante subido.
- Pago verificado o rechazado.
- Cita aceptada o declinada.
- Solicitud de reprogramacion creada.
- Reprogramacion aprobada o rechazada.
- Especialista cambia estado: `Activo`, `Descanso`, `Almuerzo`, `Inactivo`.
- Stock bajo.
- Reporte DGII cambia de estado.

Endpoint futuro:

- `GET /admin/notifications`
- `PUT /admin/notifications/{id}/read`
- `PUT /admin/notifications/read-all`

## 12. Finanzas, Inventario y DGII

### Finanzas

- Ingresos reales = citas `confirmed` con pago `verified`.
- Cuentas por cobrar = citas activas con pago no verificado.
- Gastos se registran por categoria, monto, fecha y descripcion.

### Inventario

- Cada movimiento debe indicar entrada/salida, cantidad, motivo y usuario.
- Stock bajo si `stock <= min_stock`.

### DGII

Fase 1:

- Guardar borradores fiscales.
- Validar datos minimos: tutor, documento fiscal opcional, servicio, monto, fecha y referencia.
- No firmar XML desde frontend.

Fase 2:

- Integracion real con proveedor o flujo e-CF directo desde backend.

## 13. Seguridad

- `SUPABASE_SERVICE_ROLE_KEY` solo vive en backend.
- El frontend nunca recibe claves privadas.
- JWT para admin, receptionist y specialist.
- Password hashing con bcrypt.
- Auditoria para cambios de citas, pagos, horarios, servicios y especialistas.
- Rate limiting en `POST /appointments` y `POST /appointments/{public_code}/payment`.
- Supabase Storage con buckets privados para comprobantes.
- URLs firmadas temporales para ver comprobantes en admin.

## 14. Checklist Antes De Implementar Backend

- Confirmar nombres finales de estados.
- Confirmar si todos los servicios requieren deposito.
- Confirmar bancos y cuentas oficiales de transferencia.
- Confirmar si recepcionista existira desde la primera version.
- Confirmar si DGII va por proveedor o integracion directa.
- Confirmar tamano maximo de comprobantes.
- Confirmar si las notas clinicas entran en esta fase o en una fase posterior.
