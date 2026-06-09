import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Ban,
  Bell,
  Building2,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  ImageIcon,
  LayoutDashboard,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Moon,
  Phone,
  Plus,
  Percent,
  Printer,
  ReceiptText,
  RotateCcw,
  Save,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Tag,
  TrendingUp,
  Trash2,
  UploadCloud,
  UserCog,
  UserRound,
  Users,
  Volume2,
  X,
} from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const roles = [
  {
    id: "admin",
    label: "Administración",
    eyebrow: "Control total",
    text: "Agenda, pacientes, reportes y solicitudes de evaluación.",
  },
  {
    id: "specialist",
    label: "Especialista",
    eyebrow: "Atención clínica",
    text: "Sesiones, historial, notas y seguimiento terapéutico.",
  },
];

const navItems = [
  { id: "dashboard", label: "Panel", icon: LayoutDashboard },
  { id: "appointments", label: "Citas y pagos", icon: CalendarCheck, adminOnly: true },
  { id: "clinicManagement", label: "Servicios y ofertas", icon: DollarSign, adminOnly: true },
  { id: "inventory", label: "Inventario", icon: ReceiptText, adminOnly: true },
  { id: "calendar", label: "Calendario", icon: CalendarDays },
  { id: "patients", label: "Pacientes", icon: Smile },
  { id: "analytics", label: "Analíticas", icon: BarChart3, adminOnly: true },
  { id: "registration", label: "Nuevo registro", icon: ClipboardList, adminOnly: true },
];

const todayCards = [
  {
    title: "Citas de hoy",
    value: "24",
    note: "18 completadas, 6 restantes",
    icon: CalendarDays,
    tint: "bg-blue-100 text-neuro-blue",
    progress: "w-[78%] bg-neuro-blue",
    trend: "+12%",
  },
  {
    title: "Nuevos pacientes",
    value: "08",
    note: "Desde el lunes",
    icon: Users,
    tint: "bg-emerald-100 text-emerald-700",
    progress: "w-[55%] bg-emerald-500",
    trend: "+5",
  },
  {
    title: "Reportes pendientes",
    value: "12",
    note: "4 prioridad alta",
    icon: FileText,
    tint: "bg-yellow-100 text-yellow-700",
    progress: "w-[42%] bg-neuro-yellow",
    trend: "Urgente",
  },
];

const scheduleItems = [
  {
    time: "09:00",
    title: "Evaluación diagnóstica",
    detail: "Mateo R. • Licda. Carmen Santos",
    room: "Sala 302",
    color: "border-neuro-blue bg-blue-50",
  },
  {
    time: "10:30",
    title: "Terapia del habla",
    detail: "Emma W. • Licda. Luandra Palmero",
    room: "Sala 105",
    color: "border-emerald-500 bg-emerald-50",
  },
  {
    time: "13:00",
    title: "Consulta familiar",
    detail: "Familia De la Cruz • Dr. José De la Rosa",
    room: "Virtual",
    color: "border-gray-400 bg-gray-100",
  },
];

const activityItems = [
  {
    name: "Sofía R.",
    text: "Historial clínico actualizado por Dra. Santos",
    time: "Hace 20 min",
    img: "/official/carmen-yanet-santos.jpg",
    dot: "bg-emerald-500",
  },
  {
    name: "Noah M.",
    text: "Nueva evaluación del desarrollo cargada",
    time: "Hace 1 hora",
    img: "/official/jose-de-la-rosa.jpg",
    dot: "bg-neuro-blue",
  },
  {
    name: "Isabella K.",
    text: "Llamada de seguimiento pautada",
    time: "Hace 3 horas",
    img: "/official/luandra-palmero.jpg",
    dot: "bg-neuro-yellow",
  },
];

const profileStatusOptions = [
  {
    label: "Activo",
    text: "Disponible para sesiones",
    dot: "bg-emerald-500",
    badge: "bg-emerald-500 text-white",
  },
  {
    label: "Descanso",
    text: "En pausa breve",
    dot: "bg-sky-500",
    badge: "bg-sky-500 text-white",
  },
  {
    label: "Almuerzo",
    text: "Regresa después del almuerzo",
    dot: "bg-amber-400",
    badge: "bg-amber-400 text-neuro-navy",
  },
  {
    label: "Inactivo",
    text: "No disponible ahora",
    dot: "bg-gray-500",
    badge: "bg-gray-600 text-white",
  },
];

const getProfileStatusMeta = (status) => profileStatusOptions.find((item) => item.label === status) || profileStatusOptions[0];

const specialists = [
  {
    name: "Licda. Carmen Santos",
    role: "Psicóloga infantil",
    img: "/official/carmen-yanet-santos.jpg",
    status: "Disponible 2pm-5pm",
    color: "text-emerald-700",
  },
  {
    name: "Licda. Luandra Palmero",
    role: "Terapia del habla",
    img: "/official/luandra-palmero.jpg",
    status: "Agenda llena",
    color: "text-neuro-pink",
  },
  {
    name: "Dra. Vielka Santiago",
    role: "Neurodesarrollo",
    img: "/official/vielka-santiago.jpg",
    status: "Disponible 9am-12pm",
    color: "text-emerald-700",
  },
];

const appointmentRequests = [
  {
    id: "NB-2026-A8X92",
    guardian: "María Torres",
    child: "Mateo Torres",
    children: 1,
    phone: "809-466-6238",
    email: "maria.torres@email.com",
    service: "Evaluación conductual",
    specialist: "Licda. Carmen Santos",
    date: "Miércoles, 10 de junio",
    time: "09:00 AM",
    bank: "Banco Popular",
    amount: "RD$1,500",
    reference: "POP-582910",
    paymentStatus: "Depósito recibido",
    status: "Pendiente",
    motive: "Dificultad para mantener atención y seguir instrucciones en el aula.",
    ready: true,
  },
  {
    id: "NB-2026-K4L17",
    guardian: "Daniela Pérez",
    child: "Lucía Pérez",
    children: 2,
    phone: "829-546-6237",
    email: "daniela.perez@email.com",
    service: "Terapia del habla",
    specialist: "Licda. Luandra Palmero",
    date: "Jueves, 11 de junio",
    time: "10:30 AM",
    bank: "Banreservas",
    amount: "RD$1,500",
    reference: "BR-204781",
    paymentStatus: "Captura en revisión",
    status: "Pendiente",
    motive: "Retraso en pronunciación y poca claridad al expresarse.",
    ready: true,
  },
  {
    id: "NB-2026-Q9M34",
    guardian: "Carlos Núñez",
    child: "Sofía Núñez",
    children: 1,
    phone: "849-320-1180",
    email: "carlos.nunez@email.com",
    service: "Orientación para padres",
    specialist: "Dra. Vielka Santiago",
    date: "Viernes, 12 de junio",
    time: "02:00 PM",
    bank: "BHD",
    amount: "RD$1,500",
    reference: "BHD-778120",
    paymentStatus: "Falta confirmar depósito",
    status: "En espera",
    motive: "Rutinas de sueño y acompañamiento emocional en casa.",
    ready: false,
  },
];

const initialClinicalRecords = {
  "NB-2026-LEO22": {
    code: "NB-2026-LEO22",
    patient: "Leo Harrison",
    guardian: "Sarah & David Harrison",
    age: "6 años, 4 meses",
    phone: "+1 (555) 012-3456",
    school: "1er grado",
    diagnosis: "Trastorno del espectro autista (Nivel 1)",
    service: "Terapia del habla",
    appointmentTime: "Hoy • 03:30 PM",
    specialist: "Licda. Carmen Santos",
    savedAt: "14 oct 2026",
    symptoms: ["Contacto visual reducido", "Baja tolerancia a cambios", "Sensibilidad auditiva"],
    autismAreas: ["Comunicación social", "Flexibilidad cognitiva", "Procesamiento sensorial"],
    customSymptoms: "Necesita anticipación visual antes de cambiar de actividad.",
    mood: "Motivado",
    attentionLevel: "Breve con apoyos",
    communication: "Frases cortas",
    socialInteraction: "Busca interacción cuando la actividad tiene estructura clara.",
    sensoryProfile: "Sensibilidad auditiva moderada; responde bien a pausas sensoriales.",
    behavior: "Tolera turnos cortos con refuerzo visual.",
    autismObservations: "Presenta intereses intensos y mejora cuando se usan apoyos visuales.",
    familyGuidance: "Usar rutinas visuales, anticipar transiciones y reforzar comunicación funcional.",
    interventionPlan: "Trabajar turnos conversacionales, juego simbólico guiado y flexibilidad gradual.",
    clinicalNote: "Mostró mejor contacto visual durante juego dirigido. Requiere apoyo al cambiar de tema.",
  },
  "NB-2026-A8X92": {
    code: "NB-2026-A8X92",
    patient: "Mateo Torres",
    guardian: "María Torres",
    age: "7 años",
    phone: "809-466-6238",
    school: "2do grado",
    diagnosis: "Atención y conducta en evaluación",
    service: "Evaluación conductual",
    appointmentTime: "Hoy • 09:00 AM",
    specialist: "Licda. Carmen Santos",
    savedAt: "10 jun 2026",
    symptoms: ["Dificultad de atención", "Impulsividad"],
    autismAreas: ["Regulación emocional", "Autonomía diaria"],
    customSymptoms: "Se distrae con estímulos del aula y requiere recordatorios frecuentes.",
    mood: "Regulado",
    attentionLevel: "Intermitente",
    communication: "Verbal funcional",
    socialInteraction: "Participa mejor con instrucciones cortas y tareas por pasos.",
    sensoryProfile: "Ruido ambiental aumenta inquietud.",
    behavior: "Dificultad para esperar turno en actividades grupales.",
    autismObservations: "No se observan conductas repetitivas predominantes en esta sesión.",
    familyGuidance: "Implementar tabla de refuerzo y pausas breves de movimiento.",
    interventionPlan: "Seguimiento semanal para autorregulación, atención sostenida y coordinación escuela-familia.",
    clinicalNote: "Dificultad para mantener atención; se indicó seguimiento familiar y apoyo escolar.",
  },
};

const todayIso = "2026-06-07";
const maxRescheduleIso = "2026-06-14";
const rescheduleTimeOptions = ["09:00", "10:30", "13:00", "14:30", "16:00"];

const initialRescheduleRequests = [
  {
    id: "RS-2026-018",
    appointmentId: "NB-2026-K4L17",
    patient: "Lucía Pérez",
    guardian: "Daniela Pérez",
    specialist: "Licda. Luandra Palmero",
    service: "Terapia del habla",
    currentSlot: "Jueves, 11 de junio • 10:30 AM",
    requestedDate: "2026-06-13",
    requestedTime: "10:30",
    reason: "La familia solo puede asistir el sábado por una actividad escolar.",
    status: "Pendiente",
    submittedBy: "Especialista",
  },
];

const defaultProfessionalProfile = {
  fullName: "Licda. Carmen Santos",
  specialty: "Psicóloga infantil",
  license: "CODOPSI-28471",
  email: "carmen.santos@neurobaby.com",
  phone: "809-466-6238",
  room: "Consulta 302",
  experience: "9 años",
  bio: "Especialista en evaluación conductual, orientación familiar y seguimiento emocional infantil.",
};

const initialClinicServices = [
  {
    id: "svc-psychology",
    name: "Psicología pediátrica",
    category: "Evaluación",
    duration: 60,
    price: 2500,
    deposit: 1500,
    active: true,
    onlineBooking: true,
    description: "Evaluación emocional y conductual para niños y adolescentes.",
  },
  {
    id: "svc-speech",
    name: "Terapia del habla",
    category: "Terapia",
    duration: 45,
    price: 2200,
    deposit: 1200,
    active: true,
    onlineBooking: true,
    description: "Sesiones para lenguaje, pronunciación y comunicación funcional.",
  },
  {
    id: "svc-family",
    name: "Terapia familiar",
    category: "Acompañamiento",
    duration: 60,
    price: 2800,
    deposit: 1500,
    active: true,
    onlineBooking: false,
    description: "Orientación familiar para rutinas, límites y apoyo emocional.",
  },
  {
    id: "svc-behavior",
    name: "Evaluación conductual",
    category: "Diagnóstico",
    duration: 90,
    price: 3500,
    deposit: 2000,
    active: true,
    onlineBooking: true,
    description: "Observación clínica, entrevista familiar y plan inicial.",
  },
];

const initialServiceOffers = [
  {
    id: "off-siblings",
    title: "Descuento hermanos",
    code: "HERMANOS10",
    service: "Terapia familiar",
    discountType: "Porcentaje",
    discountValue: 10,
    validUntil: "2026-06-30",
    active: true,
  },
  {
    id: "off-intake",
    title: "Primera evaluación",
    code: "EVAL500",
    service: "Evaluación conductual",
    discountType: "Monto fijo",
    discountValue: 500,
    validUntil: "2026-06-20",
    active: true,
  },
];

const initialInventoryItems = [
  { id: "inv-ados", name: "Protocolos ADOS-2", category: "Pruebas clínicas", stock: 8, minStock: 4, unitCost: 4200, movement: "Uso mensual", status: "OK" },
  { id: "inv-speech", name: "Tarjetas de lenguaje", category: "Terapia", stock: 18, minStock: 10, unitCost: 850, movement: "Entrada reciente", status: "OK" },
  { id: "inv-paper", name: "Formularios de evaluación", category: "Papelería", stock: 42, minStock: 60, unitCost: 18, movement: "Bajo stock", status: "Bajo" },
  { id: "inv-sensory", name: "Kits sensoriales", category: "Estimulación", stock: 5, minStock: 6, unitCost: 2300, movement: "Reposición sugerida", status: "Crítico" },
  { id: "inv-clean", name: "Consumibles sanitarios", category: "Operación", stock: 26, minStock: 12, unitCost: 320, movement: "Estable", status: "OK" },
];

const initialExpenses = [
  { id: "exp-rent", category: "Alquiler", description: "Consultorios y servicios", amount: 42000, date: "2026-06-01" },
  { id: "exp-payroll", category: "Nómina", description: "Equipo clínico y recepción", amount: 88000, date: "2026-06-03" },
  { id: "exp-materials", category: "Materiales", description: "Pruebas y papelería clínica", amount: 14750, date: "2026-06-05" },
];

const initialDgiiReports = [
  { id: "DGII-2026-001", mode: "provider", status: "Borrador", appointmentId: "NB-2026-A8X92", fiscalType: "e-CF 32", amount: 1500, tax: 0, createdAt: "2026-06-07" },
];

const notificationSeeds = [
  { id: "ntf-pay-001", role: "admin", title: "Pago recibido", text: "María Torres cargó depósito para Evaluación conductual.", type: "payment", unread: true, time: "Ahora" },
  { id: "ntf-rs-001", role: "admin", title: "Reprogramación pendiente", text: "Hay una solicitud de Terapia del habla esperando aprobación.", type: "schedule", unread: true, time: "Hace 10 min" },
  { id: "ntf-sp-001", role: "specialist", title: "Sesión lista", text: "Mateo Torres aparece confirmado en tu agenda clínica.", type: "appointment", unread: true, time: "Hoy" },
];

const weekdayOptions = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

const initialSpecialistSchedules = [
  {
    id: "sp-carmen",
    name: "Licda. Carmen Santos",
    specialty: "Psicología pediátrica",
    room: "Consulta 302",
    days: [
      { day: "Lunes", active: true, start: "09:00", end: "13:00", breakStart: "13:00", breakEnd: "14:00" },
      { day: "Martes", active: true, start: "10:00", end: "17:00", breakStart: "13:00", breakEnd: "14:00" },
      { day: "Miércoles", active: true, start: "09:00", end: "15:00", breakStart: "12:30", breakEnd: "13:30" },
      { day: "Jueves", active: true, start: "09:00", end: "16:00", breakStart: "13:00", breakEnd: "14:00" },
      { day: "Viernes", active: true, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Sábado", active: false, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
    ],
  },
  {
    id: "sp-luandra",
    name: "Licda. Luandra Palmero",
    specialty: "Terapia del habla",
    room: "Consulta 105",
    days: [
      { day: "Lunes", active: true, start: "08:30", end: "12:30", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Martes", active: false, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Miércoles", active: true, start: "14:00", end: "18:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Jueves", active: true, start: "09:00", end: "15:00", breakStart: "12:00", breakEnd: "13:00" },
      { day: "Viernes", active: true, start: "10:00", end: "16:00", breakStart: "13:00", breakEnd: "14:00" },
      { day: "Sábado", active: true, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
    ],
  },
  {
    id: "sp-vielka",
    name: "Dra. Vielka Santiago",
    specialty: "Neurodesarrollo",
    room: "Consulta 204",
    days: [
      { day: "Lunes", active: false, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Martes", active: true, start: "09:00", end: "14:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Miércoles", active: true, start: "09:00", end: "14:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Jueves", active: false, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Viernes", active: true, start: "08:00", end: "12:00", breakStart: "00:00", breakEnd: "00:00" },
      { day: "Sábado", active: false, start: "09:00", end: "13:00", breakStart: "00:00", breakEnd: "00:00" },
    ],
  },
];

const weekDays = [
  { day: "LUN", date: "21" },
  { day: "MAR", date: "22" },
  { day: "MIE", date: "23" },
  { day: "JUE", date: "24", active: true },
  { day: "VIE", date: "25" },
  { day: "SAB", date: "26", muted: true },
  { day: "DOM", date: "27", muted: true },
];

const calendarCells = Array.from({ length: 35 }, (_, index) => {
  const day = index - 1;
  const events = {
    1: [{ label: "Psicología", time: "09:00 AM", color: "bg-blue-100 border-neuro-blue" }],
    3: [
      { label: "Habla - Mateo", time: "10:30 AM", color: "bg-emerald-100 border-emerald-500" },
      { label: "OT - Arlo K.", time: "02:00 PM", color: "bg-yellow-100 border-yellow-500" },
    ],
    9: [{ label: "Psicología", time: "11:00 AM", color: "bg-blue-100 border-neuro-blue" }],
  }[day];

  return {
    day: day <= 0 ? 30 + day : day,
    muted: day <= 0 || day > 31,
    events: events || [],
  };
});

const moneyToNumber = (value) => Number(String(value).replace(/[^\d.-]/g, "")) || 0;
const formatMoney = (value) => `RD$${Number(value || 0).toLocaleString("es-DO")}`;

const isApprovedAppointment = (appointment) =>
  ["Aceptada", "Aprobada", "confirmed", "completed"].includes(appointment.status) &&
  /recibido|verificado|validado|confirmado/i.test(appointment.paymentStatus || "");

const adminDataAdapter = {
  getAppointments: (appointments) => Promise.resolve(appointments),
  updateAppointmentStatus: (appointments, id, status, note = "") =>
    Promise.resolve(appointments.map((item) => (item.id === id ? { ...item, status, reviewNote: note } : item))),
  getInventoryItems: (items) => Promise.resolve(items),
  createInventoryMovement: (items, movement) =>
    Promise.resolve(items.map((item) => (item.id === movement.itemId ? { ...item, stock: Math.max(0, item.stock + movement.quantity), movement: movement.note } : item))),
  getFinanceSummary: ({ appointments, expenses }) => Promise.resolve(calculateFinanceSummary(appointments, expenses)),
  createExpense: (expenses, payload) => Promise.resolve([{ ...payload, id: `exp-${Date.now()}` }, ...expenses]),
  generateDgiiDraft: (payload) => Promise.resolve({ ...payload, id: `DGII-${Date.now()}`, status: "Listo para enviar" }),
  submitDgiiReport: (report) => Promise.resolve({ ...report, status: "Enviado", receipt: `ACUSE-${Date.now()}` }),
  getNotifications: (items) => Promise.resolve(items),
  markNotificationRead: (items, id) => Promise.resolve(items.map((item) => (item.id === id ? { ...item, unread: false } : item))),
};

function calculateFinanceSummary(appointments, expenses) {
  const approved = appointments.filter(isApprovedAppointment);
  const revenue = approved.reduce((total, appointment) => total + moneyToNumber(appointment.amount), 0);
  const pending = appointments.filter((appointment) => !isApprovedAppointment(appointment)).reduce((total, appointment) => total + moneyToNumber(appointment.amount), 0);
  const expenseTotal = expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0);
  const serviceTotals = approved.reduce((acc, appointment) => {
    acc[appointment.service] = (acc[appointment.service] || 0) + moneyToNumber(appointment.amount);
    return acc;
  }, {});

  return {
    approved,
    revenue,
    pending,
    expenses: expenseTotal,
    net: revenue - expenseTotal,
    serviceTotals,
  };
}

function playRoleSound(role, settings = {}) {
  if (settings.enabled === false) return;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const tone = role === "admin" ? settings.adminTone : settings.specialistTone;
    const tones = {
      operativo: { type: "triangle", sequence: [880, 1174, 1396], gain: 0.05 },
      suave: { type: "sine", sequence: [523, 659, 784], gain: 0.035 },
      campanita: { type: "sine", sequence: [988, 1318, 1760], gain: 0.042 },
      calma: { type: "sine", sequence: [392, 494, 587], gain: 0.03 },
    };
    const selected = tones[tone] || (role === "admin" ? tones.operativo : tones.suave);
    const volume = Math.max(0.08, Math.min(1, (settings.volume ?? 65) / 100));
    const sequence = selected.sequence;
    sequence.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = selected.type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(selected.gain * volume, ctx.currentTime + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.08 + 0.16);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(ctx.currentTime + index * 0.08);
      oscillator.stop(ctx.currentTime + index * 0.08 + 0.18);
    });
  } catch {
    // Browsers may block sound before user interaction; the UI still records the notification.
  }
}

export default function AdminPortal() {
  const [role, setRole] = useState("admin");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [showPassword, setShowPassword] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [appointments, setAppointments] = useState(appointmentRequests);
  const [inventoryItems, setInventoryItems] = useState(initialInventoryItems);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [dgiiReports, setDgiiReports] = useState(initialDgiiReports);
  const [notifications, setNotifications] = useState(notificationSeeds);
  const [soundSettings, setSoundSettings] = useState({
    enabled: true,
    adminTone: "operativo",
    specialistTone: "suave",
    volume: 65,
  });
  const [toasts, setToasts] = useState([]);
  const [rescheduleRequests, setRescheduleRequests] = useState(initialRescheduleRequests);
  const [clinicalRecords, setClinicalRecords] = useState(initialClinicalRecords);
  const [professionalProfile, setProfessionalProfile] = useState(defaultProfessionalProfile);
  const [profileStatuses, setProfileStatuses] = useState({ admin: "Activo", specialist: "Activo" });
  const [recentActivity, setRecentActivity] = useState(activityItems);

  const currentRole = useMemo(() => roles.find((item) => item.id === role) || roles[0], [role]);

  const handleLogin = (event) => {
    event.preventDefault();
    setActiveView(role === "specialist" ? "patients" : "dashboard");
    setIsLoggedIn(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isLoggedIn) {
    return (
      <LoginScreen
        currentRole={currentRole}
        role={role}
      setRole={setRole}
      showPassword={showPassword}
      setShowPassword={setShowPassword}
      onSubmit={handleLogin}
      />
    );
  }

  return (
    <PortalShell
      role={role}
      activeView={activeView}
      setActiveView={setActiveView}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      appointments={appointments}
      setAppointments={setAppointments}
      inventoryItems={inventoryItems}
      setInventoryItems={setInventoryItems}
      expenses={expenses}
      setExpenses={setExpenses}
      dgiiReports={dgiiReports}
      setDgiiReports={setDgiiReports}
      notifications={notifications}
      setNotifications={setNotifications}
      soundSettings={soundSettings}
      setSoundSettings={setSoundSettings}
      toasts={toasts}
      setToasts={setToasts}
      rescheduleRequests={rescheduleRequests}
      setRescheduleRequests={setRescheduleRequests}
      clinicalRecords={clinicalRecords}
      setClinicalRecords={setClinicalRecords}
      professionalProfile={professionalProfile}
      setProfessionalProfile={setProfessionalProfile}
      profileStatuses={profileStatuses}
      setProfileStatuses={setProfileStatuses}
      recentActivity={recentActivity}
      setRecentActivity={setRecentActivity}
      onLogout={() => setIsLoggedIn(false)}
    />
  );
}

function LoginScreen({ currentRole, role, setRole, showPassword, setShowPassword, onSubmit }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f7ff] text-gray-950">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-neuro-blue/15 blur-3xl" />
        <div className="absolute right-0 top-12 h-96 w-96 rounded-full bg-neuro-pink/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-neuro-cyan/16 blur-3xl" />
      </div>

      <section className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="space-y-8">
          <a href="/" className="inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-3 shadow-sm ring-1 ring-neuro-blue/10 backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-lg">
            <img src="/official/neurobaby-logo.webp" alt="Neurobaby" className="h-11 w-11 rounded-2xl object-contain" />
            <span>
              <span className="block text-2xl font-black text-neuro-blue">Neurobaby Admin</span>
              <span className="block text-xs font-black uppercase tracking-wide text-neuro-pink">Psicología y estimulación</span>
            </span>
          </a>

          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neuro-blue/10 bg-white/80 px-4 py-2 text-sm font-black text-neuro-blue shadow-sm backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-neuro-pink" />
              Portal clínico privado
            </div>
            <h1 className="text-balance text-5xl font-black leading-[0.96] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
              Acceso seguro para cuidar cada detalle.
            </h1>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              Un espacio limpio para administrar evaluaciones, revisar sesiones y dar seguimiento con la misma calidez visual de Neurobaby.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["24", "citas hoy"],
              ["98%", "satisfacción"],
              ["4.9", "rating familiar"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.6rem] border border-white/80 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl">
                <p className="text-3xl font-black text-neuro-blue">{value}</p>
                <p className="mt-1 text-sm font-bold text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="relative rounded-[2.2rem] border border-white/80 bg-white/78 p-5 shadow-2xl shadow-neuro-blue/10 backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="absolute -right-6 -top-6 hidden rounded-[1.6rem] bg-neuro-blue px-5 py-4 text-sm font-black text-white shadow-glow lg:block">
            <ShieldCheck className="mb-2 h-5 w-5 text-neuro-yellow" />
            Diseño listo para backend
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-neuro-pink">Bienvenido</p>
              <h2 className="mt-2 text-3xl font-black text-gray-950 sm:text-4xl">Iniciar sesión</h2>
              <p className="mt-2 text-sm font-semibold text-gray-500">Primero diseño visual. Luego conectamos autenticación real.</p>
            </div>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-neuro-blue text-white shadow-glow">
              <Lock className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {roles.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={cx(
                  "group rounded-[1.5rem] border p-4 text-left transition-all duration-300",
                  role === item.id
                    ? "border-neuro-blue bg-blue-50 shadow-lg shadow-neuro-blue/10"
                    : "border-gray-200 bg-gray-50/80 hover:-translate-y-0.5 hover:border-neuro-blue/30 hover:bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-wide text-neuro-blue shadow-sm">{item.eyebrow}</span>
                  <span className={cx("grid h-7 w-7 place-items-center rounded-full border transition", role === item.id ? "border-neuro-blue bg-neuro-blue text-white" : "border-gray-300 text-transparent")}>
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 text-lg font-black text-gray-950">{item.label}</p>
                <p className="mt-1 text-sm font-semibold leading-6 text-gray-500">{item.text}</p>
              </button>
            ))}
          </div>

          <div className="mt-7 rounded-[1.6rem] bg-gradient-to-br from-neuro-blue to-neuro-pink p-4 text-white shadow-glow">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">Entrando como</p>
            <p className="mt-1 text-2xl font-black">{currentRole.label}</p>
          </div>

          <div className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-black text-gray-700">Correo institucional</span>
              <span className="flex min-h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-neuro-blue focus-within:bg-white focus-within:shadow-lg focus-within:shadow-neuro-blue/10">
                <Mail className="h-5 w-5 text-neuro-blue" />
                <input required type="email" defaultValue="admin@neurobaby.com" className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none placeholder:text-gray-400" placeholder="correo@neurobaby.com" />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-black text-gray-700">Contraseña</span>
              <span className="flex min-h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-neuro-blue focus-within:bg-white focus-within:shadow-lg focus-within:shadow-neuro-blue/10">
                <Lock className="h-5 w-5 text-neuro-blue" />
                <input required type={showPassword ? "text" : "password"} defaultValue="neurobaby" className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none placeholder:text-gray-400" placeholder="Tu contraseña" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="rounded-full p-2 text-gray-400 transition hover:bg-white hover:text-neuro-pink" aria-label={showPassword ? "Ocultar contraseña" : "Ver contraseña"}>
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </span>
            </label>
          </div>

          <div className="mt-5 flex flex-col gap-3 text-sm font-bold text-gray-500 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-neuro-blue" />
              Recordarme en este equipo
            </label>
            <button type="button" className="text-left font-black text-neuro-blue transition hover:text-neuro-pink">Olvidé mi acceso</button>
          </div>

          <button type="submit" className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-neuro-blue px-6 text-base font-black text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-neuro-pink hover:shadow-pink">
            Entrar al portal
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <InfoChip icon={ShieldCheck} title="UI segura" text="Componentes preparados para seguridad real." />
            <InfoChip icon={Stethoscope} title="Sin backend aún" text="Login simulado para validar experiencia." />
          </div>
        </form>
      </section>
    </main>
  );
}

