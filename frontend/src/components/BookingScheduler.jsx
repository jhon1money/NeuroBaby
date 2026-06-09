import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Baby,
  Building2,
  Brain,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Copy,
  FileCheck,
  HeartHandshake,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UploadCloud,
  UserRound,
  Users,
  X,
} from "lucide-react";

const bookingServices = [
  {
    id: "psychology",
    name: "Psicolog\u00eda pedi\u00e1trica",
    shortName: "Psicolog\u00eda",
    icon: Brain,
    price: 120,
    duration: 60,
  },
  {
    id: "psychiatry",
    name: "Psiquiatr\u00eda infantil",
    shortName: "Psiquiatr\u00eda",
    icon: Stethoscope,
    price: 150,
    duration: 60,
  },
  {
    id: "speech",
    name: "Terapia del habla",
    shortName: "Habla",
    icon: MessageCircle,
    price: 95,
    duration: 45,
  },
  {
    id: "behavior",
    name: "Evaluaci\u00f3n conductual",
    shortName: "Conductual",
    icon: ClipboardCheck,
    price: 135,
    duration: 90,
  },
  {
    id: "family",
    name: "Terapia familiar",
    shortName: "Familiar",
    icon: Users,
    price: 110,
    duration: 60,
  },
  {
    id: "parents",
    name: "Orientaci\u00f3n para padres",
    shortName: "Padres",
    icon: Baby,
    price: 80,
    duration: 45,
  },
];

const specialists = [
  {
    id: "luandra",
    name: "Dra. Luandra Palmero",
    role: "Especialista pedi\u00e1trica",
    image: "/official/luandra-palmero.jpg",
    services: ["psychiatry", "behavior", "parents"],
  },
  {
    id: "carmen",
    name: "Licda. Carmen Santos",
    role: "Psicolog\u00eda y estimulaci\u00f3n",
    image: "/official/carmen-yanet-santos.jpg",
    services: ["psychology", "behavior", "family", "parents"],
  },
  {
    id: "margery",
    name: "Licda. Margery Ram\u00edrez",
    role: "Terapias y lenguaje",
    image: "/official/margery-ramirez.jpg",
    services: ["speech", "family", "parents"],
  },
  {
    id: "yeuris",
    name: "Licdo. Yeuris M\u00e9ndez",
    role: "Aprendizaje y conducta",
    image: "/official/yeuris-mendez.jpg",
    services: ["psychology", "behavior", "parents"],
  },
];

const slots = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
const disabledSlots = new Set(["16:00"]);
const maxDepositFileSize = 5 * 1024 * 1024;
const depositFileTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const intakeSteps = [
  { id: 1, label: "Familia", phrase: "Un paso a la vez." },
  { id: 2, label: "Dep\u00f3sito", phrase: "Ya casi estamos." },
  { id: 3, label: "Revisi\u00f3n", phrase: "Tu peque\u00f1o merece calma." },
];