function PortalShell({
  role,
  activeView,
  setActiveView,
  sidebarOpen,
  setSidebarOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  darkMode,
  setDarkMode,
  appointments,
  setAppointments,
  inventoryItems,
  setInventoryItems,
  expenses,
  setExpenses,
  dgiiReports,
  setDgiiReports,
  notifications,
  setNotifications,
  soundSettings,
  setSoundSettings,
  toasts,
  setToasts,
  rescheduleRequests,
  setRescheduleRequests,
  clinicalRecords,
  setClinicalRecords,
  professionalProfile,
  setProfessionalProfile,
  profileStatuses,
  setProfileStatuses,
  recentActivity,
  setRecentActivity,
  onLogout,
}) {
  const visibleNav = navItems.filter((item) => role === "admin" || !item.adminOnly);
  const currentUser = role === "admin" ? "Administración clínica" : professionalProfile.fullName;
  const currentSubtitle = role === "admin" ? "Superadmin" : professionalProfile.specialty;
  const currentWorkStatus = profileStatuses[role] || "Activo";

  const pushToast = (message, tone = "success") => {
    const toast = { id: `toast-${Date.now()}`, message, tone };
    setToasts((items) => [toast, ...items].slice(0, 3));
    window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== toast.id));
    }, 3600);
  };

  const pushNotification = (payload) => {
    const notification = {
      id: `ntf-${Date.now()}`,
      role: payload.role || role,
      title: payload.title,
      text: payload.text,
      type: payload.type || "system",
      unread: true,
      time: "Ahora",
    };
    setNotifications((items) => [notification, ...items]);
    playRoleSound(notification.role, soundSettings);
  };

  const updateWorkStatus = (nextStatus) => {
    if (nextStatus === currentWorkStatus) {
      pushToast(`Tu estado ya está en ${nextStatus}.`, "warning");
      return;
    }

    const statusMeta = getProfileStatusMeta(nextStatus);
    const actorName = role === "admin" ? "Administración clínica" : professionalProfile.fullName;
    const statusText = `${actorName} cambió su estado a ${nextStatus.toLowerCase()}.`;

    setProfileStatuses((items) => ({ ...items, [role]: nextStatus }));
    setRecentActivity((items) => [
      {
        name: role === "admin" ? "Admin clínico" : professionalProfile.fullName,
        text: statusText,
        time: "Ahora",
        img: role === "admin" ? "/official/neurobaby-logo.webp" : "/official/carmen-yanet-santos.jpg",
        dot: statusMeta.dot,
      },
      ...items,
    ].slice(0, 6));
    pushNotification({
      role: role === "specialist" ? "admin" : "all",
      title: "Estado actualizado",
      text: statusText,
      type: "status",
    });
    pushToast(`Estado actualizado: ${nextStatus}.`);
  };

  const submitRescheduleRequest = (request) => {
    setRescheduleRequests((items) => [
      {
        ...request,
        id: `RS-2026-${String(items.length + 19).padStart(3, "0")}`,
        status: "Pendiente",
        submittedBy: "Especialista",
      },
      ...items,
    ]);
    pushNotification({
      role: "admin",
      title: "Reprogramación solicitada",
      text: `${request.patient} necesita mover ${request.service}.`,
      type: "schedule",
    });
    pushToast("Solicitud enviada a administración.");
  };

  const updateRescheduleRequest = (id, status, adminNote = "") => {
    setRescheduleRequests((items) =>
      items.map((item) => (item.id === id ? { ...item, status, adminNote } : item)),
    );
    pushNotification({
      role: "specialist",
      title: `Reprogramación ${status.toLowerCase()}`,
      text: adminNote || "Administración revisó la solicitud.",
      type: "schedule",
    });
    pushToast(`Reprogramación ${status.toLowerCase()}.`);
  };

  const reviewAppointment = async (appointmentId, status, note = "") => {
    const updated = await adminDataAdapter.updateAppointmentStatus(appointments, appointmentId, status, note);
    setAppointments(updated);
    const appointment = updated.find((item) => item.id === appointmentId);
    pushNotification({
      role: status === "Aceptada" ? "specialist" : "admin",
      title: `Cita ${status.toLowerCase()}`,
      text: `${appointment?.child || "Paciente"} • ${appointment?.service || "Servicio"}`,
      type: status === "Aceptada" ? "appointment" : "warning",
    });
    pushToast(status === "Aceptada" ? "Cita aceptada y finanzas actualizadas." : "Cita declinada con razón registrada.", status === "Aceptada" ? "success" : "warning");
  };

  const markNotificationRead = async (id) => {
    const updated = await adminDataAdapter.markNotificationRead(notifications, id);
    setNotifications(updated);
  };

  const markAllNotificationsRead = () => {
    setNotifications((items) => items.map((item) => ({ ...item, unread: false })));
    pushToast("Notificaciones marcadas como leídas.");
  };

  return (
    <main className={cx("admin-portal min-h-screen text-gray-950 transition-colors duration-500", darkMode ? "admin-dark bg-[#071424]" : "bg-[#f6f8ff]")}>
      <div className="lg:hidden">
        <div className="sticky top-0 z-40 flex items-center justify-between border-b border-neuro-blue/10 bg-white/88 px-4 py-3 shadow-sm backdrop-blur-xl">
          <button type="button" onClick={() => setSidebarOpen(true)} className="inline-flex items-center gap-3 text-left" aria-label="Abrir menú administrativo">
            <img src="/official/neurobaby-logo.webp" alt="Neurobaby" className="h-10 w-10 rounded-2xl object-contain" />
            <span className="text-xl font-black text-neuro-blue">Neurobaby Admin</span>
          </button>
        </div>
      </div>

      <Sidebar
        role={role}
        activeView={activeView}
        setActiveView={setActiveView}
        visibleNav={visibleNav}
        currentUser={currentUser}
        currentSubtitle={currentSubtitle}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        onLogout={onLogout}
      />

      <section className={cx("transition-all duration-300", sidebarCollapsed ? "lg:pl-24" : "lg:pl-72")}>
        <div className={cx("mx-auto flex min-h-screen max-w-[1320px] flex-col px-4 sm:px-6 lg:px-8", activeView === "settings" ? "py-3 lg:py-4" : "py-6 lg:py-8")}>
          <TopBar
            role={role}
            currentUser={currentUser}
            notifications={notifications}
            workStatus={currentWorkStatus}
            onWorkStatusChange={updateWorkStatus}
            onMarkRead={markNotificationRead}
            onMarkAllRead={markAllNotificationsRead}
            onTestSound={() => {
              playRoleSound(role, soundSettings);
              pushToast(soundSettings.enabled ? "Sonido personalizado reproducido." : "Las alertas de sonido están desactivadas.", soundSettings.enabled ? "success" : "warning");
            }}
            soundSettings={soundSettings}
          />
          <div className={cx("flex-1", activeView === "settings" ? "mt-2" : "mt-8")}>
            {activeView === "dashboard" && (
              <DashboardView
                role={role}
                professionalProfile={professionalProfile}
                workStatus={currentWorkStatus}
                recentActivity={recentActivity}
                darkMode={darkMode}
                rescheduleRequests={rescheduleRequests}
                onSubmitReschedule={submitRescheduleRequest}
                clinicalRecords={clinicalRecords}
                setClinicalRecords={setClinicalRecords}
              />
            )}
            {activeView === "appointments" && (
              <AppointmentsView
                appointments={appointments}
                onReviewAppointment={reviewAppointment}
                rescheduleRequests={rescheduleRequests}
                onUpdateRescheduleRequest={updateRescheduleRequest}
              />
            )}
            {activeView === "clinicManagement" && <ClinicManagementView />}
            {activeView === "inventory" && (
              <InventoryView
                appointments={appointments}
                inventoryItems={inventoryItems}
                setInventoryItems={setInventoryItems}
                expenses={expenses}
                setExpenses={setExpenses}
                dgiiReports={dgiiReports}
                setDgiiReports={setDgiiReports}
                pushToast={pushToast}
                pushNotification={pushNotification}
              />
            )}
            {activeView === "calendar" && <CalendarView role={role} professionalProfile={professionalProfile} />}
            {activeView === "patients" && (
              <PatientView
                role={role}
                professionalProfile={professionalProfile}
                workStatus={currentWorkStatus}
                rescheduleRequests={rescheduleRequests}
                onSubmitReschedule={submitRescheduleRequest}
                clinicalOnly
                clinicalRecords={clinicalRecords}
                setClinicalRecords={setClinicalRecords}
              />
            )}
            {activeView === "analytics" && <AnalyticsView />}
            {activeView === "registration" && <RegistrationView />}
            {activeView === "settings" && (
              <SettingsView
                role={role}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                soundSettings={soundSettings}
                setSoundSettings={setSoundSettings}
                professionalProfile={professionalProfile}
                setProfessionalProfile={setProfessionalProfile}
              />
            )}
          </div>
          <AdminFooter />
        </div>
      </section>
      <ToastStack toasts={toasts} />
    </main>
  );
}

function Sidebar({ role, activeView, setActiveView, visibleNav, currentUser, currentSubtitle, sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed, onLogout }) {
  const handleNav = (id) => {
    setActiveView(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className={cx("fixed inset-0 z-40 bg-neuro-navy/20 backdrop-blur-sm transition lg:hidden", sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0")} onClick={() => setSidebarOpen(false)} />
      <aside
        className={cx(
          "fixed inset-y-0 left-0 z-50 flex flex-col overflow-hidden border-r border-neuro-blue/10 bg-white/86 px-5 py-6 shadow-2xl shadow-neuro-blue/10 backdrop-blur-2xl transition-all duration-300 lg:translate-x-0",
          sidebarCollapsed ? "lg:w-24 lg:px-3" : "w-72",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className={cx("flex items-center gap-3", sidebarCollapsed ? "lg:justify-center" : "justify-between")}>
          <button
            type="button"
            onClick={() => {
              setSidebarCollapsed(false);
              setSidebarOpen(true);
            }}
            className={cx("group flex min-w-0 items-center text-left", sidebarCollapsed ? "lg:justify-center" : "gap-3")}
            aria-label="Abrir menú administrativo"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neuro-blue/10 transition-transform group-hover:scale-105">
              <img src="/official/neurobaby-logo.webp" alt="" className="h-10 w-10 object-contain" />
            </span>
            <span className={cx("min-w-0", sidebarCollapsed ? "lg:hidden" : "")}>
              <span className="block truncate text-2xl font-black leading-none text-neuro-blue">Neurobaby</span>
              <span className="mt-1 block truncate text-xs font-black uppercase tracking-wide text-neuro-pink">Admin clínico</span>
            </span>
          </button>
          <button type="button" onClick={() => setSidebarOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl bg-gray-100 text-gray-600 lg:hidden" aria-label="Cerrar menu admin">
            <X className="h-5 w-5" />
          </button>
          {!sidebarCollapsed && (
            <button type="button" onClick={() => setSidebarCollapsed(true)} className="hidden h-10 w-10 place-items-center rounded-xl bg-blue-50 text-neuro-blue transition hover:bg-neuro-blue hover:text-white lg:grid" aria-label="Cerrar menú y mostrar iconos">
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="mt-10 space-y-2">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={cx(
                  "group flex w-full items-center rounded-2xl px-4 py-3.5 text-left text-sm font-bold transition-all duration-300",
                  sidebarCollapsed ? "lg:justify-center lg:px-0" : "gap-4",
                  active ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25" : "text-gray-600 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-neuro-blue",
                )}
                title={item.label}
              >
                <Icon className="h-5 w-5" />
                <span className={cx(sidebarCollapsed ? "lg:hidden" : "")}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button type="button" onClick={() => handleNav("registration")} className={cx("mt-auto inline-flex min-h-14 items-center justify-center rounded-2xl bg-neuro-blue px-5 text-base font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-neuro-pink", sidebarCollapsed ? "lg:px-0" : "gap-3")}>
          <Plus className="h-5 w-5" />
          <span className={cx(sidebarCollapsed ? "lg:hidden" : "")}>Nuevo registro</span>
        </button>

        <div className="mt-7 border-t border-gray-200 pt-5">
          <div className={cx("mb-5 flex items-center gap-3 rounded-2xl bg-blue-50 p-3", sidebarCollapsed ? "lg:justify-center" : "")}>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-400 text-sm font-black text-white">{role === "admin" ? "CA" : "CS"}</span>
            <span className={cx(sidebarCollapsed ? "lg:hidden" : "")}>
              <span className="block text-sm font-black text-gray-900">{currentUser}</span>
              <span className="block text-xs font-semibold text-gray-500">{currentSubtitle}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleNav("settings")}
            className={cx(
              "flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-bold transition hover:bg-gray-100",
              sidebarCollapsed ? "lg:justify-center lg:px-0" : "gap-3",
              activeView === "settings" ? "bg-blue-50 text-neuro-blue" : "text-gray-600",
            )}
            title="Configuración"
          >
            <Settings className="h-5 w-5" />
            <span className={cx(sidebarCollapsed ? "lg:hidden" : "")}>Configuración</span>
          </button>
          <button type="button" onClick={onLogout} className={cx("mt-1 flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-gray-100 hover:text-neuro-pink", sidebarCollapsed ? "lg:justify-center lg:px-0" : "gap-3")} title="Salir">
            <LogOut className="h-5 w-5" />
            <span className={cx(sidebarCollapsed ? "lg:hidden" : "")}>Salir</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function TopBar({
  role,
  currentUser,
  notifications = [],
  workStatus = "Activo",
  onWorkStatusChange = () => {},
  onMarkRead = () => {},
  onMarkAllRead = () => {},
  onTestSound = () => {},
  soundSettings = {},
}) {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const visibleNotifications = notifications.filter((item) => item.role === role || item.role === "all" || role === "admin");
  const unreadCount = visibleNotifications.filter((item) => item.unread).length;
  const activeStatus = getProfileStatusMeta(workStatus);

  return (
    <header className="relative z-[100] isolate flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative max-w-2xl flex-1">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
        <input
          type="search"
          placeholder="Buscar pacientes, expedientes o fechas..."
          className="min-h-14 w-full rounded-full border border-transparent bg-white/74 pl-14 pr-5 text-sm font-semibold shadow-sm outline-none backdrop-blur-xl transition focus:border-neuro-blue/30 focus:bg-white focus:shadow-lg"
        />
      </div>

      <div className="relative z-[110] flex items-center justify-between gap-3 rounded-[1.5rem] bg-white/74 px-4 py-3 shadow-sm backdrop-blur-xl lg:bg-transparent lg:shadow-none">
        <div className="relative z-[120]">
        <button
          type="button"
          onClick={() => {
            setNotificationOpen((value) => !value);
            setProfileOpen(false);
          }}
          className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-gray-700 shadow-sm transition hover:text-neuro-pink hover:shadow-md"
          aria-label="Notificaciones"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pulse place-items-center rounded-full bg-neuro-pink px-1 text-[0.65rem] font-black text-white">
              {unreadCount}
            </span>
          )}
        </button>
        {notificationOpen && (
          <div className="absolute right-0 top-14 z-[300] w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-[1.8rem] border border-gray-200 bg-white p-3 shadow-2xl shadow-neuro-blue/30 ring-1 ring-neuro-blue/10">
            <div className="rounded-[1.4rem] bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-neuro-pink">Centro de alertas</p>
                  <h3 className="mt-1 text-xl font-black text-neuro-blue">Notificaciones</h3>
                  <p className="text-xs font-semibold text-gray-500">{unreadCount} pendientes para {role === "admin" ? "administración" : "especialista"}</p>
                </div>
                <button type="button" onClick={onTestSound} className={cx("rounded-full px-3 py-2 text-xs font-black transition", soundSettings.enabled === false ? "bg-gray-100 text-gray-500 hover:bg-gray-200" : "bg-blue-100 text-neuro-blue hover:bg-neuro-blue hover:text-white")}>
                  {soundSettings.enabled === false ? "Sin sonido" : "Probar sonido"}
                </button>
              </div>
              <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
                {visibleNotifications.length === 0 ? (
                  <div className="rounded-2xl bg-white p-4 text-sm font-bold text-gray-500">Todo tranquilo por ahora.</div>
                ) : (
                  visibleNotifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onMarkRead(item.id)}
                      className={cx(
                        "w-full rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md",
                        item.unread ? "border-neuro-blue/20 bg-white text-gray-950" : "border-gray-200 bg-gray-50 text-gray-600",
                      )}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-black">{item.title}</span>
                        <span className={cx("h-2.5 w-2.5 rounded-full", item.unread ? "bg-neuro-pink" : "bg-gray-300")} />
                      </span>
                      <span className="mt-1 block text-sm font-semibold leading-5">{item.text}</span>
                      <span className="mt-2 inline-flex rounded-full bg-blue-50 px-2 py-1 text-[0.65rem] font-black uppercase tracking-wide text-neuro-blue">{item.time}</span>
                    </button>
                  ))
                )}
              </div>
              <button type="button" onClick={onMarkAllRead} className="mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-2xl bg-neuro-blue text-sm font-black text-white shadow-glow transition hover:bg-neuro-pink">
                Marcar todo como leído
              </button>
            </div>
          </div>
        )}
        </div>
        <div className="h-10 w-px bg-gray-200" />
        <div className="text-right">
          <p className="text-sm font-black text-gray-900">7 Jun, 2026</p>
          <p className="text-xs font-semibold text-gray-500">Domingo</p>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((value) => !value);
              setNotificationOpen(false);
            }}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-neuro-blue text-sm font-black text-white ring-4 ring-white transition hover:scale-105 hover:bg-neuro-pink"
            aria-label="Cambiar estado del perfil"
            title={`Estado: ${workStatus}`}
          >
            {role === "admin" ? "CA" : currentUser.split(" ").slice(0, 2).map((part) => part[0]).join("")}
            <span className={cx("absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white", activeStatus.dot)} />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-14 z-[150] w-64 overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-2 shadow-2xl shadow-neuro-blue/20">
              <div className="px-3 py-2">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-pink">Estado del perfil</p>
                <p className="mt-1 text-sm font-bold text-gray-500">Ahora: {workStatus}</p>
              </div>
              <div className="grid gap-1">
                {profileStatusOptions.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => {
                      onWorkStatusChange(option.label);
                      setProfileOpen(false);
                    }}
                    className={cx(
                      "flex min-h-12 items-center gap-3 rounded-2xl px-3 text-left transition hover:bg-blue-50",
                      workStatus === option.label ? "bg-blue-50 text-neuro-blue" : "text-gray-700",
                    )}
                  >
                    <span className={cx("h-3 w-3 rounded-full", option.dot)} />
                    <span>
                      <span className="block text-sm font-black">{option.label}</span>
                      <span className="block text-xs font-semibold text-gray-500">{option.text}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function DashboardView({ role, professionalProfile, workStatus = "Activo", recentActivity = activityItems, darkMode = false, rescheduleRequests, onSubmitReschedule, clinicalRecords, setClinicalRecords }) {
  if (role === "specialist") {
    return (
      <SpecialistDashboard
        professionalProfile={professionalProfile}
        workStatus={workStatus}
        rescheduleRequests={rescheduleRequests}
        onSubmitReschedule={onSubmitReschedule}
        clinicalRecords={clinicalRecords}
        setClinicalRecords={setClinicalRecords}
      />
    );
  }

  return (
    <div className="space-y-8">
      <SectionTitle title="Panel de control" text="Vista rápida de la operación diaria de Neurobaby." />

      <div className="grid gap-5 md:grid-cols-3">
        {todayCards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className={cx(
          "rounded-[1.8rem] border p-5 shadow-xl sm:p-7",
          darkMode ? "border-white/10 bg-[#081b2f] shadow-black/20" : "border-white/80 bg-white/80 shadow-neuro-blue/5 backdrop-blur-xl",
        )}>
          <div className="flex items-center justify-between gap-4">
            <h3 className={cx("text-xl font-black", darkMode ? "text-sky-300" : "text-neuro-blue")}>Agenda semanal</h3>
            <div className="flex items-center gap-2">
              <button type="button" className={cx("grid h-9 w-9 place-items-center rounded-full transition", darkMode ? "bg-[#0e2740] text-slate-200 hover:bg-sky-500 hover:text-white" : "bg-gray-100 hover:bg-neuro-blue hover:text-white")} aria-label="Semana anterior"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" className={cx("grid h-9 w-9 place-items-center rounded-full transition", darkMode ? "bg-[#0e2740] text-slate-200 hover:bg-sky-500 hover:text-white" : "bg-gray-100 hover:bg-neuro-blue hover:text-white")} aria-label="Semana siguiente"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-7 gap-2 text-center">
            {weekDays.map((item) => (
              <div
                key={item.day}
                className={cx(
                  "rounded-xl px-2 py-3",
                  item.active
                    ? "bg-blue-100 text-neuro-blue"
                    : item.muted
                      ? darkMode ? "text-slate-500" : "text-gray-400"
                      : darkMode ? "text-blue-50" : "text-gray-800",
                )}
              >
                <p className="text-[0.68rem] font-black uppercase tracking-wide">{item.day}</p>
                <p className="mt-1 text-lg font-black">{item.date}</p>
              </div>
            ))}
          </div>

          <div className={cx("mt-7 border-t pt-5", darkMode ? "border-white/10" : "border-gray-200")}>
            {scheduleItems.map((item) => (
              <div key={item.time} className="grid grid-cols-[70px_1fr] items-center gap-4 py-3">
                <p className={cx("text-right text-sm font-bold", darkMode ? "text-slate-300" : "text-gray-500")}>{item.time}</p>
                <div className={cx(
                  "rounded-2xl border-l-4 px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-lg",
                  darkMode
                    ? item.title === "Terapia del habla"
                      ? "border-emerald-400 bg-[#0b2e2a]"
                      : item.title === "Consulta familiar"
                        ? "border-slate-500 bg-[#0b1728]"
                        : "border-sky-500 bg-[#09233a]"
                    : item.color,
                )}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className={cx("text-base font-black", darkMode ? "text-white" : "text-gray-950")}>{item.title}</p>
                      <p className={cx("mt-1 text-sm font-semibold", darkMode ? "text-slate-300" : "text-gray-600")}>{item.detail}</p>
                    </div>
                    <span className={cx("w-max rounded-xl px-3 py-1 text-xs font-black shadow-sm", darkMode ? "bg-[#1d334a] text-blue-50" : "bg-white/90 text-gray-700")}>{item.room}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <ActivityPanel items={recentActivity} darkMode={darkMode} />
          <ClinicPerformance darkMode={darkMode} />
        </aside>
      </div>
    </div>
  );
}

function AppointmentsView({ appointments = appointmentRequests, onReviewAppointment = () => {}, rescheduleRequests = [], onUpdateRescheduleRequest = () => {} }) {
  const [selectedId, setSelectedId] = useState(appointmentRequests[0].id);
  const [reviewAction, setReviewAction] = useState("accept");
  const [reason, setReason] = useState("");
  const [captureOpen, setCaptureOpen] = useState(false);
  const [rescheduleDecision, setRescheduleDecision] = useState("Aprobada");
  const [rescheduleNote, setRescheduleNote] = useState("");

  const selectedAppointment = appointments.find((appointment) => appointment.id === selectedId) || appointments[0];
  const pendingCount = appointments.filter((appointment) => appointment.status === "Pendiente" || appointment.status === "En espera").length;
  const confirmedCount = appointments.filter((appointment) => appointment.status === "Aceptada").length;
  const declinedCount = appointments.filter((appointment) => appointment.status === "Declinada").length;
  const pendingRescheduleCount = rescheduleRequests.filter((request) => request.status === "Pendiente").length;
  const declineNeedsReason = reviewAction === "decline" && reason.trim().length < 4;
  const rescheduleNeedsReason = rescheduleDecision === "Declinada" && rescheduleNote.trim().length < 4;

  const updateAppointment = () => {
    if (declineNeedsReason) return;

    onReviewAppointment(
      selectedAppointment.id,
      reviewAction === "accept" ? "Aceptada" : "Declinada",
      reason.trim() || (reviewAction === "accept" ? "Pago verificado y cita aceptada." : ""),
    );
    setReason("");
  };

  const updateReschedule = (request) => {
    if (rescheduleNeedsReason) return;
    onUpdateRescheduleRequest(
      request.id,
      rescheduleDecision,
      rescheduleNote.trim() || (rescheduleDecision === "Aprobada" ? "Reprogramación aprobada por administración." : ""),
    );
    setRescheduleNote("");
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        title="Citas y pagos"
        text="Revisa solicitudes, comprueba capturas de depósito y confirma o declina cada cita con una razón clara."
      />

      <div className="grid gap-4 md:grid-cols-4">
        <ReviewStat icon={CalendarCheck} label="Por revisar" value={pendingCount} tone="blue" />
        <ReviewStat icon={Check} label="Aceptadas" value={confirmedCount} tone="green" />
        <ReviewStat icon={Ban} label="Declinadas" value={declinedCount} tone="pink" />
        <ReviewStat icon={Clock3} label="Reprogramación" value={pendingRescheduleCount} tone="yellow" />
      </div>

      <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-black text-neuro-blue">Solicitudes de reprogramación</h2>
            <p className="text-sm font-semibold text-gray-500">Las solicitudes del especialista quedan en espera hasta que administración las apruebe.</p>
          </div>
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-xs font-black text-yellow-700">
            <Clock3 className="h-4 w-4" />
            Máximo 7 días
          </span>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] xl:items-stretch">
          <div className="rounded-[1.55rem] border border-blue-100 bg-white/72 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-gray-950">Cambios de agenda</h3>
                <p className="text-sm font-semibold text-gray-500">Revisa la fecha solicitada y responde desde el mismo panel.</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-neuro-blue shadow-sm">
                {rescheduleRequests.length} solicitud{rescheduleRequests.length === 1 ? "" : "es"}
              </span>
            </div>

            <div className="mt-4 max-h-[560px] space-y-4 overflow-y-auto pr-2">
              {rescheduleRequests.length === 0 ? (
                <div className="rounded-[1.4rem] border border-dashed border-gray-300 bg-gray-50 p-6 text-sm font-bold text-gray-500">
                  No hay solicitudes de reprogramación por ahora.
                </div>
              ) : (
                rescheduleRequests.map((request) => (
                  <div key={request.id} className="rounded-[1.35rem] border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-[0.68rem] font-black text-neuro-blue">{request.id}</span>
                          <StatusBadge status={request.status} />
                        </div>
                        <h3 className="mt-3 text-xl font-black leading-tight text-gray-950">{request.patient}</h3>
                        <p className="mt-1 text-sm font-bold leading-5 text-gray-500">{request.service} • {request.specialist}</p>
                      </div>
                      <span className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-black text-neuro-blue shadow-sm">{request.submittedBy}</span>
                    </div>

                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      {[
                        ["Actual", request.currentSlot, CalendarDays],
                        ["Solicitado", `${request.requestedDate} • ${request.requestedTime}`, Clock3],
                      ].map(([label, value, Icon]) => (
                        <div key={label} className="flex gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-neuro-blue">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[0.68rem] font-black uppercase tracking-[0.16em] text-gray-500">{label}</p>
                            <p className="mt-1 text-sm font-black leading-5 text-gray-950">{value}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 rounded-2xl bg-blue-50/80 p-3">
                      <p className="text-[0.68rem] font-black uppercase tracking-[0.16em] text-neuro-blue">Razón del especialista</p>
                      <p className="mt-1 text-sm font-semibold leading-6 text-gray-600">{request.reason}</p>
                    </div>

                    {request.status === "Pendiente" ? (
                      <div className="mt-3 rounded-2xl border border-gray-200 bg-gray-50 p-3">
                        <div className="grid gap-2 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => setRescheduleDecision("Aprobada")}
                            className={cx(
                              "min-h-10 rounded-xl border px-4 text-sm font-black transition",
                              rescheduleDecision === "Aprobada" ? "border-emerald-500 bg-emerald-500 text-white" : "border-gray-200 bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-700",
                            )}
                          >
                            Aprobar
                          </button>
                          <button
                            type="button"
                            onClick={() => setRescheduleDecision("Declinada")}
                            className={cx(
                              "min-h-10 rounded-xl border px-4 text-sm font-black transition",
                              rescheduleDecision === "Declinada" ? "border-neuro-pink bg-neuro-pink text-white" : "border-gray-200 bg-white text-gray-600 hover:bg-pink-50 hover:text-neuro-pink",
                            )}
                          >
                            Declinar
                          </button>
                        </div>
                        <textarea
                          value={rescheduleNote}
                          onChange={(event) => setRescheduleNote(event.target.value)}
                          rows="2"
                          placeholder={rescheduleDecision === "Aprobada" ? "Nota opcional..." : "Razón para declinar..."}
                          className="mt-2 w-full rounded-2xl border border-gray-200 bg-white p-3 text-sm font-semibold outline-none transition focus:border-neuro-blue"
                        />
                        <button
                          type="button"
                          disabled={rescheduleNeedsReason}
                          onClick={() => updateReschedule(request)}
                          className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-5 text-sm font-black text-white shadow-glow transition hover:bg-neuro-pink disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
                        >
                          Guardar decisión
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <p className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
                        Decisión administrativa: {request.status}. {request.adminNote}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <aside className="rounded-[1.55rem] border border-blue-100 bg-gradient-to-br from-white to-blue-50/70 p-4 shadow-lg shadow-neuro-blue/5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-black text-neuro-blue">Solicitudes recientes</h2>
                <p className="text-sm font-semibold text-gray-500">Capturas, pagos y estado de reserva.</p>
              </div>
              <span className="inline-flex w-max items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-neuro-blue shadow-sm">
                <ReceiptText className="h-4 w-4" />
                {appointments.length} registros
              </span>
            </div>

            <div className="mt-5 max-h-[560px] space-y-3 overflow-y-auto pr-2">
              {appointments.map((appointment) => (
                <button
                  key={appointment.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(appointment.id);
                    setReason("");
                    setReviewAction("accept");
                  }}
                  className={cx(
                    "group w-full rounded-[1.35rem] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl",
                    selectedAppointment.id === appointment.id
                      ? "border-neuro-blue bg-blue-50 shadow-lg shadow-neuro-blue/10"
                      : "border-gray-200 bg-white hover:border-neuro-blue/30",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white px-3 py-1 text-[0.68rem] font-black text-neuro-blue shadow-sm">{appointment.id}</span>
                        <StatusBadge status={appointment.status} />
                      </div>
                      <p className="mt-3 text-lg font-black leading-tight text-gray-950">{appointment.child}</p>
                      <p className="mt-1 text-sm font-bold leading-5 text-gray-500">{appointment.service} • {appointment.time}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-black text-gray-900">{appointment.amount}</p>
                      <p className="mt-1 max-w-28 text-xs font-bold leading-4 text-gray-500">{appointment.paymentStatus}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

        <section className="mx-auto w-full max-w-5xl rounded-[1.5rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-neuro-pink">Detalle de cita</p>
              <h2 className="mt-1 text-2xl font-black text-gray-950">{selectedAppointment.child}</h2>
              <p className="mt-1 text-sm font-semibold text-gray-500">{selectedAppointment.guardian} • {selectedAppointment.children} niño{selectedAppointment.children > 1 ? "s" : ""}</p>
            </div>
            <StatusBadge status={selectedAppointment.status} large />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <DetailTile icon={CalendarDays} label="Fecha y hora" value={`${selectedAppointment.date} • ${selectedAppointment.time}`} />
            <DetailTile icon={Stethoscope} label="Servicio" value={selectedAppointment.service} />
            <DetailTile icon={Users} label="Especialista" value={selectedAppointment.specialist} />
            <DetailTile icon={Phone} label="Contacto" value={selectedAppointment.phone} />
          </div>

          <div className="mt-4 rounded-[1.2rem] bg-blue-50/80 p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-blue">Motivo de consulta</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-gray-600">{selectedAppointment.motive}</p>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
            <PaymentCapture appointment={selectedAppointment} onOpen={() => setCaptureOpen(true)} />
            <div className="rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gray-500">Checklist</p>
              {[
                ["Datos completos", true],
                ["Servicio activo", true],
                ["Especialista disponible", true],
                ["Pago visible", selectedAppointment.ready],
              ].map(([label, done]) => (
                <div key={label} className="mt-3 flex items-center justify-between gap-3 text-sm font-bold">
                  <span className="text-gray-600">{label}</span>
                  <span className={cx("grid h-6 w-6 place-items-center rounded-full", done ? "bg-emerald-100 text-emerald-700" : "bg-yellow-100 text-yellow-700")}>
                    {done ? <Check className="h-4 w-4" /> : <Clock3 className="h-4 w-4" />}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-[1.4rem] border border-gray-200 bg-white p-4 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setReviewAction("accept")}
                className={cx(
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-4 text-sm font-black transition",
                  reviewAction === "accept" ? "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700",
                )}
              >
                <CheckCircle2 className="h-5 w-5" />
                Aceptar cita
              </button>
              <button
                type="button"
                onClick={() => setReviewAction("decline")}
                className={cx(
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-4 text-sm font-black transition",
                  reviewAction === "decline" ? "border-neuro-pink bg-neuro-pink text-white shadow-lg shadow-neuro-pink/20" : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-pink-50 hover:text-neuro-pink",
                )}
              >
                <Ban className="h-5 w-5" />
                Declinar cita
              </button>
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-black text-gray-700">
                {reviewAction === "accept" ? "Nota de confirmación" : "Razón para declinar"}
              </span>
              <textarea
                rows="3"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder={reviewAction === "accept" ? "Ej. Pago verificado. Cita confirmada por administración." : "Ej. Captura no legible, monto incompleto o horario no disponible."}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white focus:shadow-lg focus:shadow-neuro-blue/10"
              />
            </label>

            <button
              type="button"
              disabled={declineNeedsReason}
              onClick={updateAppointment}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-5 text-sm font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-neuro-pink disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
            >
              Guardar decisión
              <ArrowRight className="h-5 w-5" />
            </button>

            {selectedAppointment.reviewNote && (
              <p className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
                Última nota: {selectedAppointment.reviewNote}
              </p>
            )}
          </div>
        </section>

      {captureOpen && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1000] grid place-items-center bg-neuro-navy/45 p-4 backdrop-blur-md" onClick={() => setCaptureOpen(false)}>
            <div className="w-full max-w-lg rounded-[2rem] border border-white/80 bg-white p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Captura de pago</p>
                  <h3 className="mt-2 text-2xl font-black text-neuro-blue">{selectedAppointment.bank}</h3>
                </div>
                <button type="button" aria-label="Cerrar captura" onClick={() => setCaptureOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-gray-100 text-gray-600 hover:text-neuro-pink">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <LargeReceipt appointment={selectedAppointment} />
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}

function SpecialistDashboard({ professionalProfile, workStatus = "Activo", rescheduleRequests, onSubmitReschedule, clinicalRecords, setClinicalRecords }) {
  return (
    <div className="space-y-6">
      <SectionTitle title="Panel del especialista" text="Seguimiento clínico, sesiones de hoy y notas listas para revisar." />
      <div className="grid gap-4 md:grid-cols-3">
        <CompactMetricCard title="Sesiones de hoy" value="07" note="3 completadas, 4 pendientes" icon={Stethoscope} tint="bg-blue-100 text-neuro-blue" progress="w-[58%] bg-neuro-blue" trend="+2" />
        <CompactMetricCard title="Notas por cerrar" value="05" note="Antes de finalizar jornada" icon={FileText} tint="bg-yellow-100 text-yellow-700" progress="w-[45%] bg-yellow-400" trend="Hoy" />
        <CompactMetricCard title="Familias activas" value="18" note="6 con plan activo" icon={Users} tint="bg-emerald-100 text-emerald-700" progress="w-[70%] bg-emerald-500" trend="+9%" />
      </div>
      <PatientView
        role="specialist"
        compactHeader
        professionalProfile={professionalProfile}
        workStatus={workStatus}
        rescheduleRequests={rescheduleRequests}
        onSubmitReschedule={onSubmitReschedule}
        clinicalRecords={clinicalRecords}
        setClinicalRecords={setClinicalRecords}
      />
    </div>
  );
}

function PatientView({
  role = "specialist",
  compactHeader = false,
  clinicalOnly = false,
  professionalProfile = defaultProfessionalProfile,
  workStatus = "Activo",
  rescheduleRequests = [],
  onSubmitReschedule = () => {},
  clinicalRecords = initialClinicalRecords,
  setClinicalRecords = () => {},
}) {
  const upcomingSessions = [
    { id: "NB-2026-LEO22", month: "JUN", day: "10", title: "Terapia del habla", meta: "03:30 PM • Dra. Aris", currentSlot: "Miércoles, 10 de junio • 03:30 PM" },
    { id: "NB-2026-LEO05", month: "JUN", day: "12", title: "Apoyo parental", meta: "10:00 AM • Clínica A", currentSlot: "Viernes, 12 de junio • 10:00 AM" },
    { id: "NB-2026-SOF18", month: "JUN", day: "18", title: "Seguimiento emocional", meta: "09:00 AM • Consulta 302", currentSlot: "Jueves, 18 de junio • 09:00 AM" },
    { id: "NB-2026-MAT21", month: "JUN", day: "21", title: "Evaluación conductual", meta: "11:30 AM • Consulta 302", currentSlot: "Domingo, 21 de junio • 11:30 AM" },
  ];
  const doctorVisitPatients = [
    { code: "NB-2026-LEO22", name: "Leo Harrison", age: "6 años", guardian: "Sarah & David Harrison", date: "14 oct 2026", service: "Evaluación de comunicación social", result: "Mejor contacto visual; requiere apoyo al cambiar de tema.", status: "Plan activo" },
    { code: "NB-2026-A8X92", name: "Mateo Torres", age: "7 años", guardian: "María Torres", date: "10 jun 2026", service: "Evaluación conductual", result: "Dificultad para mantener atención; se indicó seguimiento familiar.", status: "Confirmado" },
    { code: "NB-2026-Q9M34", name: "Sofía Núñez", age: "5 años", guardian: "Paola Núñez", date: "08 jun 2026", service: "Orientación para padres", result: "Rutinas de sueño y límites positivos en observación.", status: "Pendiente de nota" },
    { code: "NB-2026-K4L17", name: "Lucía Pérez", age: "8 años", guardian: "Daniela Pérez", date: "28 may 2026", service: "Terapia del habla", result: "Referida a lenguaje por articulación y comprensión auditiva.", status: "Referida" },
  ];
  const doctorAgendaSeed = [
    { id: "NB-2026-A8X92", patient: "Mateo Torres", guardian: "María Torres", service: "Evaluación conductual", date: "Hoy", time: "09:00 AM", reason: "Dificultad para mantener atención en el aula.", status: "Confirmada", range: "today" },
    { id: "NB-2026-LEO22", patient: "Leo Harrison", guardian: "Sarah & David Harrison", service: "Terapia del habla", date: "Hoy", time: "03:30 PM", reason: "Seguimiento de comunicación social y lenguaje funcional.", status: "En consulta", range: "today" },
    { id: "NB-2026-Q9M34", patient: "Sofía Núñez", guardian: "Paola Núñez", service: "Orientación para padres", date: "Jueves 11", time: "02:00 PM", reason: "Rutinas, límites positivos y acompañamiento familiar.", status: "Pendiente", range: "week" },
    { id: "NB-2026-MAT21", patient: "Mateo Torres", guardian: "María Torres", service: "Seguimiento conductual", date: "Viernes 12", time: "11:30 AM", reason: "Revisión de plan escolar y progreso semanal.", status: "Confirmada", range: "week" },
  ];
  const patientClinicalProfiles = {
    "NB-2026-A8X92": { age: "7 años", guardianPhone: "809-466-6238", school: "2do grado", diagnosis: "Atención y conducta en evaluación", communication: "Lenguaje funcional conservado", sensory: "Se distrae con ruido alto", familyGoal: "Mejorar rutina escolar y autorregulación" },
    "NB-2026-LEO22": { age: "6 años, 4 meses", guardianPhone: "+1 (555) 012-3456", school: "1er grado", diagnosis: "Trastorno del espectro autista (Nivel 1)", communication: "Mejor contacto visual, requiere apoyo en turnos conversacionales", sensory: "Sensibilidad auditiva moderada", familyGoal: "Fortalecer comunicación social y flexibilidad" },
    "NB-2026-Q9M34": { age: "5 años", guardianPhone: "809-546-6237", school: "Preprimario", diagnosis: "Acompañamiento emocional familiar", communication: "Responde bien a instrucciones cortas", sensory: "Busca presión profunda cuando está cansada", familyGoal: "Rutina de sueño y límites positivos" },
    "NB-2026-MAT21": { age: "7 años", guardianPhone: "809-466-6238", school: "2do grado", diagnosis: "Seguimiento conductual", communication: "Participa con apoyo visual", sensory: "Necesita pausas motoras", familyGoal: "Sostener avances semanales" },
  };
  const symptomOptions = [
    "Dificultad de atención",
    "Ansiedad de separación",
    "Conductas repetitivas",
    "Sensibilidad auditiva",
    "Sensibilidad táctil",
    "Dificultad de sueño",
    "Baja tolerancia a cambios",
    "Contacto visual reducido",
    "Juego poco flexible",
    "Impulsividad",
  ];
  const autismAreaOptions = [
    "Comunicación social",
    "Interacción con pares",
    "Juego simbólico",
    "Flexibilidad cognitiva",
    "Procesamiento sensorial",
    "Regulación emocional",
    "Lenguaje pragmático",
    "Autonomía diaria",
  ];
  const defaultClinicalForm = {
    symptoms: [],
    autismAreas: [],
    customSymptoms: "",
    mood: "Regulado",
    attentionLevel: "Intermitente",
    communication: "Verbal funcional",
    socialInteraction: "",
    sensoryProfile: "",
    behavior: "",
    autismObservations: "",
    familyGuidance: "",
    interventionPlan: "",
    clinicalNote: "",
  };
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [visitsOpen, setVisitsOpen] = useState(false);
  const [visitSearch, setVisitSearch] = useState("");
  const [agendaRange, setAgendaRange] = useState("today");
  const [doctorAppointments, setDoctorAppointments] = useState(doctorAgendaSeed);
  const [clinicalForms, setClinicalForms] = useState({});
  const [clinicalError, setClinicalError] = useState("");
  const [clinicalFeedback, setClinicalFeedback] = useState("");
  const [selectedHistoryCode, setSelectedHistoryCode] = useState("NB-2026-LEO22");
  const [selectedSession, setSelectedSession] = useState(upcomingSessions[0]);
  const [rescheduleForm, setRescheduleForm] = useState({
    requestedDate: todayIso,
    requestedTime: rescheduleTimeOptions[0],
    reason: "",
  });
  const [rescheduleError, setRescheduleError] = useState("");
  const leoRequest = rescheduleRequests.find((request) => request.patient === "Leo Harrison" && request.status === "Pendiente");
  const activeProfileStatus = getProfileStatusMeta(workStatus);
  const agendaStatusStyles = {
    Pendiente: "bg-yellow-100 text-yellow-800",
    Confirmada: "bg-blue-100 text-neuro-blue",
    "En consulta": "bg-purple-100 text-purple-700",
    Completada: "bg-emerald-100 text-emerald-700",
    "No asistió": "bg-pink-100 text-neuro-pink",
  };
  const appointmentStatusOrder = { "En consulta": 0, Confirmada: 1, Pendiente: 2, "No asistió": 3, Completada: 4 };
  const timeToMinutes = (time) => {
    const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return 0;
    const [, rawHours, rawMinutes, meridiem] = match;
    const hours = Number(rawHours);
    const minutes = Number(rawMinutes);
    const normalizedHours = meridiem.toUpperCase() === "PM" && hours !== 12
      ? hours + 12
      : meridiem.toUpperCase() === "AM" && hours === 12
        ? 0
        : hours;
    return normalizedHours * 60 + minutes;
  };
  const visibleDoctorAppointments = (agendaRange === "today"
    ? doctorAppointments.filter((appointment) => appointment.range === "today")
    : doctorAppointments
  ).slice().sort((a, b) =>
    (appointmentStatusOrder[a.status] ?? 9) - (appointmentStatusOrder[b.status] ?? 9) ||
    timeToMinutes(a.time) - timeToMinutes(b.time),
  );
  const activeConsultation = doctorAppointments.find((appointment) => appointment.status === "En consulta");
  const normalizedVisitSearch = visitSearch.trim().toLowerCase();
  const clinicalHistoryPatients = doctorVisitPatients.map((patient) => {
    const record = clinicalRecords[patient.code];
    return record
      ? {
          ...patient,
          date: record.savedAt,
          service: record.service,
          result: record.clinicalNote || record.interventionPlan || patient.result,
          status: "Completado",
          record,
        }
      : patient;
  });
  const selectedHistoryPatient = clinicalHistoryPatients.find((patient) => patient.code === selectedHistoryCode) || clinicalHistoryPatients[0];
  const selectedHistoryProfile = selectedHistoryPatient ? patientClinicalProfiles[selectedHistoryPatient.code] : null;
  const activeClinicalAppointment = clinicalOnly && selectedHistoryPatient
    ? {
        id: selectedHistoryPatient.code,
        patient: selectedHistoryPatient.name,
        guardian: selectedHistoryPatient.guardian,
        service: selectedHistoryPatient.service,
        date: selectedHistoryPatient.date,
        time: selectedHistoryPatient.record?.appointmentTime?.split("•").pop()?.trim() || "Historial",
        reason: selectedHistoryPatient.result,
        status: selectedHistoryPatient.status,
      }
    : activeConsultation;
  const activePatientProfile = activeClinicalAppointment
    ? (clinicalOnly ? selectedHistoryProfile : patientClinicalProfiles[activeClinicalAppointment.id])
    : null;
  const activeClinicalForm = activeClinicalAppointment
    ? (clinicalForms[activeClinicalAppointment.id] || clinicalRecords[activeClinicalAppointment.id] || defaultClinicalForm)
    : defaultClinicalForm;
  const clinicalFormIsReady = Boolean(
    activeClinicalAppointment &&
    (
      activeClinicalForm.clinicalNote.trim().length >= 8 ||
      activeClinicalForm.customSymptoms.trim().length >= 4 ||
      activeClinicalForm.symptoms.length > 0
    ),
  );
  const filteredVisitPatients = clinicalHistoryPatients.filter((patient) =>
    !normalizedVisitSearch ||
    patient.name.toLowerCase().includes(normalizedVisitSearch) ||
    patient.code.toLowerCase().includes(normalizedVisitSearch),
  );
  const staffProfile = role === "admin"
    ? {
        name: "Administración clínica",
        title: "Panel administrativo",
        meta: "Superadmin • Operación clínica",
        contact: "admin@neurobaby.com",
        image: "/official/neurobaby-logo.webp",
      }
    : {
        name: professionalProfile.fullName,
        title: professionalProfile.specialty,
        meta: `${professionalProfile.room} • ${professionalProfile.experience}`,
        contact: professionalProfile.email,
        image: "/official/carmen-yanet-santos.jpg",
      };

  const updateDoctorAppointmentStatus = (appointmentId, nextStatus) => {
    setDoctorAppointments((items) =>
      items.map((item) => {
        if (item.id === appointmentId) {
          return { ...item, status: nextStatus };
        }

        if (nextStatus === "En consulta" && item.status === "En consulta") {
          return { ...item, status: "Confirmada" };
        }

        return item;
      }),
    );

    if (nextStatus === "En consulta") {
      setClinicalError("");
      setClinicalFeedback("");
    }
  };

  const updateClinicalForm = (field, value) => {
    if (!activeClinicalAppointment) return;

    setClinicalForms((forms) => ({
      ...forms,
      [activeClinicalAppointment.id]: {
        ...(forms[activeClinicalAppointment.id] || clinicalRecords[activeClinicalAppointment.id] || defaultClinicalForm),
        [field]: value,
      },
    }));
    setClinicalError("");
  };

  const toggleClinicalSelection = (field, value) => {
    if (!activeClinicalAppointment) return;

    setClinicalForms((forms) => {
      const currentForm = forms[activeClinicalAppointment.id] || clinicalRecords[activeClinicalAppointment.id] || defaultClinicalForm;
      const currentValues = currentForm[field] || [];
      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...forms,
        [activeClinicalAppointment.id]: {
          ...currentForm,
          [field]: nextValues,
        },
      };
    });
    setClinicalError("");
  };

  const saveClinicalRecord = () => {
    if (!activeClinicalAppointment) return;

    if (!clinicalFormIsReady) {
      setClinicalError("Selecciona al menos un síntoma o escribe una nota clínica de mínimo 8 caracteres.");
      return;
    }

    const profile = activePatientProfile || {};
    const savedRecord = {
      ...activeClinicalForm,
      code: activeClinicalAppointment.id,
      patient: activeClinicalAppointment.patient,
      guardian: activeClinicalAppointment.guardian,
      age: profile.age || activeClinicalForm.age || "Edad no registrada",
      phone: profile.guardianPhone || activeClinicalForm.phone || "Sin teléfono",
      school: profile.school || activeClinicalForm.school || "Sin escuela registrada",
      diagnosis: profile.diagnosis || activeClinicalForm.diagnosis || "En evaluación",
      service: activeClinicalAppointment.service,
      appointmentTime: `${activeClinicalAppointment.date} • ${activeClinicalAppointment.time}`,
      specialist: staffProfile.name,
      savedAt: "Ahora",
    };

    setClinicalRecords((records) => ({
      ...records,
      [activeClinicalAppointment.id]: savedRecord,
    }));
    if (!clinicalOnly) {
      updateDoctorAppointmentStatus(activeClinicalAppointment.id, "Completada");
    }
    setClinicalFeedback(
      clinicalOnly
        ? `Expediente de ${activeClinicalAppointment.patient} actualizado.`
        : `Expediente de ${activeClinicalAppointment.patient} guardado y cita marcada como completada.`,
    );
    setClinicalError("");
  };

  const handleRescheduleSubmit = (event) => {
    event.preventDefault();

    if (rescheduleForm.requestedDate < todayIso || rescheduleForm.requestedDate > maxRescheduleIso) {
      setRescheduleError("La nueva fecha debe estar dentro de los próximos 7 días.");
      return;
    }

    if (rescheduleForm.reason.trim().length < 8) {
      setRescheduleError("Escribe una razón corta para que administración pueda evaluarla.");
      return;
    }

    onSubmitReschedule({
      appointmentId: selectedSession.id,
      patient: "Leo Harrison",
      guardian: "Sarah & David Harrison",
      specialist: professionalProfile.fullName,
      service: selectedSession.title,
      currentSlot: selectedSession.currentSlot,
      requestedDate: rescheduleForm.requestedDate,
      requestedTime: rescheduleForm.requestedTime,
      reason: rescheduleForm.reason.trim(),
    });
    setRescheduleOpen(false);
    setRescheduleError("");
    setRescheduleForm({ requestedDate: todayIso, requestedTime: rescheduleTimeOptions[0], reason: "" });
  };

  return (
    <div className="space-y-6">
      {!compactHeader && (
        <SectionTitle
          title="Expediente del paciente"
          text="Selecciona un paciente, revisa su historial completo y actualiza su seguimiento clínico."
        />
      )}

      {compactHeader ? (
        <div className="max-w-5xl rounded-[1.15rem] border border-blue-100 bg-white px-4 py-3 shadow-lg shadow-neuro-blue/5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-blue-50 p-1 ring-1 ring-neuro-blue/10">
                <img src={staffProfile.image} alt={staffProfile.name} className="h-full w-full rounded-[0.85rem] object-cover" />
                <span className={cx("absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white", activeProfileStatus.dot)} />
              </div>
              <div className="min-w-0">
                <p className="text-[0.68rem] font-black uppercase tracking-[0.18em] text-neuro-pink">
                  {role === "admin" ? "Perfil administrativo" : "Perfil profesional"}
                </p>
                <h2 className="truncate text-xl font-black leading-tight text-gray-950 sm:text-2xl">{staffProfile.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-gray-500">
                  <span>{staffProfile.title}</span>
                  <span className="hidden h-1 w-1 rounded-full bg-gray-300 sm:inline-block" />
                  <span>{staffProfile.meta}</span>
                  <span className="hidden h-1 w-1 rounded-full bg-gray-300 sm:inline-block" />
                  <span className="truncate">{staffProfile.contact}</span>
                </div>
              </div>
            </div>
            <span className={cx("inline-flex w-max items-center gap-2 rounded-full px-3 py-1.5 text-xs font-black shadow-sm", activeProfileStatus.badge)}>
              <span className="h-2 w-2 rounded-full bg-current opacity-70" />
              {activeProfileStatus.label}
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-[1.8rem] border border-white/80 bg-white p-5 shadow-xl shadow-neuro-blue/7 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-blue-50 p-1 ring-1 ring-neuro-blue/10">
                <img src={staffProfile.image} alt={staffProfile.name} className="h-full w-full rounded-[0.9rem] object-cover" />
                <span className={cx("absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-white", activeProfileStatus.dot)} />
              </div>
              <div className="min-w-0">
                <p className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-neuro-pink">
                  {role === "admin" ? "Perfil administrativo" : "Perfil profesional"}
                </p>
                <h2 className="truncate text-2xl font-black leading-tight text-gray-950 sm:text-3xl">{staffProfile.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-bold text-gray-500">
                  <span>{staffProfile.title}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{staffProfile.meta}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{staffProfile.contact}</span>
                </div>
              </div>
            </div>
            <span className={cx("inline-flex w-max items-center gap-2 rounded-full px-4 py-2 text-sm font-black shadow-sm", activeProfileStatus.badge)}>
              <span className="h-2 w-2 rounded-full bg-current opacity-70" />
              {activeProfileStatus.label}
            </span>
          </div>
        </div>
      )}

      {!clinicalOnly && (
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="inline-flex items-center gap-2 text-2xl font-black text-neuro-blue"><Clock3 className="h-6 w-6" /> Agenda de citas</h3>
              <p className="mt-1 text-sm font-semibold text-gray-500">Citas asignadas para hoy y la semana, listas para actualizar por estatus.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-blue-50 p-1">
                {[
                  ["today", "Hoy"],
                  ["week", "Semana"],
                ].map(([range, label]) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setAgendaRange(range)}
                    className={cx(
                      "rounded-full px-4 py-2 text-xs font-black transition",
                      agendaRange === range ? "bg-neuro-blue text-white shadow-glow" : "text-neuro-blue hover:bg-white",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setVisitsOpen(true)} className="min-h-10 rounded-full px-4 text-sm font-black text-neuro-blue transition hover:bg-blue-50 hover:text-neuro-pink">Ver historial</button>
            </div>
          </div>

          <div className="mt-5 max-h-[560px] space-y-4 overflow-y-auto pr-2">
            {visibleDoctorAppointments.map((appointment) => (
              <article key={appointment.id} className="rounded-[1.45rem] border border-gray-200 bg-white p-4 shadow-sm transition hover:border-neuro-blue/25 hover:shadow-lg">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-[0.68rem] font-black text-neuro-blue">{appointment.id}</span>
                      <span className={cx("rounded-full px-3 py-1 text-[0.68rem] font-black", agendaStatusStyles[appointment.status] || "bg-gray-100 text-gray-600")}>{appointment.status}</span>
                    </div>
                    <h4 className="mt-3 text-xl font-black text-gray-950">{appointment.patient}</h4>
                    <p className="mt-1 text-sm font-bold text-gray-500">{appointment.guardian} • {appointment.service}</p>
                  </div>
                  <div className="rounded-2xl bg-gray-50 px-4 py-3 text-left lg:text-right">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-gray-500">{appointment.date}</p>
                    <p className="mt-1 text-lg font-black text-neuro-blue">{appointment.time}</p>
                  </div>
                </div>

                <p className="mt-4 rounded-2xl bg-blue-50/80 px-4 py-3 text-sm font-semibold leading-6 text-gray-600">{appointment.reason}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Pendiente", "Confirmada", "En consulta", "Completada", "No asistió"].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateDoctorAppointmentStatus(appointment.id, status)}
                      className={cx(
                        "min-h-9 rounded-full px-3 text-xs font-black transition",
                        appointment.status === status
                          ? "bg-neuro-blue text-white shadow-glow"
                          : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-neuro-blue",
                      )}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
            <h3 className="inline-flex items-center gap-2 text-2xl font-black text-neuro-blue"><TrendingUp className="h-6 w-6" /> Hitos clave</h3>
            <ProgressRow label="Desarrollo cognitivo" value="85%" color="bg-neuro-blue" />
            <ProgressRow label="Comunicación verbal" value="40%" color="bg-neuro-yellow" />
            <ProgressRow label="Habilidades motoras" value="65%" color="bg-emerald-500" />
            <div className="mt-6 border-t border-gray-200 pt-5">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gray-500">Diagnóstico primario</p>
              <p className="mt-2 text-base font-black text-gray-950">Trastorno del espectro autista (Nivel 1)</p>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-blue-200 bg-blue-100/80 p-6 shadow-xl shadow-neuro-blue/10">
            <h3 className="inline-flex items-center gap-2 text-2xl font-black text-neuro-navy"><CalendarDays className="h-6 w-6" /> Próximas sesiones</h3>
            <div className="mt-4 max-h-72 space-y-4 overflow-y-auto pr-2">
              {upcomingSessions.map((session) => (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => {
                    setSelectedSession(session);
                    setRescheduleOpen(true);
                  }}
                  className="flex w-full items-center gap-4 rounded-2xl bg-white/80 p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-blue-100 text-center text-neuro-blue">
                    <span className="block text-[0.65rem] font-black">{session.month}</span>
                    <span className="-mt-4 block text-xl font-black">{session.day}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-black text-gray-950">{session.title}</p>
                    <p className="text-xs font-semibold text-gray-600">{session.meta}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-[0.68rem] font-black text-neuro-blue">Mover</span>
                </button>
              ))}
            </div>
            {leoRequest && (
              <p className="mt-4 rounded-2xl bg-yellow-100 px-4 py-3 text-sm font-black text-yellow-700">
                Reprogramación pendiente de aprobación administrativa: {leoRequest.requestedDate} a las {leoRequest.requestedTime}.
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedSession(upcomingSessions[0]);
                setRescheduleOpen(true);
              }}
              className="mt-5 min-h-11 w-full rounded-xl border border-neuro-blue px-4 text-sm font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white"
            >
              Reprogramar cita
            </button>
          </div>
        </aside>
      </div>
      )}

      <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-7">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Expediente del paciente</p>
            <h3 className="mt-2 inline-flex items-center gap-2 text-2xl font-black text-neuro-blue">
              <FileText className="h-6 w-6" />
              {activeClinicalAppointment ? activeClinicalAppointment.patient : "Sin expediente seleccionado"}
            </h3>
            <p className="mt-1 text-sm font-semibold text-gray-500">
              {clinicalOnly
                ? "Selecciona un paciente para ver y actualizar toda su información clínica almacenada."
                : "Marca una cita como “En consulta” para cargar el perfil, registrar síntomas y guardar la nota clínica."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {clinicalOnly && (
              <button type="button" onClick={() => setVisitsOpen(true)} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-4 text-sm font-black text-white shadow-glow transition hover:bg-neuro-pink">
                <FileText className="h-5 w-5" />
                Ver historial
              </button>
            )}
            {activeClinicalAppointment && (
              <span className="inline-flex w-max items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-black text-purple-700">
                <span className="h-2 w-2 rounded-full bg-current" />
                {clinicalOnly ? "Expediente activo" : "Consulta activa"}
              </span>
            )}
          </div>
        </div>

        {clinicalFeedback && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-700">
            {clinicalFeedback}
          </div>
        )}

        {!activeClinicalAppointment ? (
          <div className="mt-6 rounded-[1.5rem] border border-dashed border-blue-200 bg-blue-50/70 p-7 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-neuro-blue shadow-sm">
              <Stethoscope className="h-7 w-7" />
            </div>
            <h4 className="mt-4 text-xl font-black text-gray-950">Selecciona un paciente para abrir expediente</h4>
            <p className="mx-auto mt-2 max-w-xl text-sm font-semibold leading-6 text-gray-500">
              Este panel traerá los datos del paciente y permitirá revisar o completar la evaluación clínica.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <ContactMini icon={ClipboardList} label="Código" value={activeClinicalAppointment.id} />
              <ContactMini icon={Users} label="Tutor" value={activeClinicalAppointment.guardian} />
              <ContactMini icon={Phone} label="Contacto" value={activePatientProfile?.guardianPhone || activeClinicalForm.phone || "Sin teléfono"} />
              <ContactMini icon={CalendarDays} label="Cita" value={`${activeClinicalAppointment.date} • ${activeClinicalAppointment.time}`} />
              <ContactMini icon={Smile} label="Edad" value={activePatientProfile?.age || activeClinicalForm.age || "No registrada"} />
              <ContactMini icon={Building2} label="Escolaridad" value={activePatientProfile?.school || activeClinicalForm.school || "No registrada"} />
              <ContactMini icon={Stethoscope} label="Servicio" value={activeClinicalAppointment.service} />
              <ContactMini icon={FileText} label="Diagnóstico base" value={activePatientProfile?.diagnosis || activeClinicalForm.diagnosis || "En evaluación"} />
            </div>

            <div className="rounded-[1.4rem] bg-blue-50/80 p-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-blue">Motivo de consulta</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-gray-600">{activeClinicalAppointment.reason}</p>
              {activePatientProfile && (
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  <p className="rounded-2xl bg-white px-4 py-3 text-xs font-bold text-gray-600">
                    <span className="block text-[0.62rem] font-black uppercase tracking-[0.16em] text-gray-400">Comunicación</span>
                    {activePatientProfile.communication}
                  </p>
                  <p className="rounded-2xl bg-white px-4 py-3 text-xs font-bold text-gray-600">
                    <span className="block text-[0.62rem] font-black uppercase tracking-[0.16em] text-gray-400">Sensorial</span>
                    {activePatientProfile.sensory}
                  </p>
                  <p className="rounded-2xl bg-white px-4 py-3 text-xs font-bold text-gray-600">
                    <span className="block text-[0.62rem] font-black uppercase tracking-[0.16em] text-gray-400">Meta familiar</span>
                    {activePatientProfile.familyGoal}
                  </p>
                </div>
              )}
            </div>

            <section>
              <p className="text-sm font-black text-gray-700">Síntomas observados</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {symptomOptions.map((symptom) => {
                  const selected = activeClinicalForm.symptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleClinicalSelection("symptoms", symptom)}
                      className={cx(
                        "min-h-10 rounded-full border px-4 text-xs font-black transition",
                        selected
                          ? "border-neuro-blue bg-neuro-blue text-white shadow-glow"
                          : "border-gray-200 bg-white text-gray-600 hover:border-neuro-blue/40 hover:bg-blue-50 hover:text-neuro-blue",
                      )}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <p className="text-sm font-black text-gray-700">Áreas relacionadas a psicología infantil y autismo</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {autismAreaOptions.map((area) => {
                  const selected = activeClinicalForm.autismAreas.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleClinicalSelection("autismAreas", area)}
                      className={cx(
                        "min-h-10 rounded-full border px-4 text-xs font-black transition",
                        selected
                          ? "border-neuro-pink bg-pink-50 text-neuro-pink shadow-sm"
                          : "border-gray-200 bg-white text-gray-600 hover:border-neuro-pink/40 hover:bg-pink-50 hover:text-neuro-pink",
                      )}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Estado emocional</span>
                <select
                  value={activeClinicalForm.mood}
                  onChange={(event) => updateClinicalForm("mood", event.target.value)}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:shadow-lg focus:shadow-neuro-blue/10"
                >
                  {["Regulado", "Ansioso", "Irritable", "Evitativo", "Motivado", "Cansado"].map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Atención durante sesión</span>
                <select
                  value={activeClinicalForm.attentionLevel}
                  onChange={(event) => updateClinicalForm("attentionLevel", event.target.value)}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:shadow-lg focus:shadow-neuro-blue/10"
                >
                  {["Sostenida", "Intermitente", "Breve con apoyos", "Muy dispersa"].map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Comunicación</span>
                <select
                  value={activeClinicalForm.communication}
                  onChange={(event) => updateClinicalForm("communication", event.target.value)}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:shadow-lg focus:shadow-neuro-blue/10"
                >
                  {["Verbal funcional", "Frases cortas", "No verbal", "Ecolalia", "Comunicación aumentativa"].map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <ClinicalTextArea label="Otros síntomas escritos" value={activeClinicalForm.customSymptoms} onChange={(value) => updateClinicalForm("customSymptoms", value)} placeholder="Ej. Evita transiciones, llanto ante ruidos, selectividad alimentaria..." />
              <ClinicalTextArea label="Interacción social" value={activeClinicalForm.socialInteraction} onChange={(value) => updateClinicalForm("socialInteraction", value)} placeholder="Contacto visual, respuesta al nombre, turnos, juego compartido..." />
              <ClinicalTextArea label="Perfil sensorial" value={activeClinicalForm.sensoryProfile} onChange={(value) => updateClinicalForm("sensoryProfile", value)} placeholder="Auditivo, táctil, vestibular, propioceptivo, alimentación..." />
              <ClinicalTextArea label="Conducta y regulación" value={activeClinicalForm.behavior} onChange={(value) => updateClinicalForm("behavior", value)} placeholder="Rabietas, impulsividad, tolerancia a cambios, autorregulación..." />
              <ClinicalTextArea label="Observaciones TEA" value={activeClinicalForm.autismObservations} onChange={(value) => updateClinicalForm("autismObservations", value)} placeholder="Conductas repetitivas, intereses restringidos, flexibilidad, comunicación social..." />
              <ClinicalTextArea label="Orientación familiar" value={activeClinicalForm.familyGuidance} onChange={(value) => updateClinicalForm("familyGuidance", value)} placeholder="Recomendaciones breves para casa, escuela y rutinas..." />
            </div>

            <ClinicalTextArea label="Nota clínica principal" value={activeClinicalForm.clinicalNote} onChange={(value) => updateClinicalForm("clinicalNote", value)} placeholder="Resumen profesional de la sesión, respuesta del paciente y hallazgos principales." rows="4" />
            <ClinicalTextArea label="Plan de intervención" value={activeClinicalForm.interventionPlan} onChange={(value) => updateClinicalForm("interventionPlan", value)} placeholder="Próximos pasos, objetivos terapéuticos y seguimiento recomendado." rows="4" />

            {clinicalError && (
              <p className="rounded-2xl bg-pink-50 px-4 py-3 text-sm font-black text-neuro-pink">{clinicalError}</p>
            )}

            <div className="flex flex-col gap-3 rounded-[1.4rem] bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-bold leading-6 text-gray-600">
                {clinicalOnly
                  ? "Los cambios quedarán en el historial del paciente para que administración y especialistas puedan consultarlos."
                  : "Al guardar, la cita se marca como completada y baja al final de la agenda. La siguiente cita sube automáticamente."}
              </p>
              <button
                type="button"
                onClick={saveClinicalRecord}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 font-black text-white shadow-glow transition hover:bg-neuro-pink disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
              >
                {clinicalOnly ? "Guardar expediente" : "Guardar y completar"}
                <CheckCircle2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {visitsOpen && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1000] grid place-items-center bg-neuro-navy/45 p-4 backdrop-blur-md" onClick={() => setVisitsOpen(false)}>
            <div
              onClick={(event) => event.stopPropagation()}
              className="max-h-[calc(100vh-2rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-2xl sm:p-6"
            >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Historial clínico</p>
                <h3 className="mt-2 text-3xl font-black text-neuro-blue">{staffProfile.name}</h3>
                <p className="mt-1 text-sm font-semibold text-gray-500">Todos los pacientes atendidos, códigos de confirmación y notas guardadas.</p>
              </div>
              <button type="button" aria-label="Cerrar visitas" onClick={() => setVisitsOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:text-neuro-pink">
                <X className="h-5 w-5" />
              </button>
            </div>

            <label className="relative mt-5 block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={visitSearch}
                onChange={(event) => setVisitSearch(event.target.value)}
                placeholder="Buscar por nombre o código de confirmación, ej. NB-2026-A8X92"
                className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white focus:shadow-lg focus:shadow-neuro-blue/10"
              />
            </label>

            <div className="mt-5 grid max-h-[66vh] gap-4 overflow-hidden lg:grid-cols-[340px_1fr]">
              <div className="space-y-3 overflow-y-auto pr-2">
                {filteredVisitPatients.length === 0 ? (
                  <div className="rounded-[1.35rem] border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
                    <p className="text-lg font-black text-gray-950">No encontramos visitas</p>
                    <p className="mt-1 text-sm font-semibold text-gray-500">Prueba con otro nombre o código de confirmación.</p>
                  </div>
                ) : (
                  filteredVisitPatients.map((patient) => {
                    const selected = selectedHistoryPatient?.code === patient.code;
                    return (
                      <button
                        key={`${patient.name}-${patient.date}`}
                        type="button"
                        onClick={() => setSelectedHistoryCode(patient.code)}
                        className={cx(
                          "w-full rounded-[1.35rem] border p-4 text-left transition hover:border-neuro-blue/25 hover:bg-white hover:shadow-lg",
                          selected ? "border-neuro-blue bg-blue-50 shadow-lg shadow-neuro-blue/10" : "border-gray-200 bg-gray-50",
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white px-3 py-1 text-[0.68rem] font-black text-neuro-blue shadow-sm">{patient.code}</span>
                          <span className="rounded-full bg-white px-3 py-1 text-[0.68rem] font-black text-gray-500 shadow-sm">{patient.date}</span>
                        </div>
                        <h4 className="mt-3 text-lg font-black text-gray-950">{patient.name}</h4>
                        <p className="mt-1 text-xs font-bold leading-5 text-gray-500">{patient.guardian} • {patient.service}</p>
                        <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-[0.68rem] font-black text-emerald-700">{patient.status}</span>
                      </button>
                    );
                  })
                )}
              </div>

              <PatientHistoryDetail
                patient={selectedHistoryPatient}
                profile={selectedHistoryProfile}
                record={clinicalRecords[selectedHistoryPatient?.code]}
              />
            </div>
          </div>
          </div>
        </ModalPortal>
      )}

      {rescheduleOpen && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1000] grid place-items-center bg-neuro-navy/45 p-4 backdrop-blur-md" onClick={() => setRescheduleOpen(false)}>
            <form
              onSubmit={handleRescheduleSubmit}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-white/80 bg-white p-5 shadow-2xl sm:p-7"
            >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Solicitud a administración</p>
                <h3 className="mt-2 text-3xl font-black text-neuro-blue">Reprogramar cita</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-gray-500">
                  Selecciona una fecha y hora dentro de los próximos 7 días. La administración debe aprobar el cambio.
                </p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-xs font-black text-yellow-700">
                  <Clock3 className="h-4 w-4" />
                  Máximo 7 días
                </span>
              </div>
              <button type="button" aria-label="Cerrar reprogramación" onClick={() => setRescheduleOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-600 hover:text-neuro-pink">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-black text-gray-700">Selecciona la cita</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {upcomingSessions.map((session) => {
                  const active = selectedSession.id === session.id;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => {
                        setSelectedSession(session);
                        setRescheduleError("");
                      }}
                      className={cx(
                        "group relative rounded-[1.35rem] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5",
                        active
                          ? "border-neuro-blue bg-blue-50 shadow-lg shadow-neuro-blue/10"
                          : "border-gray-200 bg-gray-50 hover:border-neuro-blue/30 hover:bg-white",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span className={cx("grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-center", active ? "bg-neuro-blue text-white" : "bg-blue-100 text-neuro-blue")}>
                          <span>
                            <span className="block text-[0.62rem] font-black leading-none">{session.month}</span>
                            <span className="block text-lg font-black leading-none">{session.day}</span>
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-base font-black text-gray-950">{session.title}</span>
                          <span className="mt-1 block text-xs font-bold text-gray-500">{session.meta}</span>
                        </span>
                        <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-full border transition", active ? "border-neuro-blue bg-neuro-blue text-white" : "border-gray-300 text-transparent")}>
                          <Check className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-[1.4rem] bg-blue-50 p-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-blue">Cita actual</p>
              <p className="mt-2 text-lg font-black text-gray-950">{selectedSession.title}</p>
              <p className="text-sm font-semibold text-gray-600">{selectedSession.currentSlot}</p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Nueva fecha</span>
                <input
                  type="date"
                  min={todayIso}
                  max={maxRescheduleIso}
                  value={rescheduleForm.requestedDate}
                  onChange={(event) => setRescheduleForm((form) => ({ ...form, requestedDate: event.target.value }))}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Nueva hora</span>
                <select
                  value={rescheduleForm.requestedTime}
                  onChange={(event) => setRescheduleForm((form) => ({ ...form, requestedTime: event.target.value }))}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
                >
                  {rescheduleTimeOptions.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-black text-gray-700">Razón de la solicitud</span>
              <textarea
                rows="4"
                value={rescheduleForm.reason}
                onChange={(event) => setRescheduleForm((form) => ({ ...form, reason: event.target.value }))}
                placeholder="Ej. La familia solicitó mover la sesión por disponibilidad escolar o familiar."
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
              />
            </label>

            {rescheduleError && (
              <p className="mt-3 rounded-2xl bg-pink-50 px-4 py-3 text-sm font-black text-neuro-pink">{rescheduleError}</p>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
              <p className="rounded-2xl bg-yellow-100 px-4 py-3 text-sm font-bold text-yellow-700">
                Esta solicitud no cambia la cita hasta que administración la apruebe.
              </p>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 font-black text-white shadow-glow transition hover:bg-neuro-pink">
                Enviar solicitud
                <Send className="h-5 w-5" />
              </button>
            </div>
            </form>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}

function InventoryView({ appointments, inventoryItems, setInventoryItems, expenses, setExpenses, dgiiReports, setDgiiReports, pushToast, pushNotification }) {
  const [expenseDraft, setExpenseDraft] = useState({ category: "", description: "", amount: "", date: todayIso });
  const [movementDraft, setMovementDraft] = useState({ itemId: inventoryItems[0]?.id || "", quantity: 1, note: "Entrada manual" });
  const [dgiiMode, setDgiiMode] = useState("provider");
  const [selectedFiscalId, setSelectedFiscalId] = useState("");
  const [dgiiError, setDgiiError] = useState("");
  const finance = calculateFinanceSummary(appointments, expenses);
  const lowStockItems = inventoryItems.filter((item) => item.stock <= item.minStock);
  const selectedFiscalAppointment = finance.approved.find((appointment) => appointment.id === selectedFiscalId) || finance.approved[0];
  const flowValues = [finance.revenue * 0.48, finance.revenue * 0.62, finance.revenue * 0.76, finance.revenue, Math.max(finance.net, 0)];

  const addExpense = async () => {
    if (!expenseDraft.category.trim()) {
      pushToast("Selecciona una categoría para el gasto.", "warning");
      return;
    }
    if (Number(expenseDraft.amount) <= 0) {
      pushToast("El gasto debe tener un monto positivo.", "warning");
      return;
    }
    const updated = await adminDataAdapter.createExpense(expenses, { ...expenseDraft, amount: Number(expenseDraft.amount) });
    setExpenses(updated);
    setExpenseDraft({ category: "", description: "", amount: "", date: todayIso });
    pushNotification({ role: "admin", title: "Gasto registrado", text: `${expenseDraft.category} por ${formatMoney(Number(expenseDraft.amount))}.`, type: "finance" });
    pushToast("Gasto agregado y balance actualizado.");
  };

  const applyMovement = async () => {
    const item = inventoryItems.find((entry) => entry.id === movementDraft.itemId);
    if (!item) {
      pushToast("Selecciona un artículo válido.", "warning");
      return;
    }
    if (Number(movementDraft.quantity) === 0) {
      pushToast("La cantidad no puede ser cero.", "warning");
      return;
    }
    const updated = await adminDataAdapter.createInventoryMovement(inventoryItems, { ...movementDraft, quantity: Number(movementDraft.quantity) });
    setInventoryItems(updated);
    const changed = updated.find((entry) => entry.id === item.id);
    if (changed.stock <= changed.minStock) {
      pushNotification({ role: "admin", title: "Inventario bajo", text: `${changed.name} está en ${changed.stock} unidades.`, type: "inventory" });
    }
    pushToast("Movimiento de inventario aplicado.");
  };

  const generateDgiiDraft = async () => {
    if (!selectedFiscalAppointment) {
      setDgiiError("No hay citas aprobadas con pago validado para reportar.");
      return;
    }
    if (!selectedFiscalAppointment.guardian || !selectedFiscalAppointment.service || moneyToNumber(selectedFiscalAppointment.amount) <= 0) {
      setDgiiError("Faltan datos fiscales mínimos: tutor, servicio o monto.");
      return;
    }
    setDgiiError("");
    const report = await adminDataAdapter.generateDgiiDraft({
      mode: dgiiMode,
      status: "Listo para enviar",
      appointmentId: selectedFiscalAppointment.id,
      fiscalType: "e-CF 32",
      amount: moneyToNumber(selectedFiscalAppointment.amount),
      tax: 0,
      createdAt: todayIso,
      guardian: selectedFiscalAppointment.guardian,
      service: selectedFiscalAppointment.service,
      reference: selectedFiscalAppointment.reference,
    });
    setDgiiReports((items) => [report, ...items]);
    pushNotification({ role: "admin", title: "DGII listo", text: `Borrador ${report.appointmentId} preparado para envío.`, type: "dgii" });
    pushToast("Borrador DGII generado.");
  };

  const submitLatestDgii = async () => {
    const report = dgiiReports[0];
    if (!report) {
      setDgiiError("Genera un borrador antes de reportar.");
      return;
    }
    if (!["Listo para enviar", "Borrador"].includes(report.status)) {
      pushToast("Este reporte ya fue procesado o está en revisión.", "warning");
      return;
    }
    setDgiiError("");
    setDgiiReports((items) => items.map((item, index) => (index === 0 ? { ...item, status: "Validando" } : item)));
    window.setTimeout(async () => {
      const submitted = await adminDataAdapter.submitDgiiReport(report);
      setDgiiReports((items) => items.map((item) => (item.id === report.id ? { ...submitted, status: "Aceptado" } : item)));
      pushNotification({ role: "admin", title: "DGII aceptado", text: `Acuse generado para ${report.appointmentId}.`, type: "dgii" });
      pushToast("Reporte DGII enviado y aceptado.");
    }, 800);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle title="Inventario y finanzas" text="Ingresos, gastos, stock clínico y reportes DGII alimentados por citas aprobadas." />
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => pushToast("Exportación financiera preparada.")} className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-white px-5 text-sm font-black text-neuro-blue shadow-sm transition hover:-translate-y-0.5 hover:bg-neuro-blue hover:text-white">
            <Download className="h-4 w-4" />
            Exportar
          </button>
          <button type="button" onClick={generateDgiiDraft} className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-neuro-pink px-5 text-sm font-black text-white shadow-pink transition hover:-translate-y-0.5 hover:bg-neuro-blue">
            <Send className="h-4 w-4" />
            Reportar DGII
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <FinanceStat icon={DollarSign} label="Ingresos aprobados" value={formatMoney(finance.revenue)} tone="blue" />
        <FinanceStat icon={CreditCard} label="Gastos operativos" value={formatMoney(finance.expenses)} tone="pink" />
        <FinanceStat icon={TrendingUp} label="Balance neto" value={formatMoney(finance.net)} tone={finance.net >= 0 ? "green" : "pink"} />
        <FinanceStat icon={Clock3} label="Por cobrar" value={formatMoney(finance.pending)} tone="yellow" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-2xl font-black text-neuro-blue">Pulso financiero</h2>
              <p className="mt-1 text-sm font-semibold text-gray-500">Gráficas animadas basadas en citas aceptadas y gastos registrados.</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-black text-emerald-700">Mock reactivo en tiempo real</span>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <AnimatedBars title="Ingresos vs gastos" values={[finance.revenue, finance.expenses, Math.max(finance.net, 0)]} labels={["Ingresos", "Gastos", "Neto"]} />
            <AnimatedDonut title="Servicios más vendidos" values={Object.values(finance.serviceTotals)} labels={Object.keys(finance.serviceTotals)} />
            <AnimatedLine title="Flujo mensual" values={flowValues} />
            <StockRiskChart items={inventoryItems} />
          </div>
        </section>

        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <h2 className="text-2xl font-black text-neuro-blue">Gastos rápidos</h2>
          <p className="mt-1 text-sm font-semibold text-gray-500">Valida categoría y monto antes de afectar el balance.</p>
          <div className="mt-5 space-y-3">
            <select value={expenseDraft.category} onChange={(event) => setExpenseDraft((draft) => ({ ...draft, category: event.target.value }))} className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-black outline-none focus:border-neuro-blue">
              <option value="">Categoría</option>
              {["Alquiler", "Nómina", "Materiales", "Marketing", "Servicios", "Impuestos"].map((item) => <option key={item}>{item}</option>)}
            </select>
            <input value={expenseDraft.description} onChange={(event) => setExpenseDraft((draft) => ({ ...draft, description: event.target.value }))} placeholder="Descripción" className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none focus:border-neuro-blue" />
            <input type="number" min="0" value={expenseDraft.amount} onChange={(event) => setExpenseDraft((draft) => ({ ...draft, amount: event.target.value }))} placeholder="Monto RD$" className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none focus:border-neuro-blue" />
            <button type="button" onClick={addExpense} className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-neuro-blue font-black text-white shadow-glow transition hover:bg-neuro-pink">
              Agregar gasto
            </button>
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-black text-neuro-blue">Inventario clínico</h2>
              <p className="mt-1 text-sm font-semibold text-gray-500">{lowStockItems.length} alertas de reposición detectadas.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-[1fr_90px]">
              <select value={movementDraft.itemId} onChange={(event) => setMovementDraft((draft) => ({ ...draft, itemId: event.target.value }))} className="min-h-11 rounded-2xl border border-gray-200 bg-gray-50 px-3 text-xs font-black outline-none focus:border-neuro-blue">
                {inventoryItems.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <input type="number" value={movementDraft.quantity} onChange={(event) => setMovementDraft((draft) => ({ ...draft, quantity: event.target.value }))} className="min-h-11 rounded-2xl border border-gray-200 bg-gray-50 px-3 text-xs font-black outline-none focus:border-neuro-blue" />
            </div>
            <button type="button" onClick={applyMovement} className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-blue-100 px-4 text-sm font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white">Aplicar movimiento</button>
          </div>
          <div className="mt-5 grid gap-3">
            {inventoryItems.map((item) => (
              <article key={item.id} className="grid gap-3 rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md md:grid-cols-[1fr_160px_120px] md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-black text-gray-950">{item.name}</h3>
                    <InventoryBadge item={item} />
                  </div>
                  <p className="text-sm font-bold text-gray-500">{item.category} • {item.movement}</p>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                  <div className={cx("h-full rounded-full transition-all duration-700", item.stock <= item.minStock ? "bg-neuro-pink" : "bg-neuro-blue")} style={{ width: `${Math.min(100, (item.stock / Math.max(item.minStock * 2, 1)) * 100)}%` }} />
                </div>
                <p className="text-right text-xl font-black text-neuro-blue">{item.stock} <span className="text-xs text-gray-500">/ min {item.minStock}</span></p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">DGII RD</p>
              <h2 className="mt-1 text-2xl font-black text-neuro-blue">Reporte e-CF</h2>
              <p className="mt-1 text-sm font-semibold text-gray-500">Adaptador flexible: proveedor o integración directa.</p>
            </div>
            <select value={dgiiMode} onChange={(event) => setDgiiMode(event.target.value)} className="rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-black text-neuro-blue outline-none">
              <option value="provider">Provider</option>
              <option value="direct">Directo</option>
            </select>
          </div>

          <div className="mt-5 rounded-[1.4rem] bg-blue-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-gray-500">Cita a reportar</p>
            <select value={selectedFiscalId} onChange={(event) => setSelectedFiscalId(event.target.value)} className="mt-3 min-h-12 w-full rounded-2xl border border-blue-100 bg-white px-3 text-sm font-black text-gray-800 outline-none">
              {finance.approved.map((appointment) => (
                <option key={appointment.id} value={appointment.id}>{appointment.id} • {appointment.child} • {appointment.amount}</option>
              ))}
            </select>
            {selectedFiscalAppointment ? (
              <div className="mt-4 grid gap-2 text-sm font-bold text-gray-600">
                <span>Tipo: e-CF 32</span>
                <span>Servicio: {selectedFiscalAppointment.service}</span>
                <span>Referencia: {selectedFiscalAppointment.reference}</span>
                <span>Monto: {selectedFiscalAppointment.amount}</span>
              </div>
            ) : (
              <p className="mt-3 text-sm font-bold text-neuro-pink">Acepta una cita con pago validado para habilitar DGII.</p>
            )}
          </div>

          {dgiiError && <p className="mt-3 rounded-2xl bg-pink-50 px-4 py-3 text-sm font-black text-neuro-pink">{dgiiError}</p>}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={generateDgiiDraft} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-blue-100 text-sm font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white">Generar borrador</button>
            <button type="button" onClick={submitLatestDgii} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-neuro-blue text-sm font-black text-white shadow-glow transition hover:bg-neuro-pink">Enviar DGII</button>
          </div>

          <div className="mt-5 space-y-3">
            {dgiiReports.map((report) => (
              <div key={report.id} className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-gray-950">{report.id}</p>
                  <StatusBadge status={report.status} />
                </div>
                <p className="mt-2 text-sm font-bold text-gray-500">{report.appointmentId} • {report.fiscalType} • {formatMoney(report.amount)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function CalendarView({ role = "admin", professionalProfile = defaultProfessionalProfile }) {
  const [calendarMode, setCalendarMode] = useState("month");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle title="Calendario" text="Vista mensual visual para turnos, solicitudes y disponibilidad." />
        <div className="inline-flex w-max rounded-full bg-gray-200 p-1">
          {[
            ["month", "Mes"],
            ["week", "Semana"],
          ].map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setCalendarMode(mode)}
              className={cx(
                "rounded-full px-6 py-2 text-sm font-black transition",
                calendarMode === mode ? "bg-white text-neuro-blue shadow-sm" : "text-gray-500 hover:text-neuro-blue",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,0.86fr)_260px]">
        <div className="space-y-4">
          {calendarMode === "month" ? <MonthCalendarGrid /> : <WeekCalendarGrid />}

          <ScheduleManagementPanel role={role} professionalProfile={professionalProfile} />
        </div>

        <aside className="space-y-5">
          <MiniCalendar />
          <AvailabilityCard />
          <PendingRequests />
        </aside>
      </div>
    </div>
  );
}

function MonthCalendarGrid() {
  return (
    <div className="self-start overflow-hidden rounded-[1.8rem] border border-white/80 bg-white/86 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <div className="grid grid-cols-7 border-b border-gray-100 bg-white text-center text-[0.68rem] font-black uppercase tracking-wide text-gray-700">
        {["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"].map((day) => (
          <div key={day} className="py-2">{day}</div>
        ))}
      </div>
      <div className="grid min-h-[300px] grid-cols-7">
        {calendarCells.map((cell, index) => (
          <div key={index} className={cx("min-h-14 border-b border-r border-gray-100 p-1.5", cell.muted ? "bg-gray-50/80 text-gray-400" : "bg-white text-gray-900")}>
            <p className="text-xs font-bold">{cell.day}</p>
            <div className="mt-1 space-y-1">
              {cell.events.map((event) => (
                <div key={event.label + event.time} className={cx("rounded-md border-l-4 px-1.5 py-0.5 text-[0.58rem] font-bold leading-3 text-neuro-navy", event.color)}>
                  <p className="truncate">{event.label}</p>
                  <p>{event.time}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WeekCalendarGrid() {
  const weekEvents = [
    { day: "Lun 21", time: "09:00", title: "Evaluación diagnóstica", specialist: "Carmen Santos", tone: "border-neuro-blue bg-blue-50 text-neuro-navy" },
    { day: "Mar 22", time: "10:30", title: "Terapia del habla", specialist: "Luandra Palmero", tone: "border-emerald-500 bg-emerald-50 text-emerald-900" },
    { day: "Jue 24", time: "13:00", title: "Consulta familiar", specialist: "José De la Rosa", tone: "border-gray-400 bg-gray-100 text-gray-900" },
  ];

  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-black text-neuro-blue">Semana clínica</h3>
          <p className="text-sm font-semibold text-gray-500">Del 21 al 27 de junio, con bloques por día.</p>
        </div>
        <span className="w-max rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-neuro-blue">Vista semanal activa</span>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-7">
        {weekDays.map((day) => {
          const label = `${day.day.charAt(0)}${day.day.slice(1).toLowerCase()} ${day.date}`;
          const events = weekEvents.filter((event) => event.day === label);
          return (
            <div key={day.day} className={cx("min-h-44 rounded-2xl border p-3", day.active ? "border-neuro-blue bg-blue-50" : "border-gray-200 bg-white")}>
              <p className={cx("text-xs font-black uppercase tracking-wide", day.active ? "text-neuro-blue" : "text-gray-500")}>{label}</p>
              <div className="mt-3 space-y-2">
                {events.length === 0 ? (
                  <p className="rounded-xl bg-gray-50 px-3 py-2 text-xs font-bold text-gray-400">Sin sesiones</p>
                ) : (
                  events.map((event) => (
                    <div key={`${event.day}-${event.time}`} className={cx("rounded-xl border-l-4 px-3 py-2 text-xs font-bold", event.tone)}>
                      <p className="font-black">{event.time}</p>
                      <p className="mt-1 leading-4">{event.title}</p>
                      <p className="mt-1 text-[0.68rem] opacity-75">{event.specialist}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleManagementPanel({ role = "admin", professionalProfile = defaultProfessionalProfile }) {
  const [schedules, setSchedules] = useState(initialSpecialistSchedules);
  const [selectedSpecialistId, setSelectedSpecialistId] = useState(initialSpecialistSchedules[0].id);
  const [selectedDayName, setSelectedDayName] = useState(weekdayOptions[0]);
  const ownSpecialistId = useMemo(() => {
    const normalizedProfileName = professionalProfile.fullName.toLowerCase().replace(/licda\.|dra\.|dr\./g, "").trim();
    const profilePieces = normalizedProfileName.split(/\s+/).slice(-2).join(" ");
    return schedules.find((schedule) => schedule.name.toLowerCase().includes(profilePieces))?.id || schedules[0].id;
  }, [professionalProfile.fullName, schedules]);
  const visibleSchedules = role === "specialist" ? schedules.filter((schedule) => schedule.id === ownSpecialistId) : schedules;
  const selectedSchedule = role === "specialist"
    ? visibleSchedules[0] || schedules[0]
    : schedules.find((schedule) => schedule.id === selectedSpecialistId) || schedules[0];
  const selectedDay = selectedSchedule.days.find((day) => day.day === selectedDayName) || selectedSchedule.days[0];
  const activeDays = selectedSchedule.days.filter((day) => day.active).length;
  const canEditSchedule = role === "admin" || selectedSchedule.id === ownSpecialistId;

  const updateScheduleDay = (dayName, field, value) => {
    if (!canEditSchedule) return;

    setSchedules((items) =>
      items.map((schedule) =>
        schedule.id === selectedSchedule.id
          ? {
              ...schedule,
              days: schedule.days.map((day) => (day.day === dayName ? { ...day, [field]: value } : day)),
            }
          : schedule,
      ),
    );
  };

  const applyStandardWeek = () => {
    if (!canEditSchedule) return;

    setSchedules((items) =>
      items.map((schedule) =>
        schedule.id === selectedSchedule.id
          ? {
              ...schedule,
              days: schedule.days.map((day) => ({
                ...day,
                active: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].includes(day.day),
                start: "09:00",
                end: "18:00",
                breakStart: "13:00",
                breakEnd: "14:00",
              })),
            }
          : schedule,
      ),
    );
  };

  const copySelectedToActiveDays = () => {
    if (!canEditSchedule) return;

    setSchedules((items) =>
      items.map((schedule) =>
        schedule.id === selectedSchedule.id
          ? {
              ...schedule,
              days: schedule.days.map((day) =>
                day.active
                  ? {
                      ...day,
                      start: selectedDay.start,
                      end: selectedDay.end,
                      breakStart: selectedDay.breakStart,
                      breakEnd: selectedDay.breakEnd,
                    }
                  : day,
              ),
            }
          : schedule,
      ),
    );
  };

  const clearBreaks = () => {
    if (!canEditSchedule) return;

    updateScheduleDay(selectedDay.day, "breakStart", "");
    updateScheduleDay(selectedDay.day, "breakEnd", "");
  };

  return (
    <section className="rounded-[1.6rem] border border-white/80 bg-white/88 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-5">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-neuro-pink">Disponibilidad</p>
          <h2 className="mt-1 text-2xl font-black text-neuro-blue">Días y horas de especialistas</h2>
          <p className="mt-1 text-sm font-semibold text-gray-500">
            {role === "specialist" ? "Solo puedes editar tu propio horario de atención." : "Selecciona un especialista y ajusta su horario desde el panel derecho."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 rounded-2xl bg-blue-50 p-1">
          {visibleSchedules.map((schedule) => (
            <button
              key={schedule.id}
              type="button"
              onClick={() => setSelectedSpecialistId(schedule.id)}
              className={cx(
                "rounded-xl px-3 py-2 text-xs font-black transition",
                selectedSchedule.id === schedule.id ? "bg-neuro-blue text-white shadow-glow" : "text-neuro-blue hover:bg-white",
              )}
            >
              {schedule.name.split(" ").slice(-2).join(" ")}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="space-y-3">
          <div className="flex flex-col gap-3 rounded-2xl bg-gradient-to-br from-neuro-blue to-neuro-pink p-4 text-white sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-white/70">Especialista</p>
              <p className="mt-1 truncate text-lg font-black leading-tight" title={selectedSchedule.name}>{selectedSchedule.name.split(" ").slice(-2).join(" ")}</p>
              <p className="text-xs font-semibold text-white/75">{selectedSchedule.specialty}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <span className="rounded-xl bg-white/16 px-3 py-2 text-xs font-black ring-1 ring-white/20">{selectedSchedule.room}</span>
              <span className="rounded-xl bg-white/16 px-3 py-2 text-xs font-black ring-1 ring-white/20">{activeDays} / {weekdayOptions.length} activos</span>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {selectedSchedule.days.map((day) => (
              <button
                key={day.day}
                type="button"
                onClick={() => setSelectedDayName(day.day)}
                className={cx(
                  "group rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md",
                  selectedDay.day === day.day
                    ? "border-neuro-blue bg-blue-50 shadow-sm"
                    : day.active
                      ? "border-gray-200 bg-white hover:border-neuro-blue/25"
                      : "border-gray-200 bg-gray-50 opacity-80",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-black text-gray-950">{day.day}</span>
                  <span className={cx("h-3 w-3 rounded-full transition", day.active ? "bg-neuro-yellow group-hover:scale-125" : "bg-gray-300")} />
                </span>
                <span className="mt-2 block text-xs font-bold text-gray-500">
                  {day.active ? `${day.start} - ${day.end}` : "No disponible"}
                </span>
                {day.active && (
                  <span className="mt-1 block text-[0.68rem] font-black uppercase tracking-wide text-neuro-blue">
                    Descanso {day.breakStart || "--"} - {day.breakEnd || "--"}
                  </span>
                )}
              </button>
          ))}
          </div>
        </div>

        <aside className="rounded-[1.5rem] border border-neuro-blue/10 bg-gradient-to-b from-white to-blue-50/80 p-4 shadow-lg shadow-neuro-blue/5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-neuro-pink">Ajustes</p>
              <h3 className="mt-1 text-2xl font-black text-neuro-blue">{selectedDay.day}</h3>
              <p className="text-xs font-semibold text-gray-500">{selectedDay.active ? "Disponible para citas" : "Día apagado"}</p>
            </div>
            <button
              type="button"
              onClick={() => updateScheduleDay(selectedDay.day, "active", !selectedDay.active)}
              disabled={!canEditSchedule}
              className={cx(
                "relative h-8 w-14 rounded-full p-1 transition disabled:cursor-not-allowed disabled:opacity-50",
                selectedDay.active ? "bg-neuro-blue shadow-glow" : "bg-gray-300",
              )}
              aria-label={selectedDay.active ? "Desactivar día" : "Activar día"}
            >
              <span className={cx("block h-6 w-6 rounded-full bg-white shadow transition-transform", selectedDay.active ? "translate-x-6" : "translate-x-0")} />
            </button>
          </div>

          <div className="mt-4 grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <TimeField label="Inicio" value={selectedDay.start} disabled={!selectedDay.active || !canEditSchedule} onChange={(value) => updateScheduleDay(selectedDay.day, "start", value)} />
              <TimeField label="Fin" value={selectedDay.end} disabled={!selectedDay.active || !canEditSchedule} onChange={(value) => updateScheduleDay(selectedDay.day, "end", value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <TimeField label="Descanso inicia" value={selectedDay.breakStart} disabled={!selectedDay.active || !canEditSchedule} onChange={(value) => updateScheduleDay(selectedDay.day, "breakStart", value)} />
              <TimeField label="Descanso termina" value={selectedDay.breakEnd} disabled={!selectedDay.active || !canEditSchedule} onChange={(value) => updateScheduleDay(selectedDay.day, "breakEnd", value)} />
            </div>
          </div>

          <div className="mt-4 grid gap-2">
            <button type="button" disabled={!canEditSchedule} onClick={applyStandardWeek} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-blue-100 px-4 text-xs font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-50">
              Semana 9:00 - 6:00
            </button>
            <button type="button" disabled={!canEditSchedule} onClick={copySelectedToActiveDays} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-white px-4 text-xs font-black text-gray-600 ring-1 ring-gray-200 transition hover:text-neuro-blue hover:ring-neuro-blue/30 disabled:cursor-not-allowed disabled:opacity-50">
              Copiar este horario
            </button>
            <button type="button" disabled={!canEditSchedule} onClick={clearBreaks} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-white px-4 text-xs font-black text-gray-600 ring-1 ring-gray-200 transition hover:text-neuro-pink hover:ring-neuro-pink/30 disabled:cursor-not-allowed disabled:opacity-50">
              Quitar descanso
            </button>
          </div>
        </aside>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto]">
        <p className="rounded-2xl bg-yellow-100 px-4 py-3 text-sm font-bold text-yellow-700">
          {role === "specialist" ? "Tus cambios quedarán listos para enviarse al backend de disponibilidad de tu agenda." : "Estos horarios alimentarán los slots disponibles cuando conectemos el backend de disponibilidad."}
        </p>
        <button type="button" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 font-black text-white shadow-glow transition hover:bg-neuro-pink">
          {role === "specialist" ? "Guardar mi horario" : "Guardar horarios"}
          <CheckCircle2 className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

function AnalyticsView() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle title="Analíticas clínicas" text="Métricas visuales para rendimiento, asistencia y satisfacción familiar." />
        <div className="flex gap-3">
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 text-sm font-black text-gray-600 transition hover:border-neuro-blue hover:text-neuro-blue"><Download className="h-4 w-4" /> Exportar</button>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/20 transition hover:bg-neuro-pink"><Plus className="h-4 w-4" /> Nuevo</button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard title="Pacientes activos" value="1,284" note="+12% vs semana pasada" icon={Users} tint="bg-blue-100 text-neuro-blue" progress="w-[74%] bg-blue-500" trend="+12%" />
        <MetricCard title="Tasa de asistencia" value="94.2%" note="+4% vs semana pasada" icon={CheckCircle2} tint="bg-emerald-100 text-emerald-700" progress="w-[94%] bg-emerald-500" trend="+4%" />
        <MetricCard title="Tiempo promedio" value="42m" note="-2m vs semana pasada" icon={Clock3} tint="bg-yellow-100 text-yellow-700" progress="w-[62%] bg-neuro-yellow" trend="-2m" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-700">Ingresos y crecimiento</h3>
              <p className="text-sm font-semibold text-gray-500">Trayectoria mensual de rendimiento</p>
            </div>
            <button type="button" className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold text-gray-600">6 meses</button>
          </div>
          <div className="mt-8 h-80 rounded-2xl bg-[linear-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:100%_25%]">
            <div className="flex h-full items-end gap-5 px-4 pb-4">
              {[42, 58, 51, 72, 64, 86].map((height, index) => (
                <div key={height} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-2xl bg-gradient-to-t from-neuro-blue to-neuro-cyan shadow-lg shadow-neuro-blue/10 transition hover:scale-105" style={{ height: `${height}%` }} />
                  <span className="text-xs font-bold text-gray-500">{["Ene", "Feb", "Mar", "Abr", "May", "Jun"][index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
          <h3 className="text-lg font-bold text-gray-700">Servicios solicitados</h3>
          <div className="mx-auto mt-9 grid h-48 w-48 place-items-center rounded-full bg-[conic-gradient(#3b82f6_0_58%,#10b981_58%_78%,#ffd600_78%_88%,#dbeafe_88%_100%)]">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center">
              <p className="text-2xl font-black text-neuro-blue">Top 4</p>
              <p className="-mt-7 text-xs font-semibold text-gray-500">Alta demanda</p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-sm font-semibold text-gray-600">
            {["Terapia CBT", "TDAH", "Habla", "Familiar"].map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2"><span className={cx("h-2.5 w-2.5 rounded-full", ["bg-blue-500", "bg-emerald-500", "bg-neuro-yellow", "bg-blue-100"][index])} />{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <SpecialistPerformance />
        <SatisfactionCard />
      </div>
    </div>
  );
}

function RegistrationView() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle title="Registro de paciente" text="Formulario visual por pasos para preparar el flujo real del backend." />
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-white text-gray-700 shadow-sm transition hover:text-neuro-pink">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-4 items-start">
          {["Paciente", "Tutor", "Consulta", "Observaciones"].map((step, index) => (
            <div key={step} className="relative text-center">
              <div className={cx("mx-auto grid h-10 w-10 place-items-center rounded-full text-sm font-black shadow-sm", index === 0 ? "bg-neuro-blue text-white" : "bg-gray-200 text-gray-600")}>{index + 1}</div>
              <p className={cx("mt-2 text-xs font-bold sm:text-sm", index === 0 ? "text-neuro-blue" : "text-gray-500")}>{step}</p>
              {index < 3 && <div className={cx("absolute left-1/2 top-5 -z-10 h-1 w-full", index === 0 ? "bg-blue-400" : "bg-gray-200")} />}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] border border-white/80 bg-white/88 p-5 shadow-2xl shadow-neuro-blue/7 backdrop-blur-xl sm:p-8 lg:p-10">
          <FormSection icon={UserRound} title="Información personal">
            <Field label="Nombre completo" placeholder="Ej. Liam Smith" />
            <Field label="Fecha de nacimiento" placeholder="dd/mm/aaaa" type="date" />
            <Field label="Identificación de género" placeholder="Seleccionar opción" asSelect />
            <Field label="Grado escolar" placeholder="Ej. 2do grado" />
          </FormSection>

          <Divider />

          <FormSection icon={Users} title="Información del padre, madre o tutor">
            <Field label="Nombre del tutor" placeholder="Ej. Sarah Smith" />
            <Field label="Relación" placeholder="Ej. Madre" />
            <div className="sm:col-span-2">
              <Field label="Teléfono de emergencia" placeholder="+1 (555) 000-0000" />
            </div>
          </FormSection>

          <Divider />

          <FormSection icon={Sparkles} title="Motivo de consulta">
            <div className="sm:col-span-2">
              <Field label="Preocupación principal" placeholder="Describe el motivo principal de la evaluación..." textarea />
            </div>
            <div className="sm:col-span-2">
              <Field label="Observaciones iniciales" placeholder="Conducta, estado de ánimo o señales vistas durante el ingreso..." textarea />
            </div>
          </FormSection>

          <div className="mt-6">
            <p className="text-sm font-bold text-gray-600">Etiquetas rápidas:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {["Hiperactivo", "Reservado", "Participativo", "No verbal"].map((tag, index) => (
                <button key={tag} type="button" className={cx("rounded-full border px-4 py-2 text-sm font-bold transition hover:-translate-y-0.5", index === 2 ? "border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-500/20" : "border-blue-300 bg-white text-blue-500 hover:bg-blue-50")}>{tag}</button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" className="min-h-12 rounded-2xl px-5 font-black text-gray-700 transition hover:bg-gray-100">Guardar borrador</button>
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" className="min-h-12 rounded-2xl border border-gray-400 px-8 font-black text-gray-700 transition hover:bg-gray-100">Anterior</button>
              <button type="button" className="min-h-12 rounded-2xl bg-neuro-blue px-8 font-black text-white shadow-glow transition hover:bg-neuro-pink">Siguiente paso</button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <InfoChip icon={ShieldCheck} title="Datos protegidos" text="Listo para conectar cifrado, auditoría y permisos reales." />
          <InfoChip icon={Sparkles} title="Flujo guiado" text="Frases cortas, campos claros y menos carga visual." />
        </div>
      </div>
    </div>
  );
}

function ClinicManagementView() {
  const [services, setServices] = useState(initialClinicServices);
  const [offers, setOffers] = useState(initialServiceOffers);
  const [selectedServiceId, setSelectedServiceId] = useState(initialClinicServices[0].id);
  const [offerDraft, setOfferDraft] = useState({
    title: "",
    code: "",
    service: initialClinicServices[0].name,
    discountType: "Porcentaje",
    discountValue: 10,
    validUntil: "2026-06-30",
    active: true,
  });

  const selectedService = services.find((service) => service.id === selectedServiceId) || services[0];
  const activeServices = services.filter((service) => service.active).length;
  const activeOffers = offers.filter((offer) => offer.active).length;
  const averageDeposit = Math.round(services.reduce((total, service) => total + Number(service.deposit || 0), 0) / services.length);
  const formatMoney = (value) => `RD$${Number(value || 0).toLocaleString("es-DO")}`;

  const updateService = (field, value) => {
    setServices((items) =>
      items.map((service) => (service.id === selectedService.id ? { ...service, [field]: value } : service)),
    );
  };

  const addOffer = () => {
    if (!offerDraft.title.trim() || !offerDraft.code.trim()) return;

    setOffers((items) => [
      {
        ...offerDraft,
        id: `off-${Date.now()}`,
        title: offerDraft.title.trim(),
        code: offerDraft.code.trim().toUpperCase(),
        discountValue: Number(offerDraft.discountValue || 0),
      },
      ...items,
    ]);
    setOfferDraft({
      title: "",
      code: "",
      service: selectedService.name,
      discountType: "Porcentaje",
      discountValue: 10,
      validUntil: "2026-06-30",
      active: true,
    });
  };

  const updateOffer = (id, field, value) => {
    setOffers((items) => items.map((offer) => (offer.id === id ? { ...offer, [field]: value } : offer)));
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        title="Servicios y ofertas"
        text="Administra precios, depósitos y descuentos de servicios desde una sola sección."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <ReviewStat icon={Stethoscope} label="Servicios activos" value={activeServices} tone="blue" />
        <ReviewStat icon={Tag} label="Ofertas activas" value={activeOffers} tone="pink" />
        <ReviewStat icon={CreditCard} label="Depósito promedio" value={formatMoney(averageDeposit)} tone="green" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-black text-neuro-blue">Precios de servicios</h2>
              <p className="text-sm font-semibold text-gray-500">Actualiza monto total, depósito, duración y disponibilidad online.</p>
            </div>
            <span className="inline-flex w-max items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-neuro-blue">
              <DollarSign className="h-4 w-4" />
              Moneda RD$
            </span>
          </div>

          <div className="mt-5 grid gap-3">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  setSelectedServiceId(service.id);
                  setOfferDraft((draft) => ({ ...draft, service: service.name }));
                }}
                className={cx(
                  "rounded-[1.35rem] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl",
                  selectedService.id === service.id
                    ? "border-neuro-blue bg-blue-50 shadow-lg shadow-neuro-blue/10"
                    : "border-gray-200 bg-gray-50/70 hover:border-neuro-blue/30 hover:bg-white",
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white px-3 py-1 text-[0.68rem] font-black text-neuro-blue shadow-sm">{service.category}</span>
                      <span className={cx("rounded-full px-3 py-1 text-[0.68rem] font-black", service.active ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-500")}>
                        {service.active ? "Activo" : "Inactivo"}
                      </span>
                    </div>
                    <p className="mt-3 text-lg font-black text-gray-950">{service.name}</p>
                    <p className="text-sm font-bold text-gray-500">{service.duration} min • Depósito {formatMoney(service.deposit)}</p>
                  </div>
                  <p className="text-2xl font-black text-neuro-blue">{formatMoney(service.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-neuro-pink">Editar servicio</p>
              <h2 className="mt-2 text-3xl font-black text-gray-950">{selectedService.name}</h2>
              <p className="mt-1 text-sm font-semibold text-gray-500">{selectedService.description}</p>
            </div>
            <button
              type="button"
              onClick={() => updateService("active", !selectedService.active)}
              className={cx(
                "min-h-11 rounded-2xl px-5 text-sm font-black transition",
                selectedService.active ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-500 hover:text-white" : "bg-gray-200 text-gray-500 hover:bg-neuro-blue hover:text-white",
              )}
            >
              {selectedService.active ? "Activo" : "Activar"}
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <AdminNumberField label="Precio total" value={selectedService.price} onChange={(value) => updateService("price", value)} prefix="RD$" />
            <AdminNumberField label="Depósito requerido" value={selectedService.deposit} onChange={(value) => updateService("deposit", value)} prefix="RD$" />
            <AdminNumberField label="Duración en minutos" value={selectedService.duration} onChange={(value) => updateService("duration", value)} />
            <label className="block">
              <span className="mb-2 block text-sm font-black text-gray-700">Categoría</span>
              <input
                value={selectedService.category}
                onChange={(event) => updateService("category", event.target.value)}
                className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="mb-2 block text-sm font-black text-gray-700">Descripción corta</span>
              <textarea
                rows="3"
                value={selectedService.description}
                onChange={(event) => updateService("description", event.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => updateService("onlineBooking", !selectedService.onlineBooking)}
              className={cx(
                "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-4 font-black transition",
                selectedService.onlineBooking
                  ? "border-neuro-blue bg-neuro-blue text-white shadow-glow"
                  : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-neuro-blue",
              )}
            >
              <CalendarCheck className="h-5 w-5" />
              {selectedService.onlineBooking ? "Reservable online" : "No reservable online"}
            </button>
            <button type="button" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-neuro-pink px-4 font-black text-white shadow-pink transition hover:-translate-y-0.5 hover:bg-neuro-blue">
              Guardar precio
              <CheckCircle2 className="h-5 w-5" />
            </button>
          </div>
        </section>
      </div>

      <section className="rounded-[1.8rem] border border-white/80 bg-white/86 p-4 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-2xl font-black text-neuro-blue">Ofertas y descuentos</h2>
            <p className="text-sm font-semibold text-gray-500">Crea códigos promocionales por porcentaje o monto fijo para campañas y familias.</p>
          </div>
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-xs font-black text-neuro-pink">
            <Tag className="h-4 w-4" />
            Descuentos visibles al agendar
          </span>
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[380px_1fr]">
          <div className="rounded-[1.5rem] border border-gray-200 bg-gray-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-pink">Nueva oferta</p>
            <div className="mt-4 space-y-4">
              <ProfileInput label="Nombre de la oferta" value={offerDraft.title} onChange={(value) => setOfferDraft((draft) => ({ ...draft, title: value }))} />
              <ProfileInput label="Código" value={offerDraft.code} onChange={(value) => setOfferDraft((draft) => ({ ...draft, code: value }))} />
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Servicio</span>
                <select
                  value={offerDraft.service}
                  onChange={(event) => setOfferDraft((draft) => ({ ...draft, service: event.target.value }))}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.name}>{service.name}</option>
                  ))}
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-black text-gray-700">Tipo</span>
                  <select
                    value={offerDraft.discountType}
                    onChange={(event) => setOfferDraft((draft) => ({ ...draft, discountType: event.target.value }))}
                    className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue"
                  >
                    <option>Porcentaje</option>
                    <option>Monto fijo</option>
                  </select>
                </label>
                <AdminNumberField label="Valor" value={offerDraft.discountValue} onChange={(value) => setOfferDraft((draft) => ({ ...draft, discountValue: value }))} />
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-gray-700">Válida hasta</span>
                <input
                  type="date"
                  value={offerDraft.validUntil}
                  onChange={(event) => setOfferDraft((draft) => ({ ...draft, validUntil: event.target.value }))}
                  className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue"
                />
              </label>
              <button type="button" onClick={addOffer} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-5 font-black text-white shadow-glow transition hover:bg-neuro-pink">
                Agregar oferta
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {offers.map((offer) => (
              <article key={offer.id} className="rounded-[1.5rem] border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-pink-50 px-3 py-1 text-[0.68rem] font-black text-neuro-pink">{offer.code}</span>
                    <h3 className="mt-3 text-xl font-black text-gray-950">{offer.title}</h3>
                    <p className="text-sm font-semibold text-gray-500">{offer.service}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateOffer(offer.id, "active", !offer.active)}
                    className={cx("rounded-full px-3 py-1 text-xs font-black", offer.active ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-500")}
                  >
                    {offer.active ? "Activa" : "Pausada"}
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-gray-50 p-3">
                    <p className="text-xs font-black uppercase tracking-wide text-gray-500">Descuento</p>
                    <p className="mt-1 text-lg font-black text-neuro-blue">
                      {offer.discountType === "Porcentaje" ? `${offer.discountValue}%` : formatMoney(offer.discountValue)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-gray-50 p-3">
                    <p className="text-xs font-black uppercase tracking-wide text-gray-500">Hasta</p>
                    <p className="mt-1 text-lg font-black text-neuro-blue">{offer.validUntil}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

function SettingsView({ role, darkMode, setDarkMode, soundSettings, setSoundSettings, professionalProfile, setProfessionalProfile }) {
  const [clinicSettings, setClinicSettings] = useState({
    clinicName: "Neurobaby RD",
    address: "C/ Ramón A. Castillo #8-A, Alma Rosa I",
    publicPhone: "809-466-6238",
    whatsapp: "829-546-6237",
    email: "neurobabypsicologia@gmail.com",
    timezone: "America/Santo_Domingo",
  });
  const [bookingSettings, setBookingSettings] = useState({
    minNoticeHours: 24,
    maxAdvanceDays: 30,
    cancellationHours: 24,
    requireDeposit: true,
    allowReschedule: true,
    autoConfirmPaid: false,
    waitlistEnabled: true,
  });
  const [paymentSettings, setPaymentSettings] = useState({
    defaultDeposit: 1500,
    bookingFee: 0,
    taxPercent: 0,
    receiptRequired: true,
    bankTransferEnabled: true,
    cashEnabled: false,
  });
  const [notificationSettings, setNotificationSettings] = useState({
    emailConfirmations: true,
    whatsappReminders: true,
    adminAlerts: true,
    specialistAlerts: true,
    reminderHours: 24,
    followUpHours: 48,
  });
  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    sessionTimeout: 30,
    auditLogs: true,
    restrictExports: true,
  });
  const [settingsMessage, setSettingsMessage] = useState("Configuración lista para guardar.");
  const [activeSettingsSection, setActiveSettingsSection] = useState("settings-profile");
  const settingsToneOptions = [
    { value: "operativo", label: "Operativo claro", text: "Tres notas rápidas para administración." },
    { value: "suave", label: "Suave clínico", text: "Más calmado para sesiones y especialistas." },
    { value: "campanita", label: "Campanita alegre", text: "Ligero y visible sin sentirse pesado." },
    { value: "calma", label: "Calma profunda", text: "Bajo, cálido y poco invasivo." },
  ];
  const darkPanel = "border-white/10 bg-[#0b1b2d]/92 text-white shadow-black/20";
  const lightPanel = "border-white/80 bg-white/86 text-gray-950 shadow-neuro-blue/5";
  const glassPanelClass = cx("rounded-[1.8rem] border p-5 shadow-xl backdrop-blur-xl sm:p-7", darkMode ? darkPanel : lightPanel);
  const softFieldClass = darkMode ? "border-white/10 bg-white/7 text-blue-50" : "border-gray-200 bg-gray-50 text-gray-950";
  const mutedTextClass = darkMode ? "text-slate-300" : "text-gray-500";
  const headingTextClass = darkMode ? "text-blue-100" : "text-neuro-blue";

  const updateSetting = (setter, field, value) => {
    setter((current) => ({ ...current, [field]: value }));
  };

  const saveSettings = (label = "Configuración guardada visualmente.") => {
    setSettingsMessage(label);
  };

  const resetSettings = () => {
    setBookingSettings({
      minNoticeHours: 24,
      maxAdvanceDays: 30,
      cancellationHours: 24,
      requireDeposit: true,
      allowReschedule: true,
      autoConfirmPaid: false,
      waitlistEnabled: true,
    });
    setPaymentSettings({
      defaultDeposit: 1500,
      bookingFee: 0,
      taxPercent: 0,
      receiptRequired: true,
      bankTransferEnabled: true,
      cashEnabled: false,
    });
    setSettingsMessage("Ajustes de reservas y pagos restaurados.");
  };

  const appleSettingSections = [
    { id: "settings-profile", label: "Perfil", text: "Información profesional", icon: UserRound, tone: "bg-gray-100 text-gray-700", roles: ["admin", "specialist"] },
    { id: "settings-appearance", label: "Pantalla", text: darkMode ? "Modo oscuro activo" : "Modo claro activo", icon: darkMode ? Moon : Sun, tone: "bg-blue-100 text-neuro-blue", roles: ["admin", "specialist"] },
    { id: "settings-booking", label: "Reservas", text: role === "admin" ? "Reglas, depósito y reprogramación" : "Reprogramación y agenda", icon: CalendarCheck, tone: "bg-blue-100 text-neuro-blue", roles: ["admin", "specialist"] },
    { id: "settings-notifications", label: "Notificaciones", text: "Sonido, WhatsApp y alertas", icon: Bell, tone: "bg-pink-100 text-neuro-pink", roles: ["admin", "specialist"] },
    { id: "settings-security", label: "Seguridad", text: role === "admin" ? "Roles, sesión y auditoría" : "Sesión y acceso", icon: KeyRound, tone: "bg-yellow-100 text-yellow-700", roles: ["admin", "specialist"] },
    { id: "settings-clinic", label: "Clínica", text: "Datos públicos y contacto", icon: Building2, tone: "bg-pink-100 text-neuro-pink", roles: ["admin"] },
    { id: "settings-payments", label: "Pagos", text: "Cobros y comprobantes", icon: CreditCard, tone: "bg-emerald-100 text-emerald-700", roles: ["admin"] },
    { id: "settings-system", label: "Sistema", text: "Usuarios, respaldo y recibos", icon: ShieldCheck, tone: "bg-blue-100 text-neuro-blue", roles: ["admin"] },
    { id: "settings-actions", label: "Acciones", text: "Guardar, exportar y limpiar", icon: Save, tone: "bg-emerald-100 text-emerald-700", roles: ["admin"] },
  ];
  const visibleSettingSections = appleSettingSections.filter((item) => item.roles.includes(role));
  const activeSetting = visibleSettingSections.find((item) => item.id === activeSettingsSection) || visibleSettingSections[0];
  const activeSettingsId = activeSetting.id;

  return (
    <div className="space-y-3">
      <SectionTitle
        title="Configuración"
        text="Ajusta la experiencia visual del portal para administración y especialistas sin cambiar el sitio público."
        compact
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_270px]">
        <aside className={cx("order-1 self-start rounded-[1.6rem] border p-2.5 shadow-xl backdrop-blur-xl xl:sticky xl:top-0 xl:order-2", darkMode ? "border-white/10 bg-[#071424]/95 shadow-black/30" : "border-white/80 bg-white/88 shadow-neuro-blue/5")}>
          <div className="flex items-center gap-2 px-1">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-neuro-blue text-white shadow-glow">
              <Settings className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-neuro-pink">Ajustes</p>
              <h2 className={cx("text-base font-black leading-tight", headingTextClass)}>{professionalProfile.fullName}</h2>
            </div>
          </div>

          <div className={cx("mt-2 rounded-[1.2rem] p-2.5", darkMode ? "bg-white/7 text-blue-50" : "bg-blue-50 text-gray-950")}>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/90 text-neuro-blue shadow-sm">
                <UserRound className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className={cx("truncate text-sm font-black leading-tight", darkMode ? "text-white" : "text-gray-950")}>{professionalProfile.specialty}</p>
                <p className={cx("truncate text-[0.68rem] font-bold", mutedTextClass)}>{professionalProfile.room} • {professionalProfile.experience}</p>
              </div>
            </div>
          </div>

          <nav className="mt-2.5 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1" aria-label="Secciones de configuración">
            {visibleSettingSections.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSettingsSection(item.id)}
                className={cx(
                  "group flex w-full items-center gap-2.5 rounded-[1.1rem] px-2.5 py-2 text-left transition",
                  activeSettingsId === item.id
                    ? darkMode
                      ? "bg-white/12 shadow-lg shadow-black/20"
                      : "bg-blue-50 shadow-sm"
                    : darkMode
                      ? "hover:bg-white/8"
                      : "hover:bg-blue-50",
                )}
              >
                <span className={cx("grid h-8 w-8 shrink-0 place-items-center rounded-xl transition group-hover:scale-105", item.tone)}>
                  <item.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className={cx("block text-xs font-black leading-tight", darkMode ? "text-white" : "text-gray-900")}>{item.label}</span>
                  <span className={cx("block truncate text-[0.67rem] font-semibold leading-tight", mutedTextClass)}>{item.text}</span>
                </span>
                <ChevronRight className={cx("ml-auto h-3.5 w-3.5 transition", activeSettingsId === item.id ? "opacity-100" : "opacity-0 group-hover:opacity-50")} />
              </button>
            ))}
          </nav>

          <div className={cx("mt-2.5 rounded-[1.1rem] p-2.5", darkMode ? "bg-gradient-to-br from-white/12 to-neuro-pink/10" : "bg-gradient-to-br from-blue-50 to-pink-50")}>
            <p className={cx("text-[0.65rem] font-black uppercase tracking-[0.18em]", headingTextClass)}>Página actual</p>
            <p className={cx("mt-1 text-[0.72rem] font-bold leading-4", mutedTextClass)}>{activeSetting.label}: {settingsMessage}</p>
          </div>
        </aside>

        <div key={activeSettingsId} className="settings-book-page order-2 space-y-4 xl:order-1">
      <div id="settings-appearance" className={cx("scroll-mt-8 grid gap-4 2xl:grid-cols-[1fr_300px]", activeSettingsId !== "settings-appearance" && "hidden")}>
        <section className={glassPanelClass}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className={cx("grid h-14 w-14 shrink-0 place-items-center rounded-2xl", darkMode ? "bg-neuro-navy text-neuro-yellow" : "bg-blue-100 text-neuro-blue")}>
                {darkMode ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
              </span>
              <div>
                <h2 className={cx("text-2xl font-black", darkMode ? "text-white" : "text-gray-950")}>Modo oscuro cómodo</h2>
                <p className={cx("mt-2 max-w-2xl text-sm font-semibold leading-6", mutedTextClass)}>
                  Reduce el brillo del fondo, baja el contraste agresivo y mantiene las acciones principales visibles para trabajar más tiempo con menos cansancio visual.
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label={darkMode ? "Desactivar modo oscuro" : "Activar modo oscuro"}
              aria-pressed={darkMode}
              onClick={() => setDarkMode((value) => !value)}
              className={cx(
                "relative h-14 w-28 rounded-full p-1 transition-all duration-300",
                darkMode ? "bg-neuro-navy shadow-lg shadow-neuro-blue/20" : "bg-blue-100 shadow-inner",
              )}
            >
              <span
                className={cx(
                  "grid h-12 w-12 place-items-center rounded-full bg-white text-neuro-blue shadow-lg transition-all duration-300",
                  darkMode ? "translate-x-14 text-neuro-pink" : "translate-x-0",
                )}
              >
                {darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </span>
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Tema actual", darkMode ? "Oscuro" : "Claro"],
              ["Rol activo", role === "admin" ? "Administración" : "Especialista"],
              ["Estado", "Solo visual"],
            ].map(([label, value]) => (
              <div key={label} className={cx("rounded-[1.4rem] border p-4", softFieldClass)}>
                <p className={cx("text-xs font-black uppercase tracking-[0.18em]", mutedTextClass)}>{label}</p>
                <p className={cx("mt-2 text-xl font-black", headingTextClass)}>{value}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className={cx("rounded-[1.8rem] border p-6 shadow-xl backdrop-blur-xl", darkMode ? darkPanel : lightPanel)}>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Vista previa</p>
          <div className={cx("mt-5 rounded-[1.6rem] p-5 transition-colors", darkMode ? "bg-[#0f2338] text-white" : "bg-blue-50 text-gray-950")}>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-neuro-blue text-white">
                <CalendarCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="font-black">Cita confirmada</p>
                <p className={cx("text-sm font-semibold", darkMode ? "text-blue-100" : "text-gray-500")}>Pago verificado y familia notificada.</p>
              </div>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/30">
              <div className="h-full w-3/4 rounded-full bg-neuro-pink" />
            </div>
          </div>
          <p className={cx("mt-5 text-sm font-semibold leading-6", mutedTextClass)}>
            Este cambio aplica al portal administrativo completo, para ambos roles. La landing pública se mantiene igual.
          </p>
        </aside>
      </div>

      <section id="settings-clinic" className={cx("scroll-mt-8", activeSettingsId !== "settings-clinic" && "hidden", glassPanelClass)}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Clínica</p>
            <h2 className={cx("mt-2 text-3xl font-black", headingTextClass)}>Información general</h2>
            <p className={cx("mt-2 max-w-2xl text-sm font-semibold leading-6", mutedTextClass)}>
              Datos centrales que luego se usarán para comprobantes, correos, WhatsApp y perfil público.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => saveSettings("Logo preparado para actualizar.")} className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-blue-50 px-4 text-sm font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white">
              <UploadCloud className="h-4 w-4" />
              Subir logo
            </button>
            <button type="button" onClick={() => saveSettings("Enlace del portal copiado visualmente.")} className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-gray-100 px-4 text-sm font-black text-gray-600 transition hover:bg-neuro-pink hover:text-white">
              <Copy className="h-4 w-4" />
              Copiar enlace
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          <ProfileInput label="Nombre de la clínica" value={clinicSettings.clinicName} onChange={(value) => updateSetting(setClinicSettings, "clinicName", value)} />
          <ProfileInput label="Correo público" value={clinicSettings.email} onChange={(value) => updateSetting(setClinicSettings, "email", value)} type="email" />
          <ProfileInput label="Teléfono principal" value={clinicSettings.publicPhone} onChange={(value) => updateSetting(setClinicSettings, "publicPhone", value)} />
          <ProfileInput label="WhatsApp" value={clinicSettings.whatsapp} onChange={(value) => updateSetting(setClinicSettings, "whatsapp", value)} />
          <ProfileInput label="Zona horaria" value={clinicSettings.timezone} onChange={(value) => updateSetting(setClinicSettings, "timezone", value)} />
          <ProfileInput label="Dirección" value={clinicSettings.address} onChange={(value) => updateSetting(setClinicSettings, "address", value)} />
        </div>
      </section>

      <div className={cx("grid gap-4", !["settings-booking", "settings-payments"].includes(activeSettingsId) && "hidden")}>
        <section id="settings-booking" className={cx("scroll-mt-8", activeSettingsId !== "settings-booking" && "hidden", glassPanelClass)}>
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-neuro-blue">
              <CalendarCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className={cx("text-2xl font-black", headingTextClass)}>Reglas de reservas</h2>
              <p className={cx("mt-1 text-sm font-semibold leading-6", mutedTextClass)}>Controla cómo se agenda, cancela y reprograma.</p>
            </div>
          </div>

          {role === "admin" ? (
            <>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <AdminNumberField label="Anticipación mínima" value={bookingSettings.minNoticeHours} onChange={(value) => updateSetting(setBookingSettings, "minNoticeHours", value)} />
                <AdminNumberField label="Días máximos" value={bookingSettings.maxAdvanceDays} onChange={(value) => updateSetting(setBookingSettings, "maxAdvanceDays", value)} />
                <AdminNumberField label="Cancelación previa" value={bookingSettings.cancellationHours} onChange={(value) => updateSetting(setBookingSettings, "cancellationHours", value)} />
              </div>

              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                <SettingToggle darkMode={darkMode} label="Requerir depósito para reservar" text="No permite enviar solicitud sin comprobante." checked={bookingSettings.requireDeposit} onChange={() => updateSetting(setBookingSettings, "requireDeposit", !bookingSettings.requireDeposit)} />
                <SettingToggle darkMode={darkMode} label="Permitir reprogramación" text="Los especialistas pueden solicitar cambios a administración." checked={bookingSettings.allowReschedule} onChange={() => updateSetting(setBookingSettings, "allowReschedule", !bookingSettings.allowReschedule)} />
                <SettingToggle darkMode={darkMode} label="Lista de espera" text="Guarda familias interesadas en horarios ocupados." checked={bookingSettings.waitlistEnabled} onChange={() => updateSetting(setBookingSettings, "waitlistEnabled", !bookingSettings.waitlistEnabled)} />
                <SettingToggle darkMode={darkMode} label="Confirmar automáticamente si el pago está validado" text="Úsalo solo cuando el backend verifique depósitos." checked={bookingSettings.autoConfirmPaid} onChange={() => updateSetting(setBookingSettings, "autoConfirmPaid", !bookingSettings.autoConfirmPaid)} />
              </div>
            </>
          ) : (
            <div className="mt-5 grid gap-3 lg:grid-cols-2">
              <SettingToggle darkMode={darkMode} label="Solicitar reprogramación" text="Tus cambios pasan a aprobación administrativa." checked={bookingSettings.allowReschedule} onChange={() => updateSetting(setBookingSettings, "allowReschedule", !bookingSettings.allowReschedule)} />
              <SettingToggle darkMode={darkMode} label="Ver solo mi agenda" text="Oculta citas de otros especialistas en calendario." checked onChange={() => saveSettings("La vista de especialista queda enfocada en su agenda.")} />
              <div className={cx("rounded-[1.25rem] border p-4 lg:col-span-2", darkMode ? "border-white/10 bg-white/7" : "border-blue-100 bg-blue-50")}>
                <p className={cx("text-sm font-black", darkMode ? "text-white" : "text-gray-950")}>Límite clínico</p>
                <p className={cx("mt-1 text-xs font-semibold leading-5", mutedTextClass)}>Los especialistas pueden solicitar cambios dentro de los próximos 7 días; administración aprueba el movimiento final.</p>
              </div>
            </div>
          )}
        </section>

        <section id="settings-payments" className={cx("scroll-mt-8", activeSettingsId !== "settings-payments" && "hidden", glassPanelClass)}>
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CreditCard className="h-6 w-6" />
            </span>
            <div>
              <h2 className={cx("text-2xl font-black", headingTextClass)}>Pagos y depósitos</h2>
              <p className={cx("mt-1 text-sm font-semibold leading-6", mutedTextClass)}>Ajustes de cobro, comprobantes y métodos de pago.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <AdminNumberField label="Depósito base" value={paymentSettings.defaultDeposit} onChange={(value) => updateSetting(setPaymentSettings, "defaultDeposit", value)} prefix="RD$" />
            <AdminNumberField label="Cargo reserva" value={paymentSettings.bookingFee} onChange={(value) => updateSetting(setPaymentSettings, "bookingFee", value)} prefix="RD$" />
            <AdminNumberField label="Impuesto %" value={paymentSettings.taxPercent} onChange={(value) => updateSetting(setPaymentSettings, "taxPercent", value)} />
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <SettingToggle darkMode={darkMode} label="Comprobante obligatorio" text="La familia debe subir captura del depósito." checked={paymentSettings.receiptRequired} onChange={() => updateSetting(setPaymentSettings, "receiptRequired", !paymentSettings.receiptRequired)} />
            <SettingToggle darkMode={darkMode} label="Transferencia bancaria" text="Muestra datos de bancos en el formulario." checked={paymentSettings.bankTransferEnabled} onChange={() => updateSetting(setPaymentSettings, "bankTransferEnabled", !paymentSettings.bankTransferEnabled)} />
            <SettingToggle darkMode={darkMode} label="Pago en efectivo" text="Permite marcar citas como pago presencial." checked={paymentSettings.cashEnabled} onChange={() => updateSetting(setPaymentSettings, "cashEnabled", !paymentSettings.cashEnabled)} />
          </div>
        </section>
      </div>

      <div className={cx("grid gap-4", !["settings-notifications", "settings-security"].includes(activeSettingsId) && "hidden")}>
        <section id="settings-notifications" className={cx("scroll-mt-8", activeSettingsId !== "settings-notifications" && "hidden", glassPanelClass)}>
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pink-100 text-neuro-pink">
              <Bell className="h-6 w-6" />
            </span>
            <div>
              <h2 className={cx("text-2xl font-black", headingTextClass)}>Notificaciones y sonido</h2>
              <p className={cx("mt-1 text-sm font-semibold leading-6", mutedTextClass)}>Controla avisos, recordatorios y el sonido que escucha cada rol.</p>
            </div>
          </div>

          <div className={cx("mt-6 rounded-[1.5rem] border p-4", darkMode ? "border-white/10 bg-white/7" : "border-blue-100 bg-blue-50/70")}>
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className={cx("text-lg font-black", darkMode ? "text-white" : "text-gray-950")}>Sonido personalizado</p>
                <p className={cx("mt-1 text-sm font-semibold leading-6", mutedTextClass)}>
                  Puedes apagarlo por completo o elegir un tono distinto para administración y especialistas. El navegador solo lo reproduce después de una interacción.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playRoleSound(role, soundSettings);
                  saveSettings(soundSettings.enabled ? "Sonido de prueba reproducido." : "El sonido está desactivado.");
                }}
                className={cx(
                  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 text-sm font-black transition hover:-translate-y-0.5",
                  soundSettings.enabled ? "bg-neuro-blue text-white shadow-glow hover:bg-neuro-pink" : "bg-gray-200 text-gray-500 hover:bg-gray-300",
                )}
              >
                <Volume2 className="h-4 w-4" />
                Probar sonido
              </button>
            </div>

            <div className="mt-5 grid gap-3">
              <SettingToggle
                label="Sonidos de alerta"
                text={soundSettings.enabled ? "Activos para nuevas citas, pagos, DGII e inventario." : "Silenciado: las notificaciones siguen llegando sin audio."}
                checked={soundSettings.enabled}
                onChange={() => {
                  setSoundSettings((current) => ({ ...current, enabled: !current.enabled }));
                  saveSettings(soundSettings.enabled ? "Sonidos desactivados." : "Sonidos activados.");
                }}
                darkMode={darkMode}
              />
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <SoundSelect
                label="Tono administración"
                value={soundSettings.adminTone}
                options={settingsToneOptions}
                onChange={(value) => setSoundSettings((current) => ({ ...current, adminTone: value }))}
                darkMode={darkMode}
              />
              <SoundSelect
                label="Tono especialista"
                value={soundSettings.specialistTone}
                options={settingsToneOptions}
                onChange={(value) => setSoundSettings((current) => ({ ...current, specialistTone: value }))}
                darkMode={darkMode}
              />
            </div>

            <label className="mt-5 block">
              <span className={cx("mb-2 block text-sm font-black", darkMode ? "text-blue-100" : "text-gray-700")}>Volumen de alerta</span>
              <input
                type="range"
                min="10"
                max="100"
                value={soundSettings.volume}
                onChange={(event) => setSoundSettings((current) => ({ ...current, volume: Number(event.target.value) }))}
                className="w-full accent-[#0066a6]"
              />
              <span className={cx("mt-1 block text-xs font-black uppercase tracking-[0.16em]", mutedTextClass)}>{soundSettings.volume}% de volumen</span>
            </label>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <AdminNumberField label="Recordatorio antes" value={notificationSettings.reminderHours} onChange={(value) => updateSetting(setNotificationSettings, "reminderHours", value)} />
            <AdminNumberField label="Seguimiento después" value={notificationSettings.followUpHours} onChange={(value) => updateSetting(setNotificationSettings, "followUpHours", value)} />
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <SettingToggle darkMode={darkMode} label="Confirmaciones por correo" text="Envía estado de cita y código público." checked={notificationSettings.emailConfirmations} onChange={() => updateSetting(setNotificationSettings, "emailConfirmations", !notificationSettings.emailConfirmations)} />
            <SettingToggle darkMode={darkMode} label="Recordatorios WhatsApp" text="Prepara mensajes para recordatorios automáticos." checked={notificationSettings.whatsappReminders} onChange={() => updateSetting(setNotificationSettings, "whatsappReminders", !notificationSettings.whatsappReminders)} />
            <SettingToggle darkMode={darkMode} label="Alertas a administración" text="Avisa cuando llegue pago o reprogramación." checked={notificationSettings.adminAlerts} onChange={() => updateSetting(setNotificationSettings, "adminAlerts", !notificationSettings.adminAlerts)} />
            <SettingToggle darkMode={darkMode} label="Alertas a especialistas" text="Notifica cambios aprobados de agenda." checked={notificationSettings.specialistAlerts} onChange={() => updateSetting(setNotificationSettings, "specialistAlerts", !notificationSettings.specialistAlerts)} />
          </div>
        </section>

        <section id="settings-security" className={cx("scroll-mt-8", activeSettingsId !== "settings-security" && "hidden", glassPanelClass)}>
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-100 text-yellow-700">
              <KeyRound className="h-6 w-6" />
            </span>
            <div>
              <h2 className={cx("text-2xl font-black", headingTextClass)}>Seguridad y roles</h2>
              <p className={cx("mt-1 text-sm font-semibold leading-6", mutedTextClass)}>Controles para acceso administrativo, auditoría y exportaciones.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <AdminNumberField label="Sesión expira en min" value={securitySettings.sessionTimeout} onChange={(value) => updateSetting(setSecuritySettings, "sessionTimeout", value)} />
            <button type="button" onClick={() => saveSettings("Solicitud de cambio de contraseña preparada.")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-5 font-black text-white shadow-glow transition hover:bg-neuro-pink">
              <KeyRound className="h-5 w-5" />
              Cambiar contraseña
            </button>
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <SettingToggle darkMode={darkMode} label="Doble verificación" text="Añade segundo paso para administradores." checked={securitySettings.twoFactor} onChange={() => updateSetting(setSecuritySettings, "twoFactor", !securitySettings.twoFactor)} />
            {role === "admin" ? (
              <>
                <SettingToggle darkMode={darkMode} label="Auditoría activa" text="Registra cambios de citas, pagos y horarios." checked={securitySettings.auditLogs} onChange={() => updateSetting(setSecuritySettings, "auditLogs", !securitySettings.auditLogs)} />
                <SettingToggle darkMode={darkMode} label="Restringir exportaciones" text="Solo admin puede descargar información sensible." checked={securitySettings.restrictExports} onChange={() => updateSetting(setSecuritySettings, "restrictExports", !securitySettings.restrictExports)} />
              </>
            ) : (
              <div className={cx("rounded-[1.25rem] border p-4", darkMode ? "border-white/10 bg-white/7" : "border-blue-100 bg-blue-50")}>
                <p className={cx("text-sm font-black", darkMode ? "text-white" : "text-gray-950")}>Permisos limitados</p>
                <p className={cx("mt-1 text-xs font-semibold leading-5", mutedTextClass)}>Puedes editar perfil, sonido, sesión y solicitudes de agenda. Finanzas, pagos y usuarios quedan en administración.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section id="settings-system" className={cx("scroll-mt-8", activeSettingsId !== "settings-system" && "hidden", glassPanelClass)}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Administración</p>
            <h2 className={cx("mt-2 text-3xl font-black", headingTextClass)}>Roles, integraciones y mantenimiento</h2>
            <p className={cx("mt-2 max-w-2xl text-sm font-semibold leading-6", mutedTextClass)}>
              Accesos rápidos para preparar usuarios, auditar cambios, probar mensajes y respaldar información cuando conectemos el backend.
            </p>
          </div>
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-neuro-blue">
            <ShieldCheck className="h-4 w-4" />
            Acceso protegido
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <button type="button" onClick={() => saveSettings("Panel de usuarios preparado.")} className="group rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4 text-left transition hover:-translate-y-1 hover:border-neuro-blue/30 hover:bg-white hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-100 text-neuro-blue transition group-hover:bg-neuro-blue group-hover:text-white">
              <UserCog className="h-5 w-5" />
            </span>
            <p className="mt-4 text-lg font-black text-gray-950">Usuarios y roles</p>
            <p className="mt-1 text-sm font-semibold leading-5 text-gray-500">Invitar admin, recepción o especialista.</p>
          </button>
          <button type="button" onClick={() => saveSettings("Prueba de correo y WhatsApp preparada.")} className="group rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4 text-left transition hover:-translate-y-1 hover:border-neuro-blue/30 hover:bg-white hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pink-100 text-neuro-pink transition group-hover:bg-neuro-pink group-hover:text-white">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-4 text-lg font-black text-gray-950">Enviar prueba</p>
            <p className="mt-1 text-sm font-semibold leading-5 text-gray-500">Verifica plantillas y recordatorios.</p>
          </button>
          <button type="button" onClick={() => saveSettings("Respaldo clínico programado visualmente.")} className="group rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4 text-left transition hover:-translate-y-1 hover:border-neuro-blue/30 hover:bg-white hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
              <Download className="h-5 w-5" />
            </span>
            <p className="mt-4 text-lg font-black text-gray-950">Respaldo</p>
            <p className="mt-1 text-sm font-semibold leading-5 text-gray-500">Exportar citas, pagos y horarios.</p>
          </button>
          <button type="button" onClick={() => saveSettings("Información fiscal lista para comprobantes.")} className="group rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4 text-left transition hover:-translate-y-1 hover:border-neuro-blue/30 hover:bg-white hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-100 text-yellow-700 transition group-hover:bg-neuro-yellow group-hover:text-neuro-navy">
              <Building2 className="h-5 w-5" />
            </span>
            <p className="mt-4 text-lg font-black text-gray-950">Datos fiscales</p>
            <p className="mt-1 text-sm font-semibold leading-5 text-gray-500">RNC, recibos y formato de factura.</p>
          </button>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <button type="button" onClick={() => saveSettings("Auditoría abierta visualmente.")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-blue-50 px-4 text-sm font-black text-neuro-blue transition hover:bg-neuro-blue hover:text-white">
            <Eye className="h-4 w-4" />
            Ver auditoría
          </button>
          <button type="button" onClick={() => saveSettings("Plantillas de recibos listas para editar.")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gray-100 px-4 text-sm font-black text-gray-600 transition hover:bg-neuro-blue hover:text-white">
            <Printer className="h-4 w-4" />
            Plantillas de recibo
          </button>
          <button type="button" onClick={() => saveSettings("Reglas de ofertas revisadas.")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-pink-50 px-4 text-sm font-black text-neuro-pink transition hover:bg-neuro-pink hover:text-white">
            <Percent className="h-4 w-4" />
            Revisar ofertas
          </button>
        </div>
      </section>

      <section id="settings-actions" className={cx("scroll-mt-8", activeSettingsId !== "settings-actions" && "hidden", glassPanelClass)}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Acciones rápidas</p>
            <h2 className={cx("mt-2 text-3xl font-black", headingTextClass)}>Herramientas del sistema</h2>
            <p className={cx("mt-2 text-sm font-semibold", mutedTextClass)}>{settingsMessage}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <SettingsActionButton icon={Save} label="Guardar todo" onClick={() => saveSettings("Todos los cambios quedaron guardados visualmente.")} />
            <SettingsActionButton icon={RotateCcw} label="Restaurar" onClick={resetSettings} muted />
            <SettingsActionButton icon={Download} label="Exportar config" onClick={() => saveSettings("Exportación de configuración preparada.")} muted />
            <SettingsActionButton icon={Trash2} label="Limpiar caché" onClick={() => saveSettings("Caché visual limpiada.")} danger />
          </div>
        </div>
      </section>

      <section id="settings-profile" className={cx("scroll-mt-8", activeSettingsId !== "settings-profile" && "hidden", glassPanelClass)}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neuro-pink">Perfil profesional</p>
            <h2 className={cx("mt-2 text-3xl font-black", headingTextClass)}>Editar información profesional</h2>
            <p className={cx("mt-2 max-w-2xl text-sm font-semibold leading-6", mutedTextClass)}>
              Mantén actualizados los datos visibles del portal. Por ahora se guarda de forma visual; luego lo conectamos al backend.
            </p>
          </div>
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-neuro-blue">
            <UserRound className="h-4 w-4" />
            {role === "admin" ? "Administración" : "Especialista"}
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <ProfileInput label="Nombre completo" value={professionalProfile.fullName} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, fullName: value }))} />
          <ProfileInput label="Especialidad / Cargo" value={professionalProfile.specialty} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, specialty: value }))} />
          <ProfileInput label="Licencia profesional" value={professionalProfile.license} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, license: value }))} />
          <ProfileInput label="Correo profesional" value={professionalProfile.email} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, email: value }))} type="email" />
          <ProfileInput label="Teléfono" value={professionalProfile.phone} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, phone: value }))} />
          <ProfileInput label="Consultorio / Área" value={professionalProfile.room} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, room: value }))} />
          <ProfileInput label="Experiencia" value={professionalProfile.experience} onChange={(value) => setProfessionalProfile((profile) => ({ ...profile, experience: value }))} />
          <label className="md:col-span-2">
            <span className="mb-2 block text-sm font-black text-gray-700">Biografía breve</span>
            <textarea
              rows="4"
              value={professionalProfile.bio}
              onChange={(event) => setProfessionalProfile((profile) => ({ ...profile, bio: event.target.value }))}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="rounded-[1.4rem] bg-blue-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-blue">Vista del perfil</p>
            <p className="mt-2 text-xl font-black text-gray-950">{professionalProfile.fullName}</p>
            <p className="text-sm font-semibold text-gray-600">{professionalProfile.specialty} • {professionalProfile.experience}</p>
          </div>
          <button type="button" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 font-black text-white shadow-glow transition hover:bg-neuro-pink">
            Guardar cambios
            <CheckCircle2 className="h-5 w-5" />
          </button>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}

function AdminNumberField({ label, value, onChange, prefix = "" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-gray-700">{label}</span>
      <span className="flex min-h-12 items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-neuro-blue focus-within:bg-white">
        {prefix && <span className="text-sm font-black text-neuro-blue">{prefix}</span>}
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) => onChange(Number(event.target.value || 0))}
          className="w-full bg-transparent text-sm font-semibold outline-none"
        />
      </span>
    </label>
  );
}

function SettingToggle({ label, text, checked, onChange, darkMode = false }) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={onChange}
      className={cx(
        "flex items-center justify-between gap-4 rounded-[1.25rem] border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-sm",
        darkMode
          ? "border-white/10 bg-white/6 hover:border-neuro-blue/35 hover:bg-white/10"
          : "border-gray-200/70 bg-white/78 hover:border-neuro-blue/20 hover:bg-blue-50/70",
      )}
    >
      <span>
        <span className={cx("block text-sm font-black", darkMode ? "text-white" : "text-gray-950")}>{label}</span>
        <span className={cx("mt-1 block text-xs font-semibold leading-5", darkMode ? "text-slate-300" : "text-gray-500")}>{text}</span>
      </span>
      <span className={cx("relative h-8 w-14 shrink-0 rounded-full p-1 transition", checked ? "bg-neuro-blue shadow-glow" : "bg-gray-300")}>
        <span className={cx("block h-6 w-6 rounded-full bg-white shadow transition-transform duration-300", checked ? "translate-x-6" : "translate-x-0")} />
      </span>
    </button>
  );
}

function SoundSelect({ label, value, options, onChange, darkMode = false }) {
  const selected = options.find((item) => item.value === value) || options[0];

  return (
    <label className="block">
      <span className={cx("mb-2 block text-sm font-black", darkMode ? "text-blue-100" : "text-gray-700")}>{label}</span>
      <span className={cx("block rounded-[1.35rem] border p-3 transition focus-within:border-neuro-blue", darkMode ? "border-white/10 bg-[#071424]/70" : "border-gray-200 bg-white")}>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cx("min-h-11 w-full rounded-2xl border-0 bg-transparent text-sm font-black outline-none", darkMode ? "text-white" : "text-gray-950")}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-gray-950">
              {option.label}
            </option>
          ))}
        </select>
        <span className={cx("mt-1 block text-xs font-semibold leading-5", darkMode ? "text-slate-300" : "text-gray-500")}>{selected.text}</span>
      </span>
    </label>
  );
}

function SettingsActionButton({ icon: Icon, label, onClick, muted = false, danger = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-black transition hover:-translate-y-0.5",
        danger
          ? "bg-pink-100 text-neuro-pink hover:bg-neuro-pink hover:text-white"
          : muted
            ? "bg-gray-100 text-gray-600 hover:bg-neuro-blue hover:text-white"
            : "bg-neuro-blue text-white shadow-glow hover:bg-neuro-pink",
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function TimeField({ label, value, onChange, disabled = false }) {
  return (
    <label className={cx("block", disabled ? "opacity-45" : "")}>
      <span className="mb-1 block text-xs font-black uppercase tracking-wide text-gray-500">{label}</span>
      <input
        type="time"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-2xl border border-gray-200 bg-white px-3 text-sm font-black text-gray-700 outline-none transition focus:border-neuro-blue disabled:cursor-not-allowed"
      />
    </label>
  );
}

function ProfileInput({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-gray-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white"
      />
    </label>
  );
}

function ReviewStat({ icon: Icon, label, value, tone }) {
  const toneClass = {
    blue: "bg-blue-100 text-neuro-blue",
    green: "bg-emerald-100 text-emerald-700",
    pink: "bg-pink-100 text-neuro-pink",
    yellow: "bg-yellow-100 text-yellow-700",
  }[tone];

  return (
    <article className="rounded-[1.6rem] border border-white/80 bg-white/82 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <span className={cx("grid h-12 w-12 place-items-center rounded-2xl", toneClass)}>
          <Icon className="h-6 w-6" />
        </span>
        <span className="text-3xl font-black text-gray-950">{value}</span>
      </div>
      <p className="mt-4 text-sm font-black uppercase tracking-[0.18em] text-gray-500">{label}</p>
    </article>
  );
}

function StatusBadge({ status, large = false }) {
  const styles = {
    Pendiente: "bg-blue-100 text-neuro-blue",
    "En espera": "bg-yellow-100 text-yellow-700",
    Aceptada: "bg-emerald-100 text-emerald-700",
    Aprobada: "bg-emerald-100 text-emerald-700",
    Declinada: "bg-pink-100 text-neuro-pink",
    Borrador: "bg-gray-100 text-gray-600",
    Validando: "bg-yellow-100 text-yellow-700",
    "Listo para enviar": "bg-blue-100 text-neuro-blue",
    Enviado: "bg-blue-100 text-neuro-blue",
    Aceptado: "bg-emerald-100 text-emerald-700",
    Error: "bg-pink-100 text-neuro-pink",
  };

  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-black", large ? "text-sm" : "text-[0.68rem]", styles[status] || styles.Pendiente)}>
      <span className="h-2 w-2 rounded-full bg-current" />
      {status}
    </span>
  );
}

function FinanceStat({ icon: Icon, label, value, tone }) {
  const toneClass = {
    blue: "bg-blue-100 text-neuro-blue",
    pink: "bg-pink-100 text-neuro-pink",
    green: "bg-emerald-100 text-emerald-700",
    yellow: "bg-yellow-100 text-yellow-700",
  }[tone] || "bg-blue-100 text-neuro-blue";

  return (
    <article className="group rounded-[1.6rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-neuro-blue/10">
      <div className="flex items-center justify-between gap-3">
        <span className={cx("grid h-12 w-12 place-items-center rounded-2xl transition group-hover:scale-110", toneClass)}>
          <Icon className="h-6 w-6" />
        </span>
        <Sparkles className="h-5 w-5 text-neuro-pink opacity-0 transition group-hover:opacity-100" />
      </div>
      <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-black text-gray-950">{value}</p>
    </article>
  );
}

function AnimatedBars({ title, values, labels }) {
  const max = Math.max(...values, 1);
  const colors = ["linear-gradient(180deg,#38bdf8,#0066a6)", "linear-gradient(180deg,#fb7185,#f72585)", "linear-gradient(180deg,#34d399,#059669)"];
  return (
    <div className="rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4">
      <h3 className="font-black text-neuro-blue">{title}</h3>
      <div className="mt-5 flex h-40 items-end gap-4">
        {values.map((value, index) => (
          <div key={labels[index]} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[0.65rem] font-black text-gray-500">{formatMoney(value)}</span>
            <div
              className="w-full rounded-t-2xl shadow-lg shadow-neuro-blue/10 transition-all duration-700 hover:scale-105"
              style={{ height: `${Math.max(18, (Math.max(value, 0) / max) * 112)}px`, background: colors[index] }}
            />
            <span className="text-center text-[0.65rem] font-black uppercase text-gray-500">{labels[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnimatedDonut({ title, values, labels }) {
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  const first = Math.round(((values[0] || 0) / total) * 100);
  const second = Math.round(((values[1] || 0) / total) * 100);

  return (
    <div className="rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4">
      <h3 className="font-black text-neuro-blue">{title}</h3>
      <div className="mt-5 grid place-items-center">
        <div className="grid h-36 w-36 animate-[spin_18s_linear_infinite] place-items-center rounded-full bg-[conic-gradient(#0066a6_0_var(--first),#2dd4bf_var(--first)_var(--second),#f72585_var(--second)_100%)]" style={{ "--first": `${first}%`, "--second": `${Math.min(100, first + second)}%` }}>
          <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-center">
            <span className="text-lg font-black text-neuro-blue">{labels.length || 0}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {(labels.length ? labels : ["Sin ventas"]).slice(0, 3).map((label) => (
          <span key={label} className="rounded-full bg-white px-3 py-1 text-[0.65rem] font-black text-gray-600 shadow-sm">{label}</span>
        ))}
      </div>
    </div>
  );
}

function AnimatedLine({ title, values }) {
  const max = Math.max(...values, 1);
  const points = values.map((value, index) => `${20 + index * 52},${130 - (value / max) * 100}`).join(" ");
  return (
    <div className="rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4">
      <h3 className="font-black text-neuro-blue">{title}</h3>
      <svg viewBox="0 0 280 150" className="mt-4 h-40 w-full overflow-visible">
        {[30, 60, 90, 120].map((y) => <line key={y} x1="10" y1={y} x2="270" y2={y} stroke="#dbeafe" strokeWidth="1" />)}
        <polyline points={points} fill="none" stroke="#0066a6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />
        {points.split(" ").map((point) => {
          const [x, y] = point.split(",");
          return <circle key={point} cx={x} cy={y} r="5" fill="#f72585" className="animate-pulse" />;
        })}
      </svg>
    </div>
  );
}

function StockRiskChart({ items }) {
  return (
    <div className="rounded-[1.4rem] border border-gray-200 bg-gray-50 p-4">
      <h3 className="font-black text-neuro-blue">Stock crítico</h3>
      <div className="mt-5 space-y-3">
        {items.slice(0, 4).map((item) => {
          const risk = Math.min(100, (item.minStock / Math.max(item.stock, 1)) * 60);
          return (
            <div key={item.id}>
              <div className="flex justify-between text-xs font-black text-gray-600"><span>{item.name}</span><span>{item.stock}</span></div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-200">
                <div className={cx("h-full rounded-full transition-all duration-700", item.stock <= item.minStock ? "bg-neuro-pink" : "bg-emerald-500")} style={{ width: `${risk}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InventoryBadge({ item }) {
  const low = item.stock <= item.minStock;
  return (
    <span className={cx("rounded-full px-3 py-1 text-[0.65rem] font-black uppercase tracking-wide", low ? "bg-pink-100 text-neuro-pink" : "bg-emerald-100 text-emerald-700")}>
      {low ? "Reponer" : "OK"}
    </span>
  );
}

function ToastStack({ toasts }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[80] grid max-w-sm gap-3">
      {toasts.map((toast) => (
        <div key={toast.id} className={cx("pointer-events-auto rounded-2xl border border-white/60 px-4 py-3 text-sm font-black shadow-2xl backdrop-blur-2xl", toast.tone === "warning" ? "bg-yellow-100/90 text-yellow-800" : "bg-white/86 text-neuro-blue")}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}

function DetailTile({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[1.3rem] border border-gray-200 bg-gray-50 p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-neuro-blue">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-gray-500">{label}</p>
          <p className="mt-1 text-sm font-black text-gray-950">{value}</p>
        </div>
      </div>
    </div>
  );
}

function PaymentCapture({ appointment, onOpen }) {
  return (
    <div className="rounded-[1.5rem] bg-gradient-to-br from-neuro-blue via-blue-600 to-neuro-pink p-4 text-white shadow-glow">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-white/70">
            <CreditCard className="h-4 w-4 text-neuro-yellow" />
            Comprobante
          </p>
          <h3 className="mt-2 text-2xl font-black">{appointment.bank}</h3>
          <p className="mt-1 text-sm font-semibold text-white/78">{appointment.reference} • {appointment.amount}</p>
        </div>
        <button type="button" onClick={onOpen} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-white px-4 text-sm font-black text-neuro-blue shadow-lg transition hover:-translate-y-0.5 hover:bg-neuro-yellow">
          <ImageIcon className="h-5 w-5" />
          Ver captura
        </button>
      </div>

      <div className="mt-5 rounded-[1.2rem] bg-white/16 p-4 ring-1 ring-white/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-neuro-yellow">
            <ReceiptText className="h-6 w-6" />
          </span>
          <div>
            <p className="font-black">Depósito de reserva</p>
            <p className="text-sm font-semibold text-white/72">Captura cargada por la familia.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LargeReceipt({ appointment }) {
  return (
    <div className="mt-5 overflow-hidden rounded-[1.6rem] border border-gray-200 bg-gray-50">
      <div className="bg-gradient-to-br from-neuro-blue to-neuro-pink p-6 text-white">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-white/70">Transferencia</p>
            <p className="mt-2 text-3xl font-black">{appointment.amount}</p>
          </div>
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/18 text-neuro-yellow ring-1 ring-white/25">
            <CreditCard className="h-8 w-8" />
          </span>
        </div>
      </div>
      <div className="space-y-4 p-6">
        {[
          ["Banco", appointment.bank],
          ["Referencia", appointment.reference],
          ["Tutor", appointment.guardian],
          ["Paciente", appointment.child],
          ["Estado", appointment.paymentStatus],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 border-b border-gray-200 pb-3 text-sm">
            <span className="font-black uppercase tracking-wide text-gray-500">{label}</span>
            <span className="text-right font-black text-gray-950">{value}</span>
          </div>
        ))}
        <div className="rounded-2xl bg-white p-4 text-center text-sm font-bold text-gray-500 shadow-sm">
          Aquí irá la imagen real del comprobante cuando conectemos almacenamiento/backend.
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, note, icon: Icon, tint, progress, trend }) {
  return (
    <article className="rounded-[1.6rem] border border-white/80 bg-white/82 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-neuro-blue/10">
      <div className="flex items-start justify-between gap-4">
        <span className={cx("grid h-14 w-14 place-items-center rounded-2xl", tint)}>
          <Icon className="h-6 w-6" />
        </span>
        <span className="text-sm font-black text-emerald-700">{trend}</span>
      </div>
      <p className="mt-6 text-sm font-black uppercase tracking-[0.16em] text-gray-500">{title}</p>
      <p className="mt-2 text-4xl font-black text-gray-950">{value}</p>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-200">
        <div className={cx("h-full rounded-full", progress)} />
      </div>
      <p className="mt-3 text-sm font-semibold text-gray-500">{note}</p>
    </article>
  );
}

function CompactMetricCard({ title, value, note, icon: Icon, tint, progress, trend }) {
  return (
    <article className="rounded-[1.25rem] border border-blue-100 bg-white p-4 shadow-lg shadow-neuro-blue/5 transition duration-300 hover:-translate-y-0.5 hover:border-neuro-blue/20 hover:shadow-xl hover:shadow-neuro-blue/10">
      <div className="flex items-center justify-between gap-3">
        <span className={cx("grid h-11 w-11 place-items-center rounded-2xl", tint)}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full bg-gray-50 px-2.5 py-1 text-xs font-black text-emerald-700 shadow-sm">{trend}</span>
      </div>
      <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-black leading-none text-gray-950">{value}</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-200">
        <div className={cx("h-full rounded-full", progress)} />
      </div>
      <p className="mt-2 text-xs font-bold leading-5 text-gray-500">{note}</p>
    </article>
  );
}

function ActivityPanel({ items = activityItems, darkMode = false }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cx(
      "rounded-[1.45rem] border p-4 shadow-xl",
      darkMode ? "border-white/10 bg-[#081b2f] shadow-black/20" : "border-white/80 bg-white/86 shadow-neuro-blue/5 backdrop-blur-xl",
    )}>
      <div className="flex items-center justify-between">
        <h3 className={cx("text-base font-black", darkMode ? "text-sky-300" : "text-neuro-blue")}>Actividad reciente</h3>
        <button type="button" onClick={() => setExpanded(true)} className={cx("min-h-9 rounded-full px-3 text-xs font-black transition", darkMode ? "bg-[#0e2740] text-sky-200 hover:bg-sky-500 hover:text-white" : "text-neuro-blue hover:bg-blue-50 hover:text-neuro-pink")}>Ver todo</button>
      </div>
      <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
        {items.map((item, index) => (
          <div key={`${item.name}-${item.time}-${index}`} className={cx("flex gap-3 rounded-2xl p-2 transition", darkMode ? "hover:bg-white/5" : "hover:bg-blue-50/70")}>
            <img src={item.img} alt={item.name} className="h-10 w-10 rounded-full object-cover" />
            <div className="min-w-0">
              <p className={cx("text-sm font-black leading-tight", darkMode ? "text-white" : "text-gray-950")}>{item.name}</p>
              <p className={cx("mt-0.5 line-clamp-2 text-xs font-semibold leading-5", darkMode ? "text-slate-300" : "text-gray-500")}>{item.text}</p>
              <span className={cx("mt-1 inline-flex items-center gap-2 text-[0.68rem] font-bold", darkMode ? "text-slate-400" : "text-gray-400")}><span className={cx("h-2 w-2 rounded-full", item.dot)} />{item.time}</span>
            </div>
          </div>
        ))}
      </div>
      {expanded && typeof document !== "undefined" && createPortal((
        <div className="fixed inset-0 z-[999] grid place-items-center bg-neuro-navy/45 p-4 backdrop-blur-sm" onClick={() => setExpanded(false)}>
          <div
            onClick={(event) => event.stopPropagation()}
            className={cx(
              "max-h-[88vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border p-5 shadow-2xl sm:p-6",
              darkMode ? "border-white/10 bg-[#071424] text-white shadow-black/40" : "border-white bg-white text-gray-950 shadow-neuro-blue/20",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-neuro-pink">Centro clínico</p>
                <h3 className={cx("mt-1 text-2xl font-black", darkMode ? "text-sky-300" : "text-neuro-blue")}>Actividad y horas de trabajo</h3>
                <p className={cx("mt-1 text-sm font-semibold", darkMode ? "text-slate-300" : "text-gray-500")}>Cambios recientes, estados del equipo y disponibilidad semanal.</p>
              </div>
              <button type="button" onClick={() => setExpanded(false)} className={cx("grid h-10 w-10 place-items-center rounded-full transition", darkMode ? "bg-white/10 text-white hover:bg-neuro-pink" : "bg-gray-100 text-gray-600 hover:text-neuro-pink")} aria-label="Cerrar actividad">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid max-h-[66vh] min-w-0 gap-5 overflow-y-auto pr-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)]">
              <section className={cx("min-w-0 rounded-[1.5rem] border p-4", darkMode ? "border-white/10 bg-white/5" : "border-blue-100 bg-blue-50/70")}>
                <h4 className={cx("text-sm font-black uppercase tracking-[0.16em]", darkMode ? "text-blue-100" : "text-neuro-blue")}>Todo el historial</h4>
                <div className="mt-4 space-y-3">
                  {items.map((item, index) => (
                    <div key={`full-${item.name}-${index}`} className={cx("flex min-w-0 gap-3 rounded-2xl p-3", darkMode ? "bg-[#0b2035]" : "bg-white")}>
                      <img src={item.img} alt={item.name} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                      <div className="min-w-0">
                        <p className={cx("font-black leading-tight", darkMode ? "text-white" : "text-gray-950")}>{item.name}</p>
                        <p className={cx("mt-1 text-sm font-semibold leading-5", darkMode ? "text-slate-300" : "text-gray-500")}>{item.text}</p>
                        <span className={cx("mt-2 inline-flex items-center gap-2 text-xs font-black", darkMode ? "text-slate-400" : "text-gray-400")}><span className={cx("h-2 w-2 rounded-full", item.dot)} />{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={cx("min-w-0 rounded-[1.5rem] border p-4", darkMode ? "border-white/10 bg-white/5" : "border-emerald-100 bg-emerald-50/70")}>
                <h4 className={cx("text-sm font-black uppercase tracking-[0.16em]", darkMode ? "text-emerald-200" : "text-emerald-800")}>Horas de trabajo</h4>
                <div className="mt-4 grid gap-3">
                  {initialSpecialistSchedules.map((specialist) => (
                    <div key={specialist.id} className={cx("min-w-0 rounded-2xl p-4", darkMode ? "bg-[#0b2035]" : "bg-white")}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className={cx("font-black", darkMode ? "text-white" : "text-gray-950")}>{specialist.name}</p>
                          <p className={cx("text-xs font-bold", darkMode ? "text-slate-400" : "text-gray-500")}>{specialist.specialty} • {specialist.room}</p>
                        </div>
                        <span className={cx("rounded-full px-3 py-1 text-[0.68rem] font-black", darkMode ? "bg-sky-500/15 text-sky-200" : "bg-blue-50 text-neuro-blue")}>
                          {specialist.days.filter((day) => day.active).length} días activos
                        </span>
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {specialist.days.map((day) => (
                          <div key={`${specialist.id}-${day.day}`} className={cx("min-w-0 rounded-xl px-3 py-2 text-xs font-bold", day.active ? darkMode ? "bg-emerald-500/12 text-emerald-100" : "bg-emerald-50 text-emerald-800" : darkMode ? "bg-white/5 text-slate-500" : "bg-gray-50 text-gray-400")}>
                            <span className="block font-black">{day.day}</span>
                            <span>{day.active ? `${day.start} - ${day.end}` : "No disponible"}</span>
                            {day.active && day.breakStart !== "00:00" && (
                              <span className="block opacity-80">Descanso {day.breakStart} - {day.breakEnd}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      ), document.body)}
    </div>
  );
}

function ClinicPerformance({ darkMode = false }) {
  return (
    <div className={cx(
      "rounded-[1.45rem] border p-5 shadow-xl",
      darkMode ? "border-emerald-400/15 bg-[#082119] shadow-black/20" : "border-emerald-100 bg-emerald-50/90 shadow-emerald-500/5",
    )}>
      <h3 className={cx("text-base font-black", darkMode ? "text-emerald-200" : "text-emerald-800")}>Rendimiento clínico</h3>
      <div className={cx("mt-5 flex h-32 items-end gap-3 rounded-2xl p-3", darkMode ? "bg-[#061912]" : "bg-emerald-100/45")}>
        {[52, 74, 42, 62, 82].map((value, index) => (
          <div
            key={value}
            className={cx(
              "flex-1 rounded-t-xl transition duration-500 hover:scale-y-105",
              darkMode
                ? index === 4 ? "bg-gradient-to-t from-emerald-500 to-cyan-300" : "bg-emerald-400/35"
                : index === 4 ? "bg-emerald-500" : "bg-emerald-200",
            )}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
      <div className={cx("mt-3 flex justify-between text-[0.7rem] font-black uppercase", darkMode ? "text-emerald-200" : "text-emerald-800")}>
        <span>Lun</span>
        <span>Hoy</span>
      </div>
    </div>
  );
}

function MiniCalendar() {
  return (
    <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-5 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <p className="font-black text-gray-900">Julio 2026</p>
        <div className="flex gap-2 text-neuro-blue"><ChevronLeft className="h-5 w-5" /><ChevronRight className="h-5 w-5" /></div>
      </div>
      <div className="mt-5 grid grid-cols-7 gap-2 text-center text-xs font-bold">
        {Array.from({ length: 28 }, (_, index) => (
          <span key={index} className={cx("rounded-full py-1.5", index === 16 ? "bg-neuro-blue text-white" : index < 3 ? "text-gray-300" : "text-gray-800")}>{index + 1}</span>
        ))}
      </div>
    </div>
  );
}

function AvailabilityCard() {
  return (
    <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <h3 className="inline-flex items-center gap-2 text-base font-black text-gray-900"><Users className="h-5 w-5 text-neuro-blue" /> Disponibilidad</h3>
      <div className="mt-5 space-y-4">
        {specialists.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <img src={item.img} alt={item.name} className="h-12 w-12 rounded-full object-cover" />
            <div>
              <p className="font-black leading-5 text-neuro-blue">{item.name}</p>
              <p className={cx("text-sm font-bold", item.color)}>{item.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PendingRequests() {
  return (
    <div className="rounded-[1.8rem] border border-yellow-500 bg-white/90 p-6 shadow-xl shadow-yellow-500/10">
      <div className="flex items-center justify-between">
        <h3 className="inline-flex items-center gap-2 text-base font-black text-gray-900"><ClipboardList className="h-5 w-5 text-yellow-700" /> Solicitudes</h3>
        <button type="button" className="text-sm font-black text-neuro-blue">Ver</button>
      </div>
      {[
        ["Psicología", "Jamie Peterson", "Prefiere jueves en la mañana"],
        ["Habla", "Zoe Miller", "ASAP / cualquier día"],
      ].map(([badge, name, text]) => (
        <div key={name} className="mt-4 rounded-2xl bg-gray-50 p-4">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-[0.65rem] font-black text-neuro-blue">{badge}</span>
          <p className="mt-3 font-black text-gray-950">{name}</p>
          <p className="text-sm font-semibold text-gray-600">{text}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" className="rounded-xl bg-neuro-blue px-3 py-2 text-xs font-black text-white">Aprobar</button>
            <button type="button" className="rounded-xl bg-gray-200 px-3 py-2 text-xs font-black text-gray-600">Negar</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function SpecialistPerformance() {
  return (
    <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-700">Rendimiento por especialista</h3>
        <button type="button" className="text-sm font-black text-neuro-blue">Ver todo</button>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs font-black uppercase tracking-[0.18em] text-gray-700">
            <tr><th className="py-3">Especialista</th><th>Consultas</th><th>Rating</th><th>Ingresos</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              ["Dra. Sarah Miller", "Psicóloga", "/official/carmen-yanet-santos.jpg", "142", "4.9", "$18.4k"],
              ["Dr. Julian Chen", "Neurodesarrollo", "/official/jose-de-la-rosa.jpg", "128", "4.8", "$16.2k"],
              ["Dra. Emily Watson", "Habla", "/official/luandra-palmero.jpg", "115", "5.0", "$14.8k"],
            ].map(([name, roleText, img, count, rating, revenue]) => (
              <tr key={name}>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img src={img} alt={name} className="h-10 w-10 rounded-full object-cover" />
                    <span><span className="block font-black text-gray-950">{name}</span><span className="text-xs font-semibold text-gray-500">{roleText}</span></span>
                  </div>
                </td>
                <td className="font-bold text-gray-600">{count}</td>
                <td className="font-bold text-yellow-700">★ {rating}</td>
                <td className="font-black text-emerald-700">{revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SatisfactionCard() {
  return (
    <div className="rounded-[1.8rem] border border-white/80 bg-white/86 p-6 shadow-xl shadow-neuro-blue/5 backdrop-blur-xl">
      <p className="font-bold text-gray-700">Satisfacción familiar</p>
      <p className="text-sm font-semibold text-gray-500">Basado en encuestas post-sesión</p>
      <div className="mt-10">
        <span className="text-5xl font-black text-neuro-blue">4.92</span>
        <span className="ml-4 text-xl text-yellow-600">★★★★★</span>
        <p className="mt-2 text-sm font-semibold text-gray-500">Desde 482 reseñas</p>
      </div>
      <blockquote className="mt-12 rounded-2xl bg-blue-50 p-5 text-sm italic leading-6 text-gray-600">
        "El progreso de nuestro hijo en 3 meses ha sido increíble. Las métricas nos ayudan a verlo claro."
        <span className="mt-2 block font-black not-italic text-neuro-blue">- Madre de Liam (6)</span>
      </blockquote>
    </div>
  );
}

function TimelineItem({ active = false, date, title, text, tags }) {
  return (
    <div className="relative">
      <span className={cx("absolute -left-[2.35rem] top-1 grid h-7 w-7 place-items-center rounded-full border-4 border-white", active ? "bg-blue-500" : "bg-gray-300")} />
      <p className="text-xs font-black uppercase tracking-[0.18em] text-gray-500">{date}</p>
      <h4 className="mt-2 text-xl font-black text-gray-950">{title}</h4>
      <p className="mt-2 max-w-2xl text-sm font-semibold leading-7 text-gray-600">{text}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span key={tag} className={cx("rounded-full px-3 py-1 text-xs font-black", index === 0 ? "bg-emerald-100 text-emerald-700" : "bg-yellow-100 text-yellow-700")}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

function ProgressRow({ label, value, color }) {
  return (
    <div className="mt-5">
      <div className="flex justify-between text-sm font-bold text-gray-700"><span>{label}</span><span>{value}</span></div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-blue-100"><div className={cx("h-full rounded-full", color)} style={{ width: value }} /></div>
    </div>
  );
}

function ContactMini({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-100 text-neuro-blue"><Icon className="h-5 w-5" /></span>
      <span>
        <span className="block text-xs font-black uppercase tracking-wide text-gray-400">{label}</span>
        <span className="block text-sm font-bold text-gray-700">{value}</span>
      </span>
    </div>
  );
}

function ClinicalTextArea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-gray-700">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-gray-200 bg-white p-4 text-sm font-semibold leading-6 text-gray-700 outline-none transition focus:border-neuro-blue focus:shadow-lg focus:shadow-neuro-blue/10"
      />
    </label>
  );
}

function ModalPortal({ children }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}

function PatientHistoryDetail({ patient, profile, record }) {
  if (!patient) {
    return (
      <div className="grid min-h-[360px] place-items-center rounded-[1.5rem] border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
        <div>
          <FileText className="mx-auto h-10 w-10 text-neuro-blue" />
          <p className="mt-3 text-lg font-black text-gray-950">Selecciona un paciente</p>
          <p className="mt-1 text-sm font-semibold text-gray-500">Aquí aparecerá todo su expediente clínico.</p>
        </div>
      </div>
    );
  }

  const symptoms = [...(record?.symptoms || []), ...(record?.autismAreas || [])];

  return (
    <section className="overflow-y-auto rounded-[1.5rem] border border-blue-100 bg-blue-50/55 p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-neuro-pink">Expediente seleccionado</p>
          <h4 className="mt-2 text-3xl font-black text-neuro-blue">{patient.name}</h4>
          <p className="mt-1 text-sm font-bold text-gray-500">{patient.code} • {patient.guardian}</p>
        </div>
        <span className="w-max rounded-full bg-white px-4 py-2 text-xs font-black text-neuro-blue shadow-sm">{patient.service}</span>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <HistoryMini label="Edad" value={record?.age || patient.age || profile?.age || "No registrada"} />
        <HistoryMini label="Teléfono" value={record?.phone || profile?.guardianPhone || "Sin teléfono"} />
        <HistoryMini label="Escolaridad" value={record?.school || profile?.school || "No registrada"} />
        <HistoryMini label="Última cita" value={record?.appointmentTime || patient.date} />
        <HistoryMini label="Especialista" value={record?.specialist || "Sin asignar"} />
        <HistoryMini label="Diagnóstico" value={record?.diagnosis || profile?.diagnosis || "En evaluación"} />
      </div>

      <div className="mt-5 rounded-[1.3rem] bg-white p-4 shadow-sm">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-gray-400">Síntomas y áreas trabajadas</p>
        {symptoms.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {symptoms.map((item) => (
              <span key={item} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-neuro-blue">{item}</span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm font-semibold text-gray-500">Aún no hay síntomas seleccionados para este expediente.</p>
        )}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <HistoryBlock title="Nota clínica" text={record?.clinicalNote || patient.result} />
        <HistoryBlock title="Plan de intervención" text={record?.interventionPlan || "Plan pendiente de completar."} />
        <HistoryBlock title="Perfil sensorial" text={record?.sensoryProfile || profile?.sensory || "Sin notas sensoriales."} />
        <HistoryBlock title="Conducta y regulación" text={record?.behavior || "Sin observaciones de conducta."} />
        <HistoryBlock title="Interacción social" text={record?.socialInteraction || profile?.communication || "Sin notas sociales."} />
        <HistoryBlock title="Orientación familiar" text={record?.familyGuidance || profile?.familyGoal || "Sin orientación registrada."} />
        <HistoryBlock title="Observaciones TEA" text={record?.autismObservations || "Sin observaciones TEA registradas."} />
        <HistoryBlock title="Otros síntomas escritos" text={record?.customSymptoms || "Sin síntomas escritos adicionales."} />
      </div>
    </section>
  );
}

function HistoryMini({ label, value }) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
      <p className="text-[0.65rem] font-black uppercase tracking-[0.16em] text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-black text-gray-800">{value}</p>
    </div>
  );
}

function HistoryBlock({ title, text }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-[0.65rem] font-black uppercase tracking-[0.16em] text-gray-400">{title}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-gray-600">{text}</p>
    </div>
  );
}

function FormSection({ icon: Icon, title, children }) {
  return (
    <section>
      <h3 className="mb-5 inline-flex items-center gap-3 text-base font-bold text-gray-700"><Icon className="h-5 w-5 text-blue-500" /> {title}</h3>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({ label, placeholder, type = "text", asSelect = false, textarea = false }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-gray-600">{label}</span>
      {textarea ? (
        <textarea rows="4" placeholder={placeholder} className="w-full rounded-2xl border border-transparent bg-gray-100 px-4 py-3 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white focus:shadow-lg focus:shadow-neuro-blue/10" />
      ) : asSelect ? (
        <select className="min-h-12 w-full rounded-2xl border border-transparent bg-gray-100 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white focus:shadow-lg focus:shadow-neuro-blue/10" defaultValue="">
          <option value="" disabled>{placeholder}</option>
          <option>Femenino</option>
          <option>Masculino</option>
          <option>Prefiero conversar en consulta</option>
        </select>
      ) : (
        <input type={type} placeholder={placeholder} className="min-h-12 w-full rounded-2xl border border-transparent bg-gray-100 px-4 text-sm font-semibold outline-none transition focus:border-neuro-blue focus:bg-white focus:shadow-lg focus:shadow-neuro-blue/10" />
      )}
    </label>
  );
}

function Divider() {
  return <div className="my-8 h-px bg-gray-200" />;
}

function SectionTitle({ title, text, compact = false }) {
  return (
    <div>
      <p className={cx("font-black uppercase tracking-[0.22em] text-neuro-pink", compact ? "text-[0.68rem]" : "text-sm")}>Neurobaby Admin</p>
      <h1 className={cx("mt-1 text-balance font-black tracking-tight text-neuro-blue", compact ? "text-3xl" : "text-4xl sm:text-5xl")}>{title}</h1>
      <p className={cx("mt-1 max-w-2xl font-semibold text-gray-500", compact ? "text-xs leading-5" : "text-sm leading-7 sm:text-base")}>{text}</p>
    </div>
  );
}

function InfoChip({ icon: Icon, title, text }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/76 p-4 shadow-sm backdrop-blur-xl">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neuro-blue/10 text-neuro-blue"><Icon className="h-5 w-5" /></span>
      <span>
        <span className="block text-sm font-black text-gray-900">{title}</span>
        <span className="block text-xs font-semibold leading-5 text-gray-500">{text}</span>
      </span>
    </div>
  );
}

function AdminFooter() {
  return (
    <footer className="mt-16 border-t border-gray-200 py-10">
      <div className="grid gap-8 text-sm text-gray-500 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-black text-neuro-blue">Neurobaby</p>
          <p className="mt-3 max-w-xs font-semibold leading-6">Portal visual para administración clínica y seguimiento pediátrico.</p>
        </div>
        <FooterColumn title="Sistema" links={["Portal paciente", "Directorio especialista", "Privacidad"]} />
        <FooterColumn title="Soporte" links={["Centro de ayuda", "Contacto", "Términos"]} />
        <div>
          <p className="font-black uppercase tracking-wide text-neuro-blue">Copyright</p>
          <p className="mt-3 font-semibold leading-6">© 2026 Neurobaby. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="font-black uppercase tracking-wide text-neuro-blue">{title}</p>
      <div className="mt-3 space-y-2">
        {links.map((link) => (
          <a key={link} href="/" className="block font-semibold underline decoration-gray-300 underline-offset-4 transition hover:text-neuro-pink">{link}</a>
        ))}
      </div>
    </div>
  );
}