const transferBanks = [
  {
    id: "banreservas",
    name: "Banreservas",
    shortName: "Reservas",
    logoSrc: "/banks/banreservas.png",
    logoFallback: "BR",
    primary: "#0058a8",
    secondary: "#002f6c",
    accent: "#22c4d6",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
  {
    id: "popular",
    name: "Banco Popular",
    shortName: "Popular",
    logoSrc: "/banks/popular.png",
    logoFallback: "P",
    primary: "#006747",
    secondary: "#f6c800",
    accent: "#ffffff",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
  {
    id: "bhd",
    name: "Banco BHD",
    shortName: "BHD",
    logoSrc: "/banks/bhd.png",
    logoFallback: "BHD",
    primary: "#14387f",
    secondary: "#69a82f",
    accent: "#ef3340",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
  {
    id: "scotiabank",
    name: "Scotiabank",
    shortName: "Scotia",
    logoSrc: "/banks/scotiabank.png",
    logoFallback: "S",
    primary: "#ec111a",
    secondary: "#9b1028",
    accent: "#ffffff",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
  {
    id: "santa-cruz",
    name: "Banco Santa Cruz",
    shortName: "Santa Cruz",
    logoSrc: "/banks/santa-cruz.png",
    logoFallback: "SC",
    primary: "#005a9c",
    secondary: "#2c963c",
    accent: "#ffffff",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
  {
    id: "caribe",
    name: "Banco Caribe",
    shortName: "Caribe",
    logoSrc: "/banks/caribe.png",
    logoFallback: "BC",
    primary: "#f08a24",
    secondary: "#00539b",
    accent: "#ffffff",
    accountType: "Cuenta corriente",
    accountNumber: "Pendiente de colocar",
    holder: "Neurobaby RD",
    rnc: "Pendiente",
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
    maximumFractionDigits: 0,
  }).format(value);

const formatMonth = (date) =>
  new Intl.DateTimeFormat("es-DO", {
    month: "long",
    year: "numeric",
  }).format(date);

const formatLongDate = (date) =>
  new Intl.DateTimeFormat("es-DO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);

const getCalendarDays = (baseDate) => {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const totalDays = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let i = 0; i < startOffset; i += 1) {
    days.push(null);
  }
  for (let day = 1; day <= totalDays; day += 1) {
    days.push(new Date(year, month, day));
  }

  return days;
};

const toDateKey = (date) => date.toISOString().slice(0, 10);

const formatFileSize = (bytes) => {
  if (!bytes) {
    return "0 KB";
  }
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const createPublicCode = () => `NB-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

const copyToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

const initialIntakeData = {
  guardianName: "",
  childName: "",
  childrenCount: "1",
  additionalChildren: [],
  childAge: "",
  email: "",
  phone: "",
  reason: "",
  notes: "",
  bankId: "",
  depositConfirmed: false,
};

export default function BookingScheduler() {
  const today = useMemo(() => new Date(), []);
  const initialDate = useMemo(() => {
    const value = new Date();
    value.setDate(value.getDate() + 3);
    return value;
  }, []);

  const [selectedServiceId, setSelectedServiceId] = useState(bookingServices[0].id);
  const [selectedSpecialistId, setSelectedSpecialistId] = useState("carmen");
  const [calendarMonth, setCalendarMonth] = useState(new Date(initialDate.getFullYear(), initialDate.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedSlot, setSelectedSlot] = useState("09:00");
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const [intakeStep, setIntakeStep] = useState(1);
  const [intakeData, setIntakeData] = useState(initialIntakeData);
  const [depositFile, setDepositFile] = useState(null);
  const [depositPreview, setDepositPreview] = useState("");
  const [intakeErrors, setIntakeErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState("");

  const selectedService = bookingServices.find((service) => service.id === selectedServiceId) ?? bookingServices[0];
  const availableSpecialists = specialists.filter((specialist) => specialist.services.includes(selectedService.id));
  const selectedSpecialist = availableSpecialists.find((specialist) => specialist.id === selectedSpecialistId) ?? availableSpecialists[0];
  const calendarDays = getCalendarDays(calendarMonth);

  useEffect(() => {
    if (!isIntakeOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isSubmitting) {
        setIsIntakeOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isIntakeOpen, isSubmitting]);

  const handleServiceSelect = (serviceId) => {
    setSelectedServiceId(serviceId);
    const nextSpecialist = specialists.find((specialist) => specialist.services.includes(serviceId));
    if (nextSpecialist) {
      setSelectedSpecialistId(nextSpecialist.id);
    }
    setSubmittedCode("");
  };

  const handleMonthChange = (direction) => {
    setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));
  };

  const handleIntakeChange = (event) => {
    const { checked, name, type, value } = event.target;
    setIntakeData((current) => {
      if (name === "childrenCount") {
        const count = Math.min(Math.max(Number(value) || 1, 1), 3);
        const extraCount = Math.max(count - 1, 0);
        return {
          ...current,
          childrenCount: String(count),
          additionalChildren: Array.from({ length: extraCount }, (_, index) => current.additionalChildren[index] ?? ""),
        };
      }

      return {
        ...current,
        [name]: type === "checkbox" ? checked : value,
      };
    });
    setIntakeErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === "childrenCount" ? { additionalChildren: undefined } : {}),
    }));
  };

  const handleAdditionalChildChange = (index, value) => {
    setIntakeData((current) => {
      const nextChildren = [...current.additionalChildren];
      nextChildren[index] = value;
      return { ...current, additionalChildren: nextChildren };
    });
    setIntakeErrors((current) => {
      const nextAdditionalErrors = { ...(current.additionalChildren ?? {}) };
      delete nextAdditionalErrors[index];
      return {
        ...current,
        additionalChildren: Object.keys(nextAdditionalErrors).length ? nextAdditionalErrors : undefined,
      };
    });
  };

  const handleBankSelect = (bankId) => {
    setIntakeData((current) => ({ ...current, bankId }));
    setIntakeErrors((current) => ({ ...current, bankId: undefined }));
  };

  const handleDepositFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!depositFileTypes.includes(file.type)) {
      setDepositFile(null);
      setDepositPreview("");
      setIntakeErrors((current) => ({
        ...current,
        depositFile: "Sube una imagen JPG, PNG, WEBP o un PDF.",
      }));
      return;
    }

    if (file.size > maxDepositFileSize) {
      setDepositFile(null);
      setDepositPreview("");
      setIntakeErrors((current) => ({
        ...current,
        depositFile: "El comprobante no debe superar 5 MB.",
      }));
      return;
    }

    setDepositFile(file);
    setIntakeErrors((current) => ({ ...current, depositFile: undefined }));

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setDepositPreview(String(reader.result));
      reader.readAsDataURL(file);
    } else {
      setDepositPreview("");
    }
  };

  const validateStep = (step) => {
    const nextErrors = {};
    const trimmedEmail = intakeData.email.trim();
    const childrenCount = Number(intakeData.childrenCount);

    if (step === 1) {
      if (!intakeData.guardianName.trim()) {
        nextErrors.guardianName = "Escribe el nombre del padre, madre o tutor.";
      }
      if (!intakeData.childName.trim()) {
        nextErrors.childName = "Escribe el nombre del ni\u00f1o o paciente.";
      }
      if (!childrenCount || childrenCount < 1) {
        nextErrors.childrenCount = "Indica la cantidad de ni\u00f1os.";
      }
      if (childrenCount > 3) {
        nextErrors.childrenCount = "Puedes agendar hasta 3 ni\u00f1os por solicitud.";
      }
      if (childrenCount > 1) {
        const childNameErrors = {};
        for (let index = 0; index < childrenCount - 1; index += 1) {
          if (!intakeData.additionalChildren[index]?.trim()) {
            childNameErrors[index] = `Escribe el nombre del ni\u00f1o ${index + 2}.`;
          }
        }
        if (Object.keys(childNameErrors).length) {
          nextErrors.additionalChildren = childNameErrors;
        }
      }
      if (!intakeData.childAge.trim()) {
        nextErrors.childAge = "Indica la edad del ni\u00f1o.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        nextErrors.email = "Usa un correo v\u00e1lido.";
      }
      if (intakeData.phone.replace(/\D/g, "").length < 7) {
        nextErrors.phone = "Agrega un tel\u00e9fono de contacto.";
      }
    }

    if (step === 2) {
      if (intakeData.reason.trim().length < 10) {
        nextErrors.reason = "Cu\u00e9ntanos brevemente el motivo de consulta.";
      }
      if (!intakeData.bankId) {
        nextErrors.bankId = "Selecciona el banco donde har\u00e1s el dep\u00f3sito.";
      }
      if (!intakeData.depositConfirmed) {
        nextErrors.depositConfirmed = "Confirma que ya realizaste el dep\u00f3sito.";
      }
      if (!depositFile) {
        nextErrors.depositFile = "Sube la captura o comprobante del dep\u00f3sito.";
      }
    }

    setIntakeErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (!validateStep(intakeStep)) {
      return;
    }
    setIntakeStep((current) => Math.min(current + 1, intakeSteps.length));
  };

  const handleSubmitIntake = () => {
    if (!validateStep(1)) {
      setIntakeStep(1);
      return;
    }
    if (!validateStep(2)) {
      setIntakeStep(2);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setSubmittedCode(createPublicCode());
      setIsSubmitting(false);
      setIntakeStep(3);
    }, 900);
  };

  return (
    <section
      id="agendar"
      className="relative scroll-mt-24 overflow-hidden bg-[#f5f7fc] px-4 pb-12 pt-5 sm:scroll-mt-28 sm:px-6 sm:pt-6 lg:scroll-mt-36 lg:px-8 lg:pb-14 lg:pt-6"
    >
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-neuro-blue/10 blur-3xl" />
      <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-neuro-pink/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-neuro-blue/10 bg-white px-3.5 py-1.5 text-xs font-black text-neuro-blue shadow-sm">
            <Sparkles className="h-4 w-4 text-neuro-pink" />
            Agenda guiada Neurobaby
          </p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight text-gray-950 sm:text-4xl lg:text-[2.9rem]">
            Agenda una sesi&oacute;n para tu peque&ntilde;o
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Selecciona el servicio, el especialista y un horario disponible. El resumen se actualiza al instante para que confirmes con claridad.
          </p>
        </div>

        <div className="mt-5 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start">
          <div className="min-w-0 space-y-5">
            <BookingPanel icon={ClipboardCheck} title="Selecciona el servicio">
              <div className="mobile-scroll -mx-2 flex min-w-0 max-w-full snap-x gap-3 overflow-x-auto px-2 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {bookingServices.slice(0, 6).map((service) => {
                  const Icon = service.icon;
                  const isSelected = selectedService.id === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceSelect(service.id)}
                      className={`group min-w-[72%] snap-start rounded-2xl border p-3.5 text-left transition-all duration-300 sm:min-w-0 ${
                        isSelected
                          ? "border-neuro-blue bg-neuro-blue/10 shadow-glow"
                          : "border-transparent bg-[#eef1f8] hover:-translate-y-1 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isSelected ? "text-neuro-blue" : "text-neuro-blue/80"}`} />
                      <p className="mt-4 text-sm font-black text-gray-950 sm:text-base">{service.name}</p>
                      <p className="mt-1 text-xs font-bold text-gray-500">{service.duration} min</p>
                    </button>
                  );
                })}
              </div>
            </BookingPanel>

            <BookingPanel icon={Users} title="Elige especialista">
              <div className="space-y-3">
                {availableSpecialists.map((specialist) => {
                  const isSelected = selectedSpecialist.id === specialist.id;
                  return (
                    <button
                      key={specialist.id}
                      type="button"
                      onClick={() => {
                        setSelectedSpecialistId(specialist.id);
                        setSubmittedCode("");
                      }}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                        isSelected
                          ? "border-neuro-blue bg-white shadow-glow"
                          : "border-transparent bg-white hover:border-neuro-blue/20 hover:shadow-md"
                      }`}
                    >
                      <img src={specialist.image} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-base font-black text-gray-950">{specialist.name}</p>
                        <p className="mt-1 text-xs font-black uppercase tracking-wide text-gray-500">{specialist.role}</p>
                      </div>
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
                          isSelected ? "border-neuro-blue bg-neuro-blue text-white" : "border-gray-300 text-transparent"
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </BookingPanel>

            <div className="grid min-w-0 gap-6 md:grid-cols-2">
              <BookingPanel compact title={formatMonth(calendarMonth)} actions={<MonthControls onChange={handleMonthChange} />}>
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-black uppercase text-gray-500">
                  {["L", "M", "M", "J", "V", "S", "D"].map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-7 gap-2">
                  {calendarDays.map((day, index) => {
                    if (!day) {
                      return <span key={`empty-${index}`} />;
                    }
                    const isPast = toDateKey(day) < toDateKey(today);
                    const isSelected = toDateKey(day) === toDateKey(selectedDate);
                    return (
                      <button
                        key={toDateKey(day)}
                        type="button"
                        disabled={isPast}
                        onClick={() => {
                          setSelectedDate(day);
                          setSubmittedCode("");
                        }}
                        className={`grid h-10 place-items-center rounded-xl text-sm font-black transition-all duration-300 ${
                          isSelected
                            ? "bg-neuro-blue text-white shadow-glow"
                            : isPast
                              ? "cursor-not-allowed text-gray-300"
                              : "text-gray-600 hover:bg-neuro-blue/10 hover:text-neuro-blue"
                        }`}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </BookingPanel>

              <BookingPanel compact icon={Clock3} title="Horarios disponibles">
                <div className="grid grid-cols-2 gap-3">
                  {slots.map((slot) => {
                    const isDisabled = disabledSlots.has(slot);
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => {
                          setSelectedSlot(slot);
                          setSubmittedCode("");
                        }}
                        className={`min-h-12 rounded-2xl border px-3 text-sm font-black transition-all duration-300 ${
                          isSelected
                            ? "border-neuro-blue bg-neuro-blue/10 text-neuro-blue shadow-sm"
                            : isDisabled
                              ? "cursor-not-allowed border-transparent bg-white/40 text-gray-300"
                              : "border-transparent bg-white text-gray-600 hover:border-neuro-blue/20 hover:text-neuro-blue hover:shadow-sm"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold italic text-gray-500">
                  <ShieldCheck className="h-4 w-4 text-neuro-blue" />
                  Todos los horarios est&aacute;n en hora local de Rep&uacute;blica Dominicana.
                </p>
              </BookingPanel>
            </div>
          </div>

          <aside className="min-w-0 rounded-[1.7rem] bg-white p-4 shadow-glow lg:sticky lg:top-24">
            <h3 className="text-xl font-black text-gray-950">Resumen de reserva</h3>
            <div className="mt-4 space-y-2.5">
              <SummaryItem icon={ClipboardCheck} label="Servicio" value={selectedService.name} />
              <SummaryItem icon={Users} label="Especialista" value={selectedSpecialist.name} />
              <SummaryItem icon={CalendarDays} label="Fecha y hora" value={`${formatLongDate(selectedDate)} a las ${selectedSlot}`} />
            </div>

            <div className="my-4 h-px bg-gray-200" />

            <div className="space-y-3 text-sm">
              <PriceLine label="Consulta" value={formatCurrency(selectedService.price)} />
              <PriceLine label="Reserva" value={formatCurrency(0)} />
              <div className="flex items-end justify-between pt-3">
                <span className="text-xl font-black text-gray-950">Total</span>
                <span className="text-xl font-black text-neuro-blue">{formatCurrency(selectedService.price)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsIntakeOpen(true);
                setIntakeStep(submittedCode ? 3 : 1);
              }}
              className="group mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl bg-neuro-blue px-5 py-3 text-sm font-black text-white shadow-glow transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-pink hover:shadow-pink"
            >
              Confirmar evaluaci&oacute;n
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="mt-3 text-center text-xs font-semibold text-gray-500">
              Cancelaci&oacute;n libre hasta 24 horas antes.
            </p>

            {submittedCode && (
              <div className="mt-5 rounded-2xl border border-neuro-green/20 bg-neuro-green/10 p-4 text-sm font-bold leading-6 text-neuro-blue">
                Solicitud preparada con c&oacute;digo <span className="text-neuro-pink">{submittedCode}</span>. El equipo puede revisar los datos y confirmar la evaluaci&oacute;n.
              </div>
            )}
          </aside>
        </div>
      </div>

      <BookingIntakeModal
        depositFile={depositFile}
        depositPreview={depositPreview}
        errors={intakeErrors}
        formData={intakeData}
        isOpen={isIntakeOpen}
        isSubmitting={isSubmitting}
        onChange={handleIntakeChange}
        onClose={() => setIsIntakeOpen(false)}
        onFileChange={handleDepositFile}
        onAdditionalChildChange={handleAdditionalChildChange}
        onBankSelect={handleBankSelect}
        onNext={handleNextStep}
        onPrevious={() => setIntakeStep((current) => Math.max(current - 1, 1))}
        onSubmit={handleSubmitIntake}
        selectedDate={selectedDate}
        selectedService={selectedService}
        selectedSlot={selectedSlot}
        selectedSpecialist={selectedSpecialist}
        step={intakeStep}
        submittedCode={submittedCode}
      />
    </section>
  );
}

function BookingPanel({ icon: Icon, title, actions, compact = false, children }) {
  return (
    <section className={`min-w-0 max-w-full rounded-[1.6rem] bg-white shadow-sm ${compact ? "p-4" : "p-4 sm:p-5"}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="inline-flex items-center gap-3 text-lg font-black text-gray-950 sm:text-xl">
          {Icon && <Icon className="h-5 w-5 text-neuro-blue" />}
          {title}
        </h3>
        {actions}
      </div>
      {children}
    </section>
  );
}

function MonthControls({ onChange }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(-1)}
        className="grid h-9 w-9 place-items-center rounded-full text-neuro-blue transition-colors hover:bg-neuro-blue/10"
        aria-label="Mes anterior"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => onChange(1)}
        className="grid h-9 w-9 place-items-center rounded-full text-neuro-blue transition-colors hover:bg-neuro-blue/10"
        aria-label="Mes siguiente"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

function SummaryItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-[#eef1f8] p-3.5">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-neuro-blue" />
      <div>
        <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-black leading-5 text-gray-950">{value}</p>
      </div>
    </div>
  );
}

function PriceLine({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-black text-gray-950">{value}</span>
    </div>
  );
}

function BookingIntakeModal({
  depositFile,
  depositPreview,
  errors,
  formData,
  isOpen,
  isSubmitting,
  onChange,
  onAdditionalChildChange,
  onBankSelect,
  onClose,
  onFileChange,
  onNext,
  onPrevious,
  onSubmit,
  selectedDate,
  selectedService,
  selectedSlot,
  selectedSpecialist,
  step,
  submittedCode,
}) {
  if (!isOpen) {
    return null;
  }

  const activeStep = intakeSteps.find((item) => item.id === step) ?? intakeSteps[0];
  const selectedBank = transferBanks.find((bank) => bank.id === formData.bankId);
  const patientNames = [formData.childName, ...formData.additionalChildren].filter(Boolean).join(", ");

  return (
    <div
      className="intake-overlay fixed inset-0 z-[1000] flex items-end justify-center bg-neuro-navy/55 px-3 py-3 backdrop-blur-xl sm:items-center sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-intake-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div className="intake-card relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-neuro-blue/30 sm:rounded-[2.5rem]">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-neuro-blue/10 blur-3xl" />
        <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-neuro-pink/10 blur-3xl" />

        <div className="relative border-b border-gray-100 px-5 py-5 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-neuro-pink/10 px-3 py-1.5 text-xs font-black uppercase tracking-wide text-neuro-pink">
                <HeartHandshake className="h-4 w-4" />
                Solicitud de evaluaci&oacute;n
              </p>
              <h3 id="booking-intake-title" className="mt-3 text-2xl font-black leading-tight text-gray-950 sm:text-4xl">
                Completa tus datos con calma
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-500 sm:text-base">{activeStep.phrase}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-gray-100 bg-white text-neuro-blue shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neuro-pink hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Cerrar formulario"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!submittedCode && (
            <div className="mt-5 grid grid-cols-3 gap-2">
              {intakeSteps.map((item) => {
                const isActive = item.id === step;
                const isDone = item.id < step;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-3 transition-all duration-300 ${
                      isActive
                        ? "border-neuro-blue bg-neuro-blue/10 text-neuro-blue"
                        : isDone
                          ? "border-neuro-green/20 bg-neuro-green/10 text-neuro-green"
                          : "border-gray-100 bg-gray-50 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-black shadow-sm">
                        {isDone ? <Check className="h-3.5 w-3.5" /> : item.id}
                      </span>
                      <span className="hidden text-xs font-black uppercase tracking-wide sm:inline">{item.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="relative overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {submittedCode ? (
            <div className="mx-auto max-w-2xl py-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-[1.7rem] bg-neuro-green/10 text-neuro-green shadow-sm">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <p className="mt-6 text-sm font-black uppercase tracking-wide text-neuro-pink">Solicitud lista</p>
              <h4 className="mt-2 text-3xl font-black text-gray-950 sm:text-5xl">Gracias por confiar</h4>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-600">
                Recibimos visualmente los datos y el comprobante. El siguiente paso ser&aacute; conectar esta solicitud al backend para que el equipo confirme tu evaluaci&oacute;n.
              </p>
              <div className="mx-auto mt-6 w-fit rounded-2xl bg-[#eef1f8] px-5 py-3 text-sm font-black text-neuro-blue">
                C&oacute;digo: <span className="text-neuro-pink">{submittedCode}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-neuro-blue px-8 text-sm font-black text-white shadow-glow transition-all duration-300 hover:-translate-y-1 hover:bg-neuro-pink"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField
                    error={errors.guardianName}
                    icon={UserRound}
                    label="Nombre del padre, madre o tutor"
                    name="guardianName"
                    onChange={onChange}
                    placeholder="Ej. Maria Garcia"
                    value={formData.guardianName}
                  />
                  <InputField
                    error={errors.childName}
                    icon={Baby}
                    label={"Nombre del ni\u00f1o o paciente"}
                    name="childName"
                    onChange={onChange}
                    placeholder="Ej. Daniel"
                    value={formData.childName}
                  />
                  <InputField
                    error={errors.childrenCount}
                    icon={Users}
                    label={"Cantidad de ni\u00f1os (m\u00e1ximo 3)"}
                    max="3"
                    min="1"
                    name="childrenCount"
                    onChange={onChange}
                    type="number"
                    value={formData.childrenCount}
                  />
                  <InputField
                    error={errors.childAge}
                    icon={CalendarDays}
                    label={"Edad del ni\u00f1o"}
                    name="childAge"
                    onChange={onChange}
                    placeholder={"Ej. 4 a\u00f1os"}
                    value={formData.childAge}
                  />
                  {Number(formData.childrenCount) > 1 && (
                    <AdditionalChildrenFields
                      childrenNames={formData.additionalChildren}
                      errors={errors.additionalChildren}
                      onChange={onAdditionalChildChange}
                    />
                  )}
                  <InputField
                    autoComplete="email"
                    error={errors.email}
                    icon={Mail}
                    label={"Correo electr\u00f3nico"}
                    name="email"
                    onChange={onChange}
                    placeholder="familia@email.com"
                    type="email"
                    value={formData.email}
                  />
                  <InputField
                    autoComplete="tel"
                    error={errors.phone}
                    icon={Phone}
                    inputMode="tel"
                    label={"Tel\u00e9fono / WhatsApp"}
                    name="phone"
                    onChange={onChange}
                    placeholder="809-000-0000"
                    type="tel"
                    value={formData.phone}
                  />
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
                  <div className="space-y-4">
                    <TextAreaField
                      error={errors.reason}
                      label="Motivo de consulta"
                      name="reason"
                      onChange={onChange}
                      placeholder="Cu&eacute;ntanos qu&eacute; te gustar&iacute;a evaluar o trabajar en esta sesi&oacute;n."
                      value={formData.reason}
                    />
                    <BankSelector
                      error={errors.bankId}
                      onSelect={onBankSelect}
                      selectedBank={selectedBank}
                      selectedBankId={formData.bankId}
                    />
                    <TextAreaField
                      label="Notas adicionales"
                      name="notes"
                      onChange={onChange}
                      placeholder="Horarios preferidos, necesidades especiales o detalles que quieras compartir."
                      value={formData.notes}
                    />
                  </div>

                  <div className="rounded-[1.6rem] border border-neuro-blue/10 bg-[#f7f9fd] p-4">
                    <div className="flex items-start gap-3">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-neuro-blue text-white shadow-glow">
                        <UploadCloud className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-gray-950">Comprobante de dep&oacute;sito</h4>
                        <p className="mt-1 text-sm leading-6 text-gray-500">
                          Realiza el dep&oacute;sito seg&uacute;n las indicaciones oficiales y sube la captura aqu&iacute;.
                        </p>
                      </div>
                    </div>

                    <label
                      htmlFor="deposit-upload"
                      className={`mt-5 flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[1.4rem] border-2 border-dashed p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-white ${
                        errors.depositFile ? "border-neuro-pink bg-neuro-pink/5" : "border-neuro-blue/20 bg-white/70"
                      }`}
                    >
                      <input
                        id="deposit-upload"
                        accept="image/png,image/jpeg,image/webp,application/pdf"
                        className="hidden"
                        onChange={onFileChange}
                        type="file"
                      />
                      {depositFile ? (
                        <div className="w-full">
                          {depositPreview ? (
                            <img src={depositPreview} alt="" className="mx-auto h-32 w-full max-w-sm rounded-2xl object-cover shadow-sm" />
                          ) : (
                            <div className="mx-auto grid h-24 w-24 place-items-center rounded-2xl bg-neuro-blue/10 text-neuro-blue">
                              <FileCheck className="h-10 w-10" />
                            </div>
                          )}
                          <p className="mt-3 break-all text-sm font-black text-neuro-blue">{depositFile.name}</p>
                          <p className="mt-1 text-xs font-bold text-gray-500">{formatFileSize(depositFile.size)} cargado</p>
                          <div className="mt-4 h-2 overflow-hidden rounded-full bg-neuro-blue/10">
                            <span className="upload-progress block h-full rounded-full bg-neuro-green" />
                          </div>
                        </div>
                      ) : (
                        <>
                          <UploadCloud className="h-10 w-10 text-neuro-blue" />
                          <p className="mt-3 text-sm font-black text-gray-950">Subir captura o PDF</p>
                          <p className="mt-1 text-xs font-bold text-gray-500">JPG, PNG, WEBP o PDF. M&aacute;x. 5MB.</p>
                        </>
                      )}
                    </label>
                    {errors.depositFile && <ErrorText message={errors.depositFile} />}

                    <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neuro-blue/10">
                      <input
                        checked={formData.depositConfirmed}
                        className="mt-1 h-5 w-5 rounded border-gray-300 text-neuro-blue focus:ring-neuro-blue"
                        name="depositConfirmed"
                        onChange={onChange}
                        type="checkbox"
                      />
                      <span>
                        <span className="block text-sm font-black text-gray-950">Ya realic&eacute; el dep&oacute;sito</span>
                        <span className="mt-1 block text-xs font-semibold leading-5 text-gray-500">Subir el comprobante ayuda a reservar tu espacio con mayor rapidez.</span>
                      </span>
                    </label>
                    {errors.depositConfirmed && <ErrorText message={errors.depositConfirmed} />}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-[1.6rem] bg-gradient-to-br from-neuro-blue to-neuro-pink p-5 text-white shadow-glow">
                    <p className="text-sm font-black uppercase text-white/70">Est&aacute;s a un toque</p>
                    <h4 className="mt-3 text-3xl font-black leading-tight">Revisemos todo juntos</h4>
                    <p className="mt-4 text-sm font-semibold leading-6 text-white/80">
                      Cada detalle ayuda al equipo a preparar una evaluaci&oacute;n m&aacute;s humana, clara y enfocada.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <ReviewRow label="Tutor" value={formData.guardianName} />
                    <ReviewRow label="Pacientes" value={patientNames || formData.childName} wide />
                    <ReviewRow label={"Cantidad de ni\u00f1os"} value={formData.childrenCount} />
                    <ReviewRow label="Edad" value={formData.childAge} />
                    <ReviewRow label="Correo" value={formData.email} />
                    <ReviewRow label={"Tel\u00e9fono"} value={formData.phone} />
                    <ReviewRow label="Servicio" value={selectedService.name} />
                    <ReviewRow label="Especialista" value={selectedSpecialist.name} />
                    <ReviewRow label="Banco" value={selectedBank?.name ?? "Pendiente"} wide />
                    <ReviewRow label="Fecha" value={`${formatLongDate(selectedDate)} a las ${selectedSlot}`} wide />
                    <ReviewRow label={"Dep\u00f3sito"} value={depositFile?.name ?? "Pendiente"} wide />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {!submittedCode && (
          <div className="relative flex flex-col-reverse gap-3 border-t border-gray-100 bg-white/85 px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="text-center text-xs font-bold text-gray-500 sm:text-left">
              Frase Neurobaby: <span className="text-neuro-blue">{activeStep.phrase}</span>
            </p>
            <div className="flex gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={onPrevious}
                  disabled={isSubmitting}
                  className="min-h-12 flex-1 rounded-2xl border border-neuro-blue/15 bg-white px-5 text-sm font-black text-neuro-blue transition-all duration-300 hover:-translate-y-0.5 hover:bg-neuro-blue/10 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                >
                  Atr&aacute;s
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={onNext}
                  className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 text-sm font-black text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-neuro-pink sm:flex-none"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSubmit}
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-neuro-blue px-6 text-sm font-black text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-neuro-pink disabled:cursor-not-allowed disabled:opacity-70 sm:flex-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Cargando solicitud
                    </>
                  ) : (
                    <>
                      Enviar solicitud
                      <CheckCircle2 className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InputField({ error, icon: Icon, label, name, onChange, value, type = "text", ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-gray-800">{label}</span>
      <span
        className={`flex min-h-14 items-center gap-3 rounded-2xl border bg-white px-4 shadow-sm transition-all duration-300 focus-within:-translate-y-0.5 focus-within:shadow-glow ${
          error ? "border-neuro-pink ring-2 ring-neuro-pink/10" : "border-gray-100 focus-within:border-neuro-blue"
        }`}
      >
        {Icon && <Icon className="h-5 w-5 shrink-0 text-neuro-blue" />}
        <input
          className="w-full bg-transparent text-sm font-bold text-gray-950 outline-none placeholder:text-gray-400"
          name={name}
          onChange={onChange}
          type={type}
          value={value}
          {...props}
        />
      </span>
      {error && <ErrorText message={error} />}
    </label>
  );
}

function AdditionalChildrenFields({ childrenNames, errors = {}, onChange }) {
  return (
    <div className="rounded-[1.35rem] border border-neuro-blue/10 bg-[#f7f9fd] p-3 sm:col-span-2">
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-neuro-blue/10 text-neuro-blue">
          <Baby className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-black text-gray-950">Nombres de los dem&aacute;s ni&ntilde;os</p>
          <p className="text-xs font-bold text-gray-500">Solo aparece cuando agendas para dos o m&aacute;s.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {childrenNames.map((name, index) => (
          <InputField
            key={`child-${index + 2}`}
            error={errors?.[index]}
            icon={Baby}
            label={`Ni\u00f1o ${index + 2}`}
            name={`additionalChild-${index}`}
            onChange={(event) => onChange(index, event.target.value)}
            placeholder={`Nombre del ni\u00f1o ${index + 2}`}
            value={name}
          />
        ))}
      </div>
    </div>
  );
}

function TextAreaField({ error, label, name, onChange, placeholder, value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-gray-800">{label}</span>
      <textarea
        className={`min-h-36 w-full resize-none rounded-2xl border bg-white px-4 py-3 text-sm font-bold leading-6 text-gray-950 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:-translate-y-0.5 focus:shadow-glow ${
          error ? "border-neuro-pink ring-2 ring-neuro-pink/10" : "border-gray-100 focus:border-neuro-blue"
        }`}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        value={value}
      />
      {error && <ErrorText message={error} />}
    </label>
  );
}

function BankSelector({ error, onSelect, selectedBank, selectedBankId }) {
  const [copiedKey, setCopiedKey] = useState("");
  const transferDetails = selectedBank
    ? [
        { key: "holder", label: "Titular", value: selectedBank.holder },
        { key: "accountType", label: "Tipo de cuenta", value: selectedBank.accountType },
        { key: "accountNumber", label: "No. de cuenta", value: selectedBank.accountNumber },
        { key: "rnc", label: "RNC / Identificaci\u00f3n", value: selectedBank.rnc },
      ]
    : [];

  useEffect(() => {
    setCopiedKey("");
  }, [selectedBankId]);

  const handleCopy = async (key, value) => {
    await copyToClipboard(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(""), 1400);
  };

  const handleCopyAll = () => {
    const text = [`Banco: ${selectedBank.name}`, ...transferDetails.map((item) => `${item.label}: ${item.value}`)].join("\n");
    handleCopy("all", text);
  };

  return (
    <div className="rounded-[1.6rem] border border-neuro-blue/10 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-neuro-pink/10 text-neuro-pink">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-base font-black text-gray-950">&iquest;Desde qu&eacute; banco har&aacute;s el dep&oacute;sito?</h4>
          <p className="mt-1 text-xs font-bold leading-5 text-gray-500">Elige una opci&oacute;n frecuente en Rep&uacute;blica Dominicana para ver los datos de transferencia.</p>
        </div>
      </div>

      {selectedBank ? (
        <div
          className="intake-card relative mt-4 overflow-hidden rounded-[1.4rem] border border-white/30 p-4 text-white shadow-glow"
          style={{
            background: `radial-gradient(circle at 88% 12%, ${selectedBank.accent}55, transparent 28%), linear-gradient(135deg, ${selectedBank.primary}, ${selectedBank.secondary})`,
            boxShadow: `0 26px 70px -36px ${selectedBank.primary}`,
          }}
        >
          <button
            type="button"
            onClick={() => onSelect("")}
            className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/14 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neuro-blue"
            aria-label="Volver a elegir banco"
            title="Cambiar banco"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3 pr-12">
            <BankLogo bank={selectedBank} inverse />
            <div>
              <p className="text-xs font-black uppercase text-white/65">Datos para transferencia</p>
              <h5 className="text-xl font-black">{selectedBank.name}</h5>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyAll}
            className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-2xl bg-white/14 px-4 text-xs font-black text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-neuro-blue"
          >
            {copiedKey === "all" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedKey === "all" ? "Copiado" : "Copiar todo"}
          </button>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {transferDetails.map((item) => (
              <TransferDetail
                key={item.key}
                isCopied={copiedKey === item.key}
                label={item.label}
                onCopy={() => handleCopy(item.key, item.value)}
                value={item.value}
              />
            ))}
          </div>

          <p className="mt-4 rounded-2xl bg-white/12 px-3 py-2 text-xs font-semibold leading-5 text-white/78">
            Al finalizar, sube la captura del dep&oacute;sito para reservar tu espacio con m&aacute;s rapidez.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {transferBanks.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => onSelect(bank.id)}
              className="group flex min-h-[4.6rem] items-center justify-between rounded-[1.35rem] border border-transparent bg-[#eef1f8] px-4 text-left text-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              style={{
                "--bank-primary": bank.primary,
                "--bank-secondary": bank.secondary,
              }}
            >
              <span className="flex min-w-0 items-center gap-3">
                <BankLogo bank={bank} />
                <span className="min-w-0">
                  <span className="block truncate text-base font-black group-hover:text-[var(--bank-primary)]">{bank.shortName}</span>
                  <span className="mt-0.5 block text-[0.66rem] font-black uppercase leading-tight text-gray-400">{bank.name}</span>
                </span>
              </span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gray-300 text-transparent transition-all duration-300 group-hover:border-[var(--bank-primary)] group-hover:text-[var(--bank-primary)]">
                <Check className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      )}

      {error && <ErrorText message={error} />}
    </div>
  );
}

function BankLogo({ bank, inverse = false }) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <span
      className={`relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[1.05rem] shadow-sm ${
        inverse ? "ring-1 ring-white/25" : "ring-1 ring-black/5"
      }`}
      style={{
        background: `linear-gradient(135deg, ${bank.primary}, ${bank.secondary})`,
      }}
      aria-hidden="true"
    >
      {!hasImageError ? (
        <img
          src={bank.logoSrc}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setHasImageError(true)}
        />
      ) : (
        <span className="text-xs font-black text-white">{bank.logoFallback}</span>
      )}
    </span>
  );
}

function TransferDetail({ isCopied, label, onCopy, value }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/12 px-3 py-2 text-sm backdrop-blur-md">
      <span className="min-w-0">
        <span className="block font-bold text-white/68">{label}</span>
        <span className="mt-0.5 block break-words font-black text-white">{value}</span>
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/12 text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neuro-blue"
        aria-label={`Copiar ${label}`}
        title={`Copiar ${label}`}
      >
        {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}

function ErrorText({ message }) {
  return (
    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-black text-neuro-pink">
      <AlertCircle className="h-4 w-4" />
      {message}
    </p>
  );
}

function ReviewRow({ label, value, wide = false }) {
  return (
    <div className={`rounded-2xl bg-[#eef1f8] p-4 ${wide ? "sm:col-span-2" : ""}`}>
      <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-black leading-5 text-gray-950">{value}</p>
    </div>
  );
}
