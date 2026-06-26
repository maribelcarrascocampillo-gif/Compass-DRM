const data = {
  clinicas: [
    {
      id: 1,
      nombre: "Clínica Centro",
      direccion: "Calle Mayor 18",
      ciudad: "Madrid",
      telefono: "910 100 200",
      facturacion: {
        nombreFiscal: "Clínica Centro",
        nif: "",
        direccionFiscal: "Calle Mayor 18",
        ciudadFiscal: "Madrid",
        codigoPostal: "",
        provincia: "Madrid",
      },
    },
    {
      id: 2,
      nombre: "Clínica Norte",
      direccion: "Avenida Europa 45",
      ciudad: "Madrid",
      telefono: "910 300 400",
      facturacion: {
        nombreFiscal: "Clínica Norte",
        nif: "",
        direccionFiscal: "Avenida Europa 45",
        ciudadFiscal: "Madrid",
        codigoPostal: "",
        provincia: "Madrid",
      },
    },
  ],
  usuariosApp: [
    {
      id: 1,
      profesionalId: 4,
      nombre: "Maribel Carrasco",
      usuario: "maribel",
      password: "Maribel2026!",
      rol: "Gestora principal",
      permisos: ["*"],
      activo: true,
    },
  ],
  servicios: [
    {
      id: 1,
      clinicaId: 1,
      nombre: "Logopedia",
      categoria: "Terapia",
      duracion: 45,
      precio: 45,
      activo: true,
    },
    {
      id: 2,
      clinicaId: 1,
      nombre: "Fisioterapia",
      categoria: "Terapia",
      duracion: 60,
      precio: 50,
      activo: true,
    },
    {
      id: 3,
      clinicaId: 2,
      nombre: "Psicología infantil",
      categoria: "Terapia",
      duracion: 50,
      precio: 55,
      activo: true,
    },
    {
      id: 4,
      clinicaId: 2,
      nombre: "Terapia ocupacional",
      categoria: "Consulta",
      duracion: 45,
      precio: 48,
      activo: true,
    },
  ],
  pacienteServicios: [
    {
      pacienteId: 1,
      servicioId: 1,
      profesionalId: 1,
      historialProfesionales: [{ profesionalId: 1, nombre: "Elena García Vidal", desde: "2026-06-03", hasta: "", motivo: "Asignación inicial" }],
      periodicidadFija: true,
      fechaProximaRevision: "2026-06-27",
    },
    {
      pacienteId: 2,
      servicioId: 3,
      profesionalId: 3,
      historialProfesionales: [{ profesionalId: 3, nombre: "Irene Campos León", desde: "2026-06-05", hasta: "", motivo: "Asignación inicial" }],
      periodicidadFija: false,
      fechaProximaRevision: "2026-06-28",
    },
    { pacienteId: 3, servicioId: 4, profesionalId: null, historialProfesionales: [], periodicidadFija: false, fechaProximaRevision: "2026-06-29" },
    {
      pacienteId: 4,
      servicioId: 2,
      profesionalId: 2,
      historialProfesionales: [{ profesionalId: 2, nombre: "Raúl Moreno Sanz", desde: "2026-06-18", hasta: "", motivo: "Asignación inicial" }],
      periodicidadFija: false,
      fechaProximaRevision: "2026-06-30",
    },
    {
      pacienteId: 5,
      servicioId: 1,
      profesionalId: 1,
      historialProfesionales: [{ profesionalId: 1, nombre: "Elena García Vidal", desde: "2026-06-10", hasta: "", motivo: "Asignación inicial" }],
      periodicidadFija: true,
      fechaProximaRevision: "2026-07-08",
    },
    {
      pacienteId: 5,
      servicioId: 2,
      profesionalId: 2,
      historialProfesionales: [{ profesionalId: 2, nombre: "Raúl Moreno Sanz", desde: "2026-06-20", hasta: "", motivo: "Asignación inicial" }],
      periodicidadFija: false,
      fechaProximaRevision: "2026-07-08",
    },
  ],
  horariosFijos: [
    {
      id: 1,
      pacienteId: 1,
      servicioId: 1,
      profesionalId: 1,
      diaSemana: 5,
      hora: "17:00",
      activo: true,
      googleRecurringEventId: "gcal-recurring-laura-logopedia-viernes-1700",
      syncEstado: "sincronizado",
      notas: "Logopedia semanal fija.",
    },
    {
      id: 2,
      pacienteId: 5,
      servicioId: 1,
      profesionalId: 1,
      diaSemana: 2,
      hora: "16:00",
      activo: true,
      googleRecurringEventId: "gcal-recurring-lucia-logopedia-martes-1600",
      syncEstado: "sincronizado",
      notas: "Primera sesión semanal fija.",
    },
    {
      id: 3,
      pacienteId: 5,
      servicioId: 1,
      profesionalId: 1,
      diaSemana: 4,
      hora: "18:00",
      activo: true,
      googleRecurringEventId: "gcal-recurring-lucia-logopedia-jueves-1800",
      syncEstado: "sincronizado",
      notas: "Segunda sesión semanal fija.",
    },
  ],
  citas: [
    {
      id: 1,
      pacienteId: 1,
      servicioId: 1,
      profesionalId: 1,
      fecha: "2026-06-27",
      hora: "17:00",
      estado: "Programada",
      googleEventId: "gcal-event-laura-20260627-1700",
      syncEstado: "sincronizado",
      notas: "Sesión semanal de logopedia.",
    },
    {
      id: 2,
      pacienteId: 4,
      servicioId: 2,
      profesionalId: 2,
      fecha: "2026-06-30",
      hora: "18:30",
      estado: "Programada",
      googleEventId: "gcal-event-sofia-20260630-1830",
      syncEstado: "sincronizado",
      notas: "Revisión de fisioterapia.",
    },
  ],
  googleEventosExternos: [],
  profesionales: [
    {
      id: 1,
      clinicaId: 1,
      nombre: "Elena",
      apellidos: "García Vidal",
      puesto: "Logopeda",
      email: "elena.garcia@example.com",
      telefono: "644 100 200",
      dni: "11111111A",
      fechaAlta: "2025-09-01",
      estado: "Activo",
      colegiacion: "CLM-12345",
      googleCalendar: {
        conectado: true,
        calendarId: "elena.garcia@example.com",
        syncToken: "sync-elena-demo",
        ultimoSync: "2026-06-24T09:30:00",
      },
      notas: "Especializada en intervención infantil y dificultades de lectoescritura.",
    },
    {
      id: 2,
      clinicaId: 1,
      nombre: "Raúl",
      apellidos: "Moreno Sanz",
      puesto: "Fisioterapeuta",
      email: "raul.moreno@example.com",
      telefono: "644 300 400",
      dni: "22222222B",
      fechaAlta: "2026-01-15",
      estado: "Activo",
      colegiacion: "FIS-67890",
      googleCalendar: {
        conectado: true,
        calendarId: "raul.moreno@example.com",
        syncToken: "sync-raul-demo",
        ultimoSync: "2026-06-24T09:20:00",
      },
      notas: "Apoyo a pacientes con seguimiento motor y tratamiento combinado.",
    },
    {
      id: 3,
      clinicaId: 2,
      nombre: "Irene",
      apellidos: "Campos León",
      puesto: "Psicóloga",
      email: "irene.campos@example.com",
      telefono: "655 500 600",
      dni: "33333333C",
      fechaAlta: "2024-10-10",
      estado: "Activo",
      colegiacion: "M-24680",
      googleCalendar: {
        conectado: false,
        calendarId: "",
        syncToken: "",
        ultimoSync: "",
      },
      notas: "Atención infantojuvenil y coordinación con familias.",
    },
    {
      id: 4,
      clinicaId: 1,
      nombre: "Maribel",
      apellidos: "Carrasco",
      puesto: "Gestora principal · Logopeda",
      email: "",
      telefono: "",
      dni: "",
      fechaAlta: "2026-06-25",
      estado: "Activo",
      colegiacion: "",
      googleCalendar: {
        conectado: false,
        calendarId: "",
        syncToken: "",
        ultimoSync: "",
      },
      notas: "Responsable principal del centro, administradora de la aplicación y logopeda asignable a pacientes.",
      perfilGestion: true,
      serviciosClinicos: ["Logopedia"],
    },
  ],
  documentosProfesionales: [
    {
      id: 1,
      profesionalId: 1,
      nombre: "Contrato Elena García.pdf",
      tipo: "Contrato de trabajo",
      descripcion: "Contrato laboral firmado.",
      notas: "Alta inicial septiembre 2025.",
      fecha: "2025-09-01",
    },
    {
      id: 2,
      profesionalId: 1,
      nombre: "Certificado delitos sexuales Elena.pdf",
      tipo: "Certificado de delitos sexuales",
      descripcion: "Certificado actualizado.",
      notas: "Pendiente revisar caducidad según protocolo interno.",
      fecha: "2026-01-12",
    },
    {
      id: 3,
      profesionalId: 1,
      nombre: "Diploma intervención lectoescritura.pdf",
      tipo: "Diplomas y formación",
      descripcion: "Formación especializada.",
      notas: "Útil para expedientes de calidad.",
      fecha: "2025-06-20",
    },
    {
      id: 4,
      profesionalId: 2,
      nombre: "Colegiación Raúl Moreno.pdf",
      tipo: "Colegiación",
      descripcion: "Justificante de colegiación profesional.",
      notas: "Número FIS-67890.",
      fecha: "2026-01-10",
    },
    {
      id: 5,
      profesionalId: 3,
      nombre: "Contrato Irene Campos.pdf",
      tipo: "Contrato de trabajo",
      descripcion: "Contrato laboral firmado.",
      notas: "Revisar anexos de confidencialidad.",
      fecha: "2024-10-10",
    },
  ],
  clientes: [
    {
      id: 1,
      clinicaId: 1,
      nombre: "Ana",
      apellidos: "Ruiz Gómez",
      empresa: "",
      email: "ana.ruiz@example.com",
      telefono: "600 111 222",
      direccion: "Calle de Alcalá 120",
      ciudad: "Madrid",
      provincia: "Madrid",
      codigoPostal: "28009",
      pais: "España",
      lopd: true,
      facturasPendientes: 1,
      facturacionIgualCliente: true,
      facturacion: {
        nombreFiscal: "Ana Ruiz Gómez",
        nif: "12345678A",
        direccion: "Calle de Alcalá 120",
        ciudad: "Madrid",
        provincia: "Madrid",
        codigoPostal: "28009",
        pais: "España",
      },
      notas:
        "Madre de Laura. Prefiere comunicación por email. Pendiente enviar recordatorio de próxima revisión trimestral.",
    },
    {
      id: 2,
      clinicaId: 2,
      nombre: "Clínica Colegios Norte",
      apellidos: "",
      empresa: "Clínica Colegios Norte S.L.",
      email: "admin@colegiosnorte.test",
      telefono: "910 222 333",
      direccion: "Avenida de Europa 45",
      ciudad: "Madrid",
      provincia: "Madrid",
      codigoPostal: "28023",
      pais: "España",
      lopd: false,
      facturasPendientes: 0,
      facturacionIgualCliente: false,
      facturacion: {
        nombreFiscal: "Clínica Colegios Norte S.L.",
        nif: "B87654321",
        direccion: "Calle Fiscal 8, Planta 2",
        ciudad: "Madrid",
        provincia: "Madrid",
        codigoPostal: "28020",
        pais: "España",
      },
      notas:
        "Entidad pagadora. Enviar facturas agrupadas a final de mes. Falta revisar documentación de protección de datos.",
    },
    {
      id: 3,
      clinicaId: 2,
      nombre: "Carlos",
      apellidos: "Santos Pérez",
      empresa: "",
      email: "carlos.santos@example.com",
      telefono: "611 444 555",
      direccion: "Paseo de la Chopera 14",
      ciudad: "Alcobendas",
      provincia: "Madrid",
      codigoPostal: "28100",
      pais: "España",
      lopd: true,
      facturasPendientes: 2,
      facturacionIgualCliente: true,
      facturacion: {
        nombreFiscal: "Carlos Santos Pérez",
        nif: "23456789B",
        direccion: "Paseo de la Chopera 14",
        ciudad: "Alcobendas",
        provincia: "Madrid",
        codigoPostal: "28100",
        pais: "España",
      },
      notas:
        "Padre de Daniel. Necesita justificante mensual para el colegio. Mejor llamar por la tarde.",
    },
    {
      id: 4,
      clinicaId: 1,
      nombre: "Marta",
      apellidos: "López Cano",
      empresa: "",
      email: "marta.lopez@example.com",
      telefono: "622 777 888",
      direccion: "Calle Encina 7",
      ciudad: "Pozuelo de Alarcón",
      provincia: "Madrid",
      codigoPostal: "28223",
      pais: "España",
      lopd: true,
      facturasPendientes: 0,
      facturacionIgualCliente: true,
      facturacion: {
        nombreFiscal: "Marta López Cano",
        nif: "34567890C",
        direccion: "Calle Encina 7",
        ciudad: "Pozuelo de Alarcón",
        provincia: "Madrid",
        codigoPostal: "28223",
        pais: "España",
      },
      notas:
        "Paciente adulta. Interesada en recibir pautas por correo después de cada revisión.",
    },
  ],
  pacientes: [
    {
      id: 1,
      clienteId: 1,
      nombre: "Laura",
      apellidos: "Martín Ruiz",
      especialidad: "Logopedia",
      profesionalId: 1,
      fechaNacimiento: "2017-04-16",
      motivo: "Dificultades articulatorias",
      estado: "Activo",
      periodicidadFija: true,
      fechaProximaRevision: "2026-06-27",
    },
    {
      id: 2,
      clienteId: 3,
      nombre: "Daniel",
      apellidos: "Santos Pérez",
      especialidad: "Psicología infantil",
      profesionalId: 3,
      fechaNacimiento: "2014-11-02",
      motivo: "Seguimiento emocional",
      estado: "Activo",
      periodicidadFija: false,
      fechaProximaRevision: "2026-06-28",
    },
    {
      id: 3,
      clienteId: 4,
      nombre: "Marta",
      apellidos: "López Cano",
      especialidad: "Terapia ocupacional",
      profesionalId: null,
      fechaNacimiento: "1992-06-08",
      motivo: "Plan de terapia ocupacional",
      estado: "Revisión",
      periodicidadFija: false,
      fechaProximaRevision: "2026-06-29",
    },
    {
      id: 4,
      clienteId: 2,
      nombre: "Sofía",
      apellidos: "Navas Gil",
      especialidad: "Fisioterapia",
      profesionalId: 2,
      fechaNacimiento: "2012-09-21",
      motivo: "Dolor cervical recurrente",
      estado: "Activo",
      periodicidadFija: false,
      fechaProximaRevision: "2026-06-30",
    },
    {
      id: 5,
      clienteId: 3,
      nombre: "Lucía",
      apellidos: "Santos Pérez",
      especialidad: "Logopedia",
      profesionalId: 1,
      fechaNacimiento: "2018-03-14",
      motivo: "Dificultades de lectoescritura",
      estado: "Activo",
      periodicidadFija: false,
      fechaProximaRevision: "2026-07-08",
    },
  ],
  otrosContactos: [
    {
      id: 1,
      pacienteId: 1,
      clienteId: 1,
      nombre: "Antonio",
      apellidos: "Ruiz Moreno",
      relacion: "Abuelo",
      tipo: "Familiar",
      email: "antonio.ruiz@example.com",
      telefono: "611 222 333",
      notas: "Puede recoger a Laura los viernes con autorización familiar.",
    },
    {
      id: 2,
      pacienteId: 2,
      clienteId: 3,
      nombre: "Marta",
      apellidos: "Vega Torres",
      relacion: "Maestra tutora",
      tipo: "Centro educativo",
      email: "marta.vega@colegioejemplo.es",
      telefono: "913 222 111",
      notas: "Coordinar pautas escolares y adaptación de tareas.",
    },
    {
      id: 3,
      pacienteId: 5,
      clienteId: 3,
      nombre: "Dr. Javier",
      apellidos: "Prieto Salas",
      relacion: "Pediatra",
      tipo: "Sanitario externo",
      email: "jprieto@example.com",
      telefono: "910 888 777",
      notas: "Contacto para contrastar antecedentes médicos relevantes.",
    },
  ],
  sesiones: [
    {
      id: 1,
      pacienteId: 1,
      servicioId: 1,
      profesionalId: 1,
      fecha: "2026-06-10",
      especialidad: "Logopedia",
      motivo: "Articulación",
      tratamiento: "Trabajo de discriminación auditiva y producción guiada.",
      observaciones: "Buena colaboración.",
      videos: [
        {
          id: 1,
          nombre: "seguimiento-articulacion-laura.mp4",
          descripcion: "Vídeo breve de producción guiada para comparar evolución.",
        },
      ],
    },
    {
      id: 2,
      pacienteId: 2,
      servicioId: 3,
      profesionalId: 3,
      fecha: "2026-06-12",
      especialidad: "Psicología infantil",
      motivo: "Seguimiento",
      tratamiento: "Registro emocional y estrategias de regulación.",
      observaciones: "Revisar evolución en próxima sesión.",
      videos: [],
    },
    {
      id: 3,
      pacienteId: 3,
      servicioId: 4,
      profesionalId: null,
      fecha: "2026-06-17",
      especialidad: "Terapia ocupacional",
      motivo: "Revisión",
      tratamiento: "Ajuste de pauta semanal.",
      observaciones: "Traer registro de comidas.",
      videos: [],
    },
    {
      id: 4,
      pacienteId: 4,
      servicioId: 2,
      profesionalId: 2,
      fecha: "2026-06-18",
      especialidad: "Fisioterapia",
      motivo: "Valoración inicial",
      tratamiento: "Exploración cervical y pauta de ejercicios suaves.",
      observaciones: "Revisar movilidad en dos semanas.",
      videos: [],
    },
  ],
  historiasClinicas: [
    {
      pacienteId: 1,
      servicioId: 1,
      anamnesis: {
        fecha: "2026-06-03",
        demanda: "Dificultades para pronunciar algunos fonemas en conversación espontánea.",
        antecedentes: "Sin antecedentes médicos relevantes aportados por la familia.",
        evaluacionInicial: "Se observa buena comprensión y colaboración. Dificultad principal en articulación.",
        observaciones: "Familia implicada. Conviene pautar práctica breve en casa.",
      },
      pruebas: [
        {
          id: 1,
          nombre: "Registro fonológico inicial",
          fecha: "2026-06-03",
          resultado: "Dificultad en fonemas vibrantes y grupos consonánticos.",
          interpretacion: "Se recomienda intervención específica en articulación y generalización.",
          archivos: [],
        },
      ],
      objetivos: [
        {
          id: 1,
          tipo: "General",
          area: "Articulación",
          descripcion: "Mejorar la producción de fonemas alterados en palabra y frase.",
          estado: "En curso",
        },
        {
          id: 2,
          tipo: "Específico",
          area: "Generalización",
          descripcion: "Trasladar los avances a conversación espontánea.",
          estado: "En curso",
        },
      ],
    },
    {
      pacienteId: 2,
      servicioId: 3,
      anamnesis: {
        fecha: "2026-06-05",
        demanda: "Seguimiento emocional y apoyo en estrategias de regulación.",
        antecedentes: "La familia refiere cambios recientes en el entorno escolar.",
        evaluacionInicial: "Buena capacidad de reflexión, con dificultad para anticipar situaciones de estrés.",
        observaciones: "Trabajar coordinación con familia si autorizan compartir pautas.",
      },
      pruebas: [
        {
          id: 2,
          nombre: "Entrevista clínica inicial",
          fecha: "2026-06-05",
          resultado: "Se identifican dificultades para anticipar y expresar malestar.",
          interpretacion: "Priorizar objetivos de regulación emocional y comunicación familiar.",
          archivos: [],
        },
      ],
      objetivos: [
        {
          id: 3,
          tipo: "General",
          area: "Regulación emocional",
          descripcion: "Identificar señales corporales y usar estrategias de calma.",
          estado: "En curso",
        },
      ],
    },
  ],
  facturas: [
    {
      id: "F-2026-001",
      clienteId: 1,
      pacienteId: 1,
      fecha: "2026-06-01",
      estado: "Sin pagar",
      metodo: "Transferencia bancaria",
      total: 180,
    },
    {
      id: "F-2026-002",
      clienteId: 2,
      pacienteId: 4,
      fecha: "2026-06-04",
      estado: "Pagado",
      metodo: "Tarjeta",
      total: 240,
    },
    {
      id: "F-2026-003",
      clienteId: 3,
      pacienteId: 2,
      pacienteIds: [2, 5],
      fecha: "2026-06-11",
      estado: "Sin pagar",
      metodo: "Efectivo",
      total: 470,
    },
    {
      id: "F-2026-004",
      clienteId: 4,
      pacienteId: 3,
      fecha: "2026-06-18",
      estado: "Pagado",
      metodo: "Tarjeta",
      total: 95,
    },
    {
      id: "F-2026-005",
      clienteId: 3,
      pacienteId: 5,
      fecha: "2026-04-08",
      estado: "Pagado",
      metodo: "Transferencia bancaria",
      total: 150,
    },
    {
      id: "F-2026-006",
      clienteId: 3,
      pacienteId: 2,
      fecha: "2026-02-12",
      estado: "Pagado",
      metodo: "Tarjeta",
      total: 210,
    },
    {
      id: "F-2026-007",
      clienteId: 3,
      pacienteId: 5,
      fecha: "2025-11-22",
      estado: "Sin pagar",
      metodo: "Transferencia bancaria",
      total: 180,
    },
  ],
  documentos: [
    {
      id: 1,
      pacienteId: 1,
      clienteId: 1,
      nombre: "Informe inicial logopedia.pdf",
      tipo: "Informe del centro",
      descripcion: "Valoración inicial de logopedia.",
      notas: "Revisar antes de preparar informe trimestral.",
      fecha: "2026-05-20",
    },
    {
      id: 2,
      pacienteId: 2,
      clienteId: 3,
      nombre: "Información tratamiento datos Daniel.pdf",
      tipo: "Información sobre el tratamiento de los datos (LOPD)",
      descripcion: "Documento informado y firmado por tutor legal.",
      notas: "Documento recibido en papel y digitalizado.",
      fecha: "2026-05-28",
    },
    {
      id: 3,
      pacienteId: 3,
      clienteId: 4,
      nombre: "Pauta terapia ocupacional junio.pdf",
      tipo: "Informe del centro",
      descripcion: "Pauta de terapia ocupacional entregada tras revisión.",
      notas: "Enviar actualización en próxima sesión.",
      fecha: "2026-06-17",
    },
    {
      id: 4,
      pacienteId: 4,
      clienteId: 2,
      nombre: "Valoración fisioterapia inicial.pdf",
      tipo: "Informe del centro",
      descripcion: "Exploración inicial cervical.",
      notas: "Adjuntado por la entidad pagadora.",
      fecha: "2026-06-18",
    },
    {
      id: 5,
      pacienteId: 1,
      clienteId: 1,
      nombre: "Información tratamiento datos Laura.pdf",
      tipo: "Información sobre el tratamiento de los datos (LOPD)",
      descripcion: "Información RGPD y autorización de tratamiento de datos.",
      notas: "Firmado por Ana Ruiz Gómez.",
      fecha: "2026-05-18",
    },
    {
      id: 6,
      pacienteId: 2,
      clienteId: 3,
      nombre: "Informe externo colegio Daniel.pdf",
      tipo: "Informe externo",
      descripcion: "Informe aportado por el centro educativo.",
      notas: "Tener en cuenta para coordinación con tutoría.",
      fecha: "2026-06-02",
    },
    {
      id: 7,
      pacienteId: 5,
      clienteId: 3,
      nombre: "Información tratamiento datos Lucía.pdf",
      tipo: "Información sobre el tratamiento de los datos (LOPD)",
      descripcion: "Información sobre tratamiento de datos de Lucía.",
      notas: "Firmado por Carlos Santos Pérez.",
      fecha: "2026-06-05",
    },
    {
      id: 8,
      pacienteId: null,
      clienteId: 3,
      nombre: "Autorización recogida menores.pdf",
      tipo: "Otro documento",
      descripcion: "Autorización administrativa del cliente para recogida de menores.",
      notas: "Documento común para Daniel y Lucía.",
      fecha: "2026-06-06",
    },
  ],
};

const GOOGLE_CALENDAR_CONFIG_KEY = "gestionClinicaGoogleCalendarConfig";
const googleCalendarConfig = loadGoogleCalendarConfig();
const googleCalendarState = {
  gapiReady: false,
  gisReady: false,
  tokenClient: null,
  activeProfessionalId: null,
  previewProfessionalId: null,
};

const GOOGLE_CALENDAR_DISCOVERY_DOC = "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest";
const GOOGLE_CALENDAR_SCOPES = "https://www.googleapis.com/auth/calendar.events";

const sectionTitles = {
  dashboard: "Inicio",
  clientes: "Clientes",
  clinicas: "Sedes",
  pacientes: "Pacientes",
  "otros-contactos": "Otros contactos",
  sesiones: "Sesiones",
  facturas: "Facturas",
  servicios: "Servicios y tarifas",
  contabilidad: "Contabilidad",
  objetivos: "Objetivos",
  documentos: "Documentos",
  "google-calendar": "Google Calendar",
  ia: "Asistente IA",
};

const permissionDefinitions = [
  { id: "dashboard", label: "Inicio / dashboard", group: "General" },
  { id: "clientes", label: "Clientes", group: "Usuarios" },
  { id: "pacientes", label: "Pacientes", group: "Usuarios" },
  { id: "otros-contactos", label: "Otros contactos", group: "Usuarios" },
  { id: "clinicas", label: "Sedes y profesionales", group: "Administración" },
  { id: "facturas", label: "Facturas", group: "Administración" },
  { id: "contabilidad", label: "Contabilidad", group: "Administración" },
  { id: "servicios", label: "Servicios y tarifas", group: "Centro" },
  { id: "sesiones", label: "Sesiones", group: "Centro" },
  { id: "objetivos", label: "Objetivos", group: "Centro" },
  { id: "documentos", label: "Documentos", group: "Centro" },
  { id: "google-calendar", label: "Google Calendar", group: "Herramientas" },
  { id: "ia", label: "Asistente IA", group: "Herramientas" },
];

let currentSection = "dashboard";
let clientNotesSaveTimer = null;

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(value);

const formatDate = (value) =>
  new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

function calculateAge(birthDateValue, referenceDate = new Date()) {
  const detailedAge = calculateDetailedAge(birthDateValue, referenceDate);
  return detailedAge ? detailedAge.years : null;
}

function calculateDetailedAge(birthDateValue, referenceDate = new Date()) {
  if (!birthDateValue) return null;
  const birthDate = new Date(`${birthDateValue}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) return null;

  let years = referenceDate.getFullYear() - birthDate.getFullYear();
  let months = referenceDate.getMonth() - birthDate.getMonth();

  if (referenceDate.getDate() < birthDate.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(years, 0),
    months: Math.max(months, 0),
  };
}

function formatAge(birthDateValue) {
  const age = calculateDetailedAge(birthDateValue);
  if (!age) return "Sin fecha";
  if (age.years >= 16) return `${age.years} año${age.years === 1 ? "" : "s"}`;
  return `${age.years} año${age.years === 1 ? "" : "s"} y ${age.months} mes${age.months === 1 ? "" : "es"}`;
}

function patientHasLopdDocument(patientId) {
  if (!patientId) return false;
  return data.documentos.some(
    (documento) => documento.pacienteId === Number(patientId) && documento.tipo.includes("LOPD") && Boolean(documento.fileUrl),
  );
}

function needsPrivacySelfSignatureWarning(birthDateValue, patientId = null) {
  const age = calculateAge(birthDateValue);
  const needsSelfSignature = age !== null && age >= 16 && age < 18;
  return needsSelfSignature && !patientHasLopdDocument(patientId);
}

function renderPrivacySelfSignatureWarning(birthDateValue, patientId = null) {
  return `
    <div class="privacy-age-warning ${needsPrivacySelfSignatureWarning(birthDateValue, patientId) ? "" : "hidden"}" data-privacy-age-warning>
      <strong>Atención LOPD</strong>
      <span>Entre 16 y 18 años, la información sobre protección de datos debe firmarla el propio paciente. Mantener aviso hasta subir el documento LOPD.</span>
    </div>
  `;
}

const getCliente = (id) => data.clientes.find((cliente) => cliente.id === id);
const getPaciente = (id) => data.pacientes.find((paciente) => paciente.id === id);
const getClinica = (id) => data.clinicas.find((clinica) => clinica.id === id);
const getServicio = (id) => data.servicios.find((servicio) => servicio.id === id);
const getProfesional = (id) => data.profesionales.find((profesional) => profesional.id === id);
const getOtroContacto = (id) => data.otrosContactos.find((contacto) => contacto.id === id);
const getClienteNombre = (cliente) => cliente?.empresa || `${cliente?.nombre ?? ""} ${cliente?.apellidos ?? ""}`.trim();
const getPacienteNombre = (paciente) => `${paciente?.nombre ?? ""} ${paciente?.apellidos ?? ""}`.trim();
const getProfesionalNombre = (profesional) => `${profesional?.nombre ?? ""} ${profesional?.apellidos ?? ""}`.trim();
const getPacienteClinica = (paciente) => getClinica(getCliente(paciente?.clienteId)?.clinicaId);
const getPatientServiceAssignments = (patientId) =>
  data.pacienteServicios
    .filter((item) => item.pacienteId === Number(patientId))
    .map((item) => ({
      ...item,
      servicio: getServicio(item.servicioId),
      profesional: getProfesional(item.profesionalId),
    }))
    .filter((item) => item.servicio);
const getPrimaryPatientServiceAssignment = (patientId, serviceId = null) => {
  const assignments = getPatientServiceAssignments(patientId);
  return assignments.find((item) => item.servicioId === Number(serviceId)) || assignments[0] || null;
};
const todayIso = () => new Date().toISOString().slice(0, 10);
function ensureProfessionalHistory(assignment) {
  if (!assignment.historialProfesionales) assignment.historialProfesionales = [];
  if (assignment.profesionalId && !assignment.historialProfesionales.some((item) => item.profesionalId === assignment.profesionalId && !item.hasta)) {
    const profesional = getProfesional(assignment.profesionalId);
    assignment.historialProfesionales.push({
      profesionalId: assignment.profesionalId,
      nombre: profesional ? getProfesionalNombre(profesional) : "Profesional eliminado",
      desde: todayIso(),
      hasta: "",
      motivo: "Asignación inicial",
    });
  }
  return assignment.historialProfesionales;
}
function registerProfessionalAssignmentChange(assignment, nextProfessionalId, reason = "Cambio de profesional") {
  if (!assignment) return;
  ensureProfessionalHistory(assignment);
  const currentId = Number(assignment.profesionalId) || null;
  const nextId = Number(nextProfessionalId) || null;
  if (currentId === nextId) return;

  const currentOpenEntry = assignment.historialProfesionales.find((item) => !item.hasta && item.profesionalId === currentId);
  if (currentOpenEntry) {
    currentOpenEntry.hasta = todayIso();
    currentOpenEntry.motivoSalida = reason;
  }

  assignment.profesionalId = nextId;

  if (nextId) {
    const nextProfessional = getProfesional(nextId);
    assignment.historialProfesionales.push({
      profesionalId: nextId,
      nombre: nextProfessional ? getProfesionalNombre(nextProfessional) : "Profesional eliminado",
      desde: todayIso(),
      hasta: "",
      motivo: reason,
    });
  }
}
const findServiceForClientSpecialty = (clientId, specialtyName) => {
  const cliente = getCliente(Number(clientId));
  const normalizedSpecialty = normalizeSearchText(specialtyName);
  return (
    data.servicios.find(
      (servicio) => servicio.clinicaId === cliente?.clinicaId && normalizeSearchText(servicio.nombre) === normalizedSpecialty,
    ) ||
    data.servicios.find(
      (servicio) =>
        servicio.clinicaId === cliente?.clinicaId &&
        (normalizeSearchText(servicio.nombre).includes(normalizedSpecialty) ||
          normalizedSpecialty.includes(normalizeSearchText(servicio.nombre))),
    )
  );
};
const parsePatientServiceKey = (value) => {
  const [patientId, serviceId] = String(value ?? "").split(":").map(Number);
  return { patientId, serviceId: Number.isFinite(serviceId) ? serviceId : null };
};
const makePatientServiceKey = (patientId, serviceId) => `${patientId}:${serviceId ?? ""}`;
const getPacienteProfesionalPrincipal = (paciente) => {
  if (!paciente) return null;
  const assignedProfessional = getProfesional(Number(paciente.profesionalId));
  if (assignedProfessional) return assignedProfessional;
  const assignedServiceProfessional = getPatientServiceAssignments(paciente.id).find((item) => item.profesional)?.profesional;
  if (assignedServiceProfessional) return assignedServiceProfessional;
  const fixedSchedule = data.horariosFijos.find((horario) => horario.pacienteId === paciente.id && horario.activo);
  if (fixedSchedule) return getProfesional(fixedSchedule.profesionalId);
  const appointment = data.citas.find((cita) => cita.pacienteId === paciente.id && cita.estado === "Programada");
  return appointment ? getProfesional(appointment.profesionalId) : null;
};
const normalizeSearchText = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const escapeAttribute = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const AUTH_STORAGE_KEY = "gestion_clinica_usuario_activo";
const AUTH_DISABLED_FOR_PREVIEW = true;
let currentAppUser = null;

function findAppUser(username, password) {
  const normalizedUsername = normalizeSearchText(username);
  return data.usuariosApp.find(
    (usuario) =>
      usuario.activo &&
      normalizeSearchText(usuario.usuario) === normalizedUsername &&
      usuario.password === String(password ?? ""),
  );
}

function isAdminUser(user = currentAppUser) {
  return user?.rol === "Gestora principal" || user?.permisos?.includes("*");
}

function userCanAccess(sectionId, user = currentAppUser) {
  if (!user) return false;
  if (isAdminUser(user)) return true;
  return (user.permisos ?? []).includes(sectionId);
}

function getClinicalServicePermissionId(servicio) {
  return `historia-servicio:${normalizeSearchText(servicio?.nombre ?? "").replace(/\s+/g, "-")}`;
}

function getClinicalServicePermissionDefinitions() {
  const seen = new Set();
  return data.servicios
    .map((servicio) => ({
      id: getClinicalServicePermissionId(servicio),
      label: servicio.nombre,
      group: "Historiales clínicos por servicio",
      serviceName: servicio.nombre,
    }))
    .filter((permission) => {
      if (seen.has(permission.id)) return false;
      seen.add(permission.id);
      return true;
    })
    .sort((a, b) => a.label.localeCompare(b.label, "es"));
}

function userCanAccessClinicalService(serviceId, user = currentAppUser) {
  if (!user) return false;
  if (isAdminUser(user)) return true;
  const servicio = getServicio(Number(serviceId));
  if (!servicio) return false;
  return (user.permisos ?? []).includes(getClinicalServicePermissionId(servicio));
}

function getAccessiblePatientServiceAssignments(patientId, user = currentAppUser) {
  return getPatientServiceAssignments(patientId).filter((assignment) => userCanAccessClinicalService(assignment.servicioId, user));
}

function getDefaultClinicalPermissionsForProfessional(profesional) {
  const professionalText = normalizeSearchText(
    [profesional?.puesto, profesional?.notas, ...(profesional?.serviciosClinicos ?? [])].filter(Boolean).join(" "),
  );

  return getClinicalServicePermissionDefinitions()
    .filter((permission) => {
      const serviceText = normalizeSearchText(permission.serviceName);
      const keywords = [
        serviceText,
        ...serviceText.split(" ").filter((word) => word.length > 4),
        ...(serviceText.includes("logopedia") ? ["logoped", "logopeda"] : []),
        ...(serviceText.includes("fisioterapia") ? ["fisio", "fisioterap"] : []),
        ...(serviceText.includes("psicologia") ? ["psicolog", "psicologa", "psicologo"] : []),
        ...(serviceText.includes("ocupacional") ? ["ocupacional"] : []),
      ];
      return keywords.some((keyword) => professionalText.includes(keyword));
    })
    .map((permission) => permission.id);
}

function getDefaultAppPermissionsForProfessional(profesional) {
  return ["dashboard", "pacientes", "sesiones", "google-calendar", ...getDefaultClinicalPermissionsForProfessional(profesional)];
}

function getFirstAllowedSection(user = currentAppUser) {
  return permissionDefinitions.find((permission) => userCanAccess(permission.id, user))?.id || "dashboard";
}

function renderPermissionCheckboxes(selectedPermissions = [], fieldName = "permisos") {
  const selected = new Set(selectedPermissions);
  const groups = [...permissionDefinitions, ...getClinicalServicePermissionDefinitions()].reduce((acc, permission) => {
    acc[permission.group] = acc[permission.group] || [];
    acc[permission.group].push(permission);
    return acc;
  }, {});

  return Object.entries(groups)
    .map(
      ([group, permissions]) => `
        <div class="permission-group">
          <strong>${group}</strong>
          <div class="permission-grid">
            ${permissions
              .map(
                (permission) => `
                  <label class="permission-checkbox">
                    <input name="${fieldName}" type="checkbox" value="${permission.id}" ${selected.has(permission.id) ? "checked" : ""} />
                    <span>${permission.label}</span>
                  </label>
                `,
              )
              .join("")}
          </div>
        </div>
      `,
    )
    .join("");
}

function renderManagementTransferPanel(appUser) {
  const transferableUsers = data.usuariosApp.filter((usuario) => usuario.id !== appUser.id && usuario.activo && usuario.profesionalId);

  return `
    <section class="detail-section danger-zone advanced-management-transfer">
      <details>
        <summary>Opciones avanzadas de gestión total</summary>
        <div class="advanced-management-content">
          <h3>Transferir poderes de gestión total</h3>
          <p class="muted">
            Acción excepcional. Solo debe usarse si otra persona va a quedar como responsable principal de la aplicación.
            Tu ficha dejará de estar protegida como administradora principal.
          </p>
          ${
            transferableUsers.length
              ? `
                <form class="permissions-form" data-transfer-management="${appUser.id}">
                  <div class="form-grid compact-form-grid">
                    <label>
                      Nueva gestora principal
                      <select name="targetUserId" required>
                        <option value="">Selecciona una cuenta activa</option>
                        ${transferableUsers
                          .map((usuario) => {
                            const profesional = getProfesional(usuario.profesionalId);
                            return `<option value="${usuario.id}">${escapeAttribute(getProfesionalNombre(profesional))} · ${escapeAttribute(usuario.usuario)}</option>`;
                          })
                          .join("")}
                      </select>
                    </label>
                    <label>
                      Confirmación
                      <input name="confirmation" type="text" placeholder="Escribe TRANSFERIR" autocomplete="off" />
                    </label>
                  </div>
                  <div class="detail-actions">
                    <button type="submit" class="danger-button small-danger-button">Transferir gestión total</button>
                  </div>
                </form>
              `
              : `<div class="document-empty">No hay otra cuenta activa a la que transferir la gestión. Primero crea un usuario para otra profesional.</div>`
          }
        </div>
      </details>
    </section>
  `;
}

function updatePermissionUi() {
  document.querySelectorAll("[data-section]").forEach((element) => {
    const allowed = userCanAccess(element.dataset.section);
    element.hidden = !allowed;
    if ("disabled" in element) element.disabled = !allowed;
  });

  document.querySelectorAll("[data-section-link]").forEach((element) => {
    const allowed = userCanAccess(element.dataset.sectionLink);
    element.hidden = !allowed;
    if ("disabled" in element) element.disabled = !allowed;
  });

  document.querySelector("#new-record-button")?.toggleAttribute("hidden", !userCanAccess("pacientes") && !userCanAccess("clientes"));
}

function setAuthenticatedUser(user) {
  currentAppUser = user;
  if (user) {
    sessionStorage.setItem(AUTH_STORAGE_KEY, String(user.id));
    document.body.classList.remove("auth-locked");
    document.body.classList.add("auth-ready");
    document.querySelector("#login-screen")?.setAttribute("hidden", "");
    const sessionChip = document.querySelector("#session-chip");
    const sessionUserName = document.querySelector("#session-user-name");
    const logoutButton = document.querySelector("#logout-button");
    if (sessionUserName) sessionUserName.textContent = user.nombre;
    if (sessionChip) sessionChip.hidden = false;
    if (logoutButton) logoutButton.hidden = AUTH_DISABLED_FOR_PREVIEW;
    updatePermissionUi();
  } else {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    document.body.classList.add("auth-locked");
    document.body.classList.remove("auth-ready");
    document.querySelector("#login-screen")?.removeAttribute("hidden");
    const sessionChip = document.querySelector("#session-chip");
    const logoutButton = document.querySelector("#logout-button");
    if (sessionChip) sessionChip.hidden = true;
    if (logoutButton) logoutButton.hidden = true;
  }
}

function initApp() {
  renderMetrics();
  renderClientes();
  renderClinicas();
  renderClinicalDashboard();
  renderGoogleCalendarSettings();
  renderGoogleCalendarView();
  renderPacientes();
  renderOtrosContactos();
  renderSesiones();
  renderFacturas();
  renderDocumentos();
  renderRecentActivity();
  updatePermissionUi();
  switchSection(userCanAccess(currentSection) ? currentSection : getFirstAllowedSection());
}

function initAuth() {
  if (AUTH_DISABLED_FOR_PREVIEW) {
    const previewUser = data.usuariosApp.find((usuario) => usuario.usuario === "maribel" && usuario.activo) || data.usuariosApp.find((usuario) => usuario.activo);
    setAuthenticatedUser(previewUser);
    initApp();
    return;
  }

  const storedUserId = Number(sessionStorage.getItem(AUTH_STORAGE_KEY));
  const storedUser = data.usuariosApp.find((usuario) => usuario.id === storedUserId && usuario.activo);
  if (storedUser) {
    setAuthenticatedUser(storedUser);
    initApp();
  } else {
    setAuthenticatedUser(null);
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const username = document.querySelector("#login-username")?.value;
  const password = document.querySelector("#login-password")?.value;
  const user = findAppUser(username, password);
  const error = document.querySelector("#login-error");

  if (!user) {
    if (error) error.hidden = false;
    return;
  }

  if (error) error.hidden = true;
  setAuthenticatedUser(user);
  initApp();
}

function logoutAppUser() {
  if (AUTH_DISABLED_FOR_PREVIEW) {
    const previewUser = data.usuariosApp.find((usuario) => usuario.usuario === "maribel" && usuario.activo) || data.usuariosApp.find((usuario) => usuario.activo);
    setAuthenticatedUser(previewUser);
    initApp();
    return;
  }

  setAuthenticatedUser(null);
  document.querySelector("#login-password").value = "";
  document.querySelector("#login-username").focus();
}

function openCurrentUserProfile() {
  if (!currentAppUser?.profesionalId) {
    alert("Este usuario todavía no tiene una ficha asociada.");
    return;
  }

  openProfessionalDetail(currentAppUser.profesionalId);
}

function loadGoogleCalendarConfig() {
  try {
    const storedConfig = window.localStorage?.getItem(GOOGLE_CALENDAR_CONFIG_KEY);
    return storedConfig ? JSON.parse(storedConfig) : { clientId: "", apiKey: "" };
  } catch {
    return { clientId: "", apiKey: "" };
  }
}

function saveGoogleCalendarConfig(config) {
  googleCalendarConfig.clientId = config.clientId.trim();
  googleCalendarConfig.apiKey = config.apiKey.trim();

  try {
    window.localStorage?.setItem(GOOGLE_CALENDAR_CONFIG_KEY, JSON.stringify(googleCalendarConfig));
  } catch {
    // En algunos navegadores el almacenamiento local puede estar bloqueado.
  }
}

function loadExternalScript(src, id) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`#${id}`)) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.body.appendChild(script);
  });
}

function hasGoogleCalendarConfig() {
  return Boolean(googleCalendarConfig.clientId && googleCalendarConfig.apiKey);
}

async function ensureGoogleCalendarReady() {
  if (!hasGoogleCalendarConfig()) {
    throw new Error("Primero guarda el Client ID y la API Key de Google Cloud.");
  }

  if (!googleCalendarState.gapiReady) {
    await loadExternalScript("https://apis.google.com/js/api.js", "google-api-client");
    await new Promise((resolve) => window.gapi.load("client", resolve));
    await window.gapi.client.init({
      apiKey: googleCalendarConfig.apiKey,
      discoveryDocs: [GOOGLE_CALENDAR_DISCOVERY_DOC],
    });
    googleCalendarState.gapiReady = true;
  }

  if (!googleCalendarState.gisReady) {
    await loadExternalScript("https://accounts.google.com/gsi/client", "google-identity-services");
    googleCalendarState.gisReady = true;
  }
}

function requestGoogleAccessToken(professionalId) {
  return new Promise((resolve, reject) => {
    googleCalendarState.activeProfessionalId = Number(professionalId);
    googleCalendarState.tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: googleCalendarConfig.clientId,
      scope: GOOGLE_CALENDAR_SCOPES,
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error));
          return;
        }

        window.gapi.client.setToken({ access_token: response.access_token });
        resolve(response);
      },
    });

    googleCalendarState.tokenClient.requestAccessToken({ prompt: "consent" });
  });
}

function getGoogleCalendarId(profesional) {
  return profesional.googleCalendar?.calendarId || profesional.email || "primary";
}

function getSelectedCalendarPreviewProfessional() {
  return (
    getProfesional(Number(googleCalendarState.previewProfessionalId)) ||
    data.profesionales.find((profesional) => profesional.googleCalendar?.conectado) ||
    data.profesionales[0]
  );
}

function getGoogleCalendarEmbedUrl(profesional) {
  const calendarId = getGoogleCalendarId(profesional);
  const params = new URLSearchParams({
    src: calendarId,
    ctz: "Europe/Madrid",
    mode: "WEEK",
    showTitle: "0",
    showPrint: "0",
    showTabs: "1",
    showCalendars: "1",
    showTz: "0",
    wkst: "2",
    hl: "es",
  });

  return `https://calendar.google.com/calendar/embed?${params.toString()}`;
}

function getGoogleCalendarWebUrl(profesional) {
  const calendarId = getGoogleCalendarId(profesional);
  const params = new URLSearchParams({
    cid: calendarId,
  });

  return `https://calendar.google.com/calendar/u/0/r?${params.toString()}`;
}

function formatGoogleDateTime(dateString, timeString) {
  return `${dateString}T${timeString}:00`;
}

function addMinutesToTime(timeString, minutes) {
  const [hours, mins] = timeString.split(":").map(Number);
  const date = new Date(2026, 0, 1, hours, mins + minutes);
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function timeToMinutes(timeString) {
  const [hours, mins] = timeString.split(":").map(Number);
  return hours * 60 + mins;
}

function minutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function getServiceDuration(serviceId) {
  return getServicio(Number(serviceId))?.duracion || 45;
}

function formatTimeRange(startTime, duration) {
  return `${startTime}–${addMinutesToTime(startTime, duration)}`;
}

function intervalsOverlap(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

function getNextDateForWeekday(diaSemana) {
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const daysUntil = (Number(diaSemana) - todayMidnight.getDay() + 7) % 7;
  todayMidnight.setDate(todayMidnight.getDate() + daysUntil);
  return todayMidnight.toISOString().slice(0, 10);
}

function buildGoogleEventForAppointment(cita) {
  const paciente = getPaciente(cita.pacienteId);
  const servicio = getServicio(cita.servicioId);
  const profesional = getProfesional(cita.profesionalId);
  const duracion = servicio?.duracion || 45;
  const endTime = addMinutesToTime(cita.hora, duracion);

  return {
    summary: `${servicio?.nombre ?? "Cita"} · ${getPacienteNombre(paciente)}`,
    description: `${cita.notas ?? ""}\n\nCreado desde Gestión clínica.`,
    start: {
      dateTime: formatGoogleDateTime(cita.fecha, cita.hora),
      timeZone: "Europe/Madrid",
    },
    end: {
      dateTime: formatGoogleDateTime(cita.fecha, endTime),
      timeZone: "Europe/Madrid",
    },
    extendedProperties: {
      private: {
        gestionClinicaTipo: "cita",
        gestionClinicaCitaId: String(cita.id),
        pacienteId: String(cita.pacienteId),
        servicioId: String(cita.servicioId),
        profesionalId: String(profesional?.id ?? ""),
      },
    },
  };
}

function buildGoogleEventForFixedSchedule(horario) {
  const paciente = getPaciente(horario.pacienteId);
  const servicio = getServicio(horario.servicioId);
  const duracion = servicio?.duracion || 45;
  const startDate = getNextDateForWeekday(horario.diaSemana);
  const endTime = addMinutesToTime(horario.hora, duracion);

  return {
    summary: `${servicio?.nombre ?? "Horario fijo"} semanal · ${getPacienteNombre(paciente)}`,
    description: `${horario.notas ?? ""}\n\nHorario fijo semanal creado desde Gestión clínica.`,
    start: {
      dateTime: formatGoogleDateTime(startDate, horario.hora),
      timeZone: "Europe/Madrid",
    },
    end: {
      dateTime: formatGoogleDateTime(startDate, endTime),
      timeZone: "Europe/Madrid",
    },
    recurrence: ["RRULE:FREQ=WEEKLY"],
    extendedProperties: {
      private: {
        gestionClinicaTipo: "horarioFijo",
        gestionClinicaHorarioFijoId: String(horario.id),
        pacienteId: String(horario.pacienteId),
        servicioId: String(horario.servicioId),
        profesionalId: String(horario.profesionalId),
      },
    },
  };
}

async function connectGoogleCalendarForProfessional(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional) return;

  try {
    await ensureGoogleCalendarReady();
    await requestGoogleAccessToken(profesional.id);

    profesional.googleCalendar = {
      ...(profesional.googleCalendar ?? {}),
      conectado: true,
      calendarId: profesional.googleCalendar?.calendarId || profesional.email || "primary",
      ultimoSync: new Date().toISOString(),
    };

    renderGoogleCalendarSettings();
    renderGoogleCalendarView();
    openProfessionalDetail(profesional.id);
  } catch (error) {
    alert(`No se pudo conectar con Google Calendar: ${error.message}`);
  }
}

async function importGoogleEventsForProfessional(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional?.googleCalendar?.conectado) return;

  try {
    await ensureGoogleCalendarReady();
    const timeMin = new Date();
    const timeMax = new Date();
    timeMax.setDate(timeMax.getDate() + 60);

    const response = await window.gapi.client.calendar.events.list({
      calendarId: getGoogleCalendarId(profesional),
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      singleEvents: true,
      showDeleted: false,
      orderBy: "startTime",
      maxResults: 100,
    });

    const importedEvents = (response.result.items ?? [])
      .filter((event) => event.start?.dateTime)
      .map((event) => ({
        id: `google-${event.id}`,
        profesionalId: profesional.id,
        googleEventId: event.id,
        resumen: event.summary || "Evento de Google Calendar",
        fecha: event.start.dateTime.slice(0, 10),
        hora: event.start.dateTime.slice(11, 16),
        horaFin: event.end?.dateTime ? event.end.dateTime.slice(11, 16) : addMinutesToTime(event.start.dateTime.slice(11, 16), 45),
        origen: "google",
      }));

    data.googleEventosExternos = [
      ...data.googleEventosExternos.filter((event) => event.profesionalId !== profesional.id),
      ...importedEvents,
    ];

    profesional.googleCalendar.ultimoSync = new Date().toISOString();
    profesional.googleCalendar.syncToken = response.result.nextSyncToken || profesional.googleCalendar.syncToken || "Sincronización inicial";

    renderGoogleCalendarSettings();
    renderGoogleCalendarView();
    openProfessionalDetail(profesional.id);
  } catch (error) {
    alert(`No se pudieron importar eventos desde Google Calendar: ${error.message}`);
  }
}

async function syncPendingGoogleEventsForProfessional(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional?.googleCalendar?.conectado) return;

  try {
    await ensureGoogleCalendarReady();
    const pendingAppointments = data.citas.filter((cita) => cita.profesionalId === profesional.id && cita.syncEstado !== "sincronizado");
    const pendingFixedSchedules = data.horariosFijos.filter(
      (horario) => horario.profesionalId === profesional.id && horario.syncEstado !== "sincronizado",
    );

    for (const cita of pendingAppointments) {
      const response = await window.gapi.client.calendar.events.insert({
        calendarId: getGoogleCalendarId(profesional),
        resource: buildGoogleEventForAppointment(cita),
      });
      cita.googleEventId = response.result.id;
      cita.syncEstado = "sincronizado";
    }

    for (const horario of pendingFixedSchedules) {
      const response = await window.gapi.client.calendar.events.insert({
        calendarId: getGoogleCalendarId(profesional),
        resource: buildGoogleEventForFixedSchedule(horario),
      });
      horario.googleRecurringEventId = response.result.id;
      horario.syncEstado = "sincronizado";
    }

    profesional.googleCalendar.ultimoSync = new Date().toISOString();
    renderGoogleCalendarSettings();
    renderGoogleCalendarView();
    openProfessionalDetail(profesional.id);
  } catch (error) {
    alert(`No se pudieron enviar las citas pendientes a Google Calendar: ${error.message}`);
  }
}

function renderGoogleCalendarSettings() {
  const container = document.querySelector("#google-calendar-settings");
  if (!container) return;

  container.innerHTML = `
    <section class="detail-section ${hasGoogleCalendarConfig() ? "success-section" : "warning-section"}">
      <div class="section-title-row">
        <div>
          <h3>Credenciales de Google</h3>
          <p class="muted">Necesitas crear una app web en Google Cloud, activar Google Calendar API y pegar aquí el Client ID y la API Key.</p>
        </div>
        <span class="tag ${hasGoogleCalendarConfig() ? "success" : "warning"}">${hasGoogleCalendarConfig() ? "Configurado" : "Pendiente"}</span>
      </div>

      <form class="google-config-form" id="google-calendar-config-form">
        <label>
          Client ID
          <input name="clientId" type="text" value="${googleCalendarConfig.clientId}" placeholder="xxxxxxxx.apps.googleusercontent.com" />
        </label>
        <label>
          API Key
          <input name="apiKey" type="text" value="${googleCalendarConfig.apiKey}" placeholder="AIza..." />
        </label>
        <button type="submit" class="primary-button">Guardar configuración</button>
      </form>
      <p class="muted">Para este prototipo se pide permiso desde tu navegador. En la versión definitiva conviene mover esta sincronización a servidor.</p>
    </section>

    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Calendarios por profesional</h3>
          <p class="muted">Conecta una cuenta y sincroniza las citas pendientes de cada profesional.</p>
        </div>
      </div>
      <div class="calendar-professional-list">
        ${data.profesionales
          .map((profesional) => {
            const pendingAppointments = data.citas.filter((cita) => cita.profesionalId === profesional.id && cita.syncEstado !== "sincronizado").length;
            const pendingFixedSchedules = data.horariosFijos.filter(
              (horario) => horario.profesionalId === profesional.id && horario.syncEstado !== "sincronizado",
            ).length;
            const importedEvents = data.googleEventosExternos.filter((event) => event.profesionalId === profesional.id).length;

            return `
              <article class="calendar-professional-card">
                <div>
                  <strong>${getProfesionalNombre(profesional)}</strong>
                  <p class="muted">${profesional.email || "Sin email"} · ${getClinica(profesional.clinicaId)?.nombre ?? "Sin centro"}</p>
                  <div class="tag-row">
                    <span class="tag ${profesional.googleCalendar?.conectado ? "success" : "warning"}">${profesional.googleCalendar?.conectado ? "Conectado" : "Sin conectar"}</span>
                    <span class="tag">${pendingAppointments + pendingFixedSchedules} pendiente${pendingAppointments + pendingFixedSchedules === 1 ? "" : "s"}</span>
                    <span class="tag">${importedEvents} evento${importedEvents === 1 ? "" : "s"} importado${importedEvents === 1 ? "" : "s"}</span>
                  </div>
                </div>
                <div class="calendar-card-actions">
                  <button type="button" class="secondary-button" data-google-connect="${profesional.id}">Conectar cuenta</button>
                  <button type="button" class="secondary-button" data-google-import="${profesional.id}" ${profesional.googleCalendar?.conectado ? "" : "disabled"}>Importar eventos</button>
                  <button type="button" class="primary-button" data-google-sync="${profesional.id}" ${profesional.googleCalendar?.conectado ? "" : "disabled"}>Enviar pendientes</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function showGoogleCalendarSettingsPanel(forceOpen = null) {
  const panel = document.querySelector("#google-calendar-settings-panel");
  const button = document.querySelector("#show-google-settings");
  if (!panel) return;

  const shouldOpen = forceOpen === null ? panel.hidden : Boolean(forceOpen);
  panel.hidden = !shouldOpen;

  if (button) {
    button.textContent = shouldOpen ? "Ocultar configuración" : "Configuración";
  }

  if (shouldOpen) {
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderGoogleCalendarView() {
  const container = document.querySelector("#google-calendar-view");
  if (!container) return;
  const previewProfessional = getSelectedCalendarPreviewProfessional();

  container.innerHTML = `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Calendario completo</h3>
          <p class="muted">Vista incrustada del calendario de Google seleccionado. Puedes cambiar de profesional desde los botones.</p>
        </div>
        <a class="secondary-button calendar-open-link" href="${getGoogleCalendarWebUrl(previewProfessional)}" target="_blank" rel="noopener">
          Abrir en Google Calendar
        </a>
      </div>

      <div class="agenda-professional-row">
        ${data.profesionales
          .map(
            (profesional) => `
              <button type="button" class="agenda-professional-button ${profesional.id === previewProfessional.id ? "active" : ""}" data-google-preview="${profesional.id}">
                <strong>${getProfesionalNombre(profesional)}</strong>
                <span>${getGoogleCalendarId(profesional)}</span>
                <small>${profesional.googleCalendar?.conectado ? "Cuenta conectada" : "Pendiente de conexión"}</small>
              </button>
            `,
          )
          .join("")}
      </div>

      <div class="google-calendar-frame-wrap">
        <iframe
          class="google-calendar-frame"
          title="Calendario de Google de ${getProfesionalNombre(previewProfessional)}"
          src="${getGoogleCalendarEmbedUrl(previewProfessional)}"
        ></iframe>
      </div>

      <p class="muted">Si Google no muestra detalles privados dentro de la ventana incrustada, usa “Abrir en Google Calendar”. En la versión definitiva podemos crear una vista propia dentro de la app usando la API, sin depender del iframe.</p>
    </section>
  `;
}

function getPacienteServicios(pacienteId) {
  return data.pacienteServicios
    .filter((item) => item.pacienteId === pacienteId)
    .map((item) => getServicio(item.servicioId))
    .filter(Boolean);
}

function getPacienteServiceAssignments(pacienteId) {
  return getPatientServiceAssignments(pacienteId);
}

const dashboardToday = new Date("2026-06-23T00:00:00");

function getLopdPendingPatients() {
  return data.pacientes.filter((paciente) => !patientHasLopdDocument(paciente.id));
}

function getProfessionalsWithMissingData() {
  return data.profesionales
    .map((profesional) => ({
      profesional,
      missing: getProfessionalMissingItems(profesional),
    }))
    .filter((item) => item.missing.length > 0);
}

function isManagementProfessional(profesional) {
  if (!profesional) return false;
  const roleText = normalizeSearchText(`${profesional.puesto ?? ""} ${profesional.notas ?? ""}`);
  return Boolean(profesional.perfilGestion) || roleText.includes("gestora") || roleText.includes("administracion");
}

function isProtectedPrimaryManagerProfessional(profesional) {
  if (!profesional) return false;
  const appUser = data.usuariosApp.find((usuario) => usuario.profesionalId === profesional.id);
  return Boolean(appUser && isAdminUser(appUser));
}

function getProgrammedAppointmentForPatient(patientId, serviceId = null) {
  return data.citas
    .filter(
      (cita) =>
        cita.pacienteId === Number(patientId) &&
        cita.estado === "Programada" &&
        (serviceId === null || cita.servicioId === Number(serviceId)),
    )
    .sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`))[0];
}

function getFixedSchedulesForAssignment(patientId, serviceId) {
  return data.horariosFijos
    .filter(
      (horario) =>
        horario.pacienteId === Number(patientId) &&
        horario.servicioId === Number(serviceId) &&
        horario.activo,
    )
    .sort((a, b) => a.diaSemana - b.diaSemana || a.hora.localeCompare(b.hora));
}

function getWeekdayFromDate(dateString) {
  return new Date(`${dateString}T00:00:00`).getDay();
}

function formatWeekday(diaSemana) {
  return ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][diaSemana] ?? "Día";
}

function getFixedSchedulesForProfessionalOnDate(professionalId, dateString) {
  const day = getWeekdayFromDate(dateString);
  return data.horariosFijos.filter(
    (horario) => horario.profesionalId === Number(professionalId) && horario.diaSemana === day && horario.activo,
  );
}

function getProfessionalAppointments(professionalId) {
  return data.citas
    .filter((cita) => cita.profesionalId === Number(professionalId))
    .sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`));
}

function renderGoogleCalendarStatus(profesional) {
  const calendar = profesional.googleCalendar;
  if (!calendar?.conectado) {
    return `
      <section class="detail-section google-calendar-section warning-section">
        <div class="section-title-row">
          <div>
            <h3>Google Calendar</h3>
            <p class="muted">Este profesional todavía no tiene un calendario conectado.</p>
        </div>
        <span class="tag warning">Pendiente de conectar</span>
      </div>
      <p class="muted">Cuando conectemos la cuenta real, sus citas puntuales y horarios fijos se sincronizarán de forma bidireccional.</p>
      <div class="detail-actions">
        <button type="button" class="primary-button" data-open-google-settings>Configurar Google Calendar</button>
        <button type="button" class="secondary-button" data-google-connect="${profesional.id}">Conectar esta profesional</button>
      </div>
    </section>
  `;
  }

  return `
    <section class="detail-section google-calendar-section success-section">
      <div class="section-title-row">
        <div>
          <h3>Google Calendar</h3>
          <p class="muted">Calendario preparado para sincronización bidireccional.</p>
        </div>
        <span class="tag success">Conectado</span>
      </div>
      <div class="detail-fields compact-detail-fields">
        ${renderField("Calendar ID", calendar.calendarId)}
        ${renderField("Última sincronización", calendar.ultimoSync ? new Date(calendar.ultimoSync).toLocaleString("es-ES") : "Sin sincronizar")}
        ${renderField("Token de sincronización", calendar.syncToken ? "Guardado" : "Pendiente")}
      </div>
      <div class="detail-actions">
        <button type="button" class="secondary-button" data-google-import="${profesional.id}">Importar eventos de Google</button>
        <button type="button" class="primary-button" data-google-sync="${profesional.id}">Enviar pendientes a Google</button>
      </div>
    </section>
  `;
}

function getDaysUntil(dateString) {
  if (!dateString) return null;
  const targetDate = new Date(`${dateString}T00:00:00`);
  return Math.ceil((targetDate - dashboardToday) / (1000 * 60 * 60 * 24));
}

function serviceNeedsSchedulingAlert(assignment) {
  if (assignment.periodicidadFija) return false;
  const daysUntilReview = getDaysUntil(assignment.fechaProximaRevision);
  return !getProgrammedAppointmentForPatient(assignment.pacienteId, assignment.servicioId) && daysUntilReview !== null && daysUntilReview <= 7;
}

function getPatientSchedulingItems(paciente) {
  return getPacienteServiceAssignments(paciente.id).filter(
    (assignment) => assignment.periodicidadFija === false || serviceNeedsSchedulingAlert(assignment),
  );
}

function patientNeedsSchedulingAlert(paciente) {
  return getPacienteServiceAssignments(paciente.id).some(serviceNeedsSchedulingAlert);
}

function getPatientsToSchedule() {
  return data.pacientes.filter((paciente) => getPatientSchedulingItems(paciente).length > 0);
}

function getProfessionalMissingItems(profesional) {
  if (isManagementProfessional(profesional)) return [];

  const documentos = data.documentosProfesionales.filter((documento) => documento.profesionalId === profesional.id);
  const hasDocumentType = (type) => documentos.some((documento) => documento.tipo === type);
  const missing = [];

  if (!profesional.email) missing.push("email");
  if (!profesional.telefono) missing.push("teléfono");
  if (!profesional.dni) missing.push("DNI/NIE");
  if (!profesional.fechaAlta) missing.push("fecha de alta");
  if (!profesional.colegiacion) missing.push("nº de colegiación");
  if (!hasDocumentType("Contrato de trabajo")) missing.push("contrato");
  if (!hasDocumentType("Certificado de delitos sexuales")) missing.push("certificado de delitos sexuales");
  if (!hasDocumentType("Colegiación")) missing.push("documento de colegiación");

  return missing;
}

function renderProfessionalAlert(profesional) {
  const missing = getProfessionalMissingItems(profesional);
  if (!missing.length) return `<span class="tag success">Expediente completo</span>`;

  return `<span class="tag warning">Faltan ${missing.length} dato${missing.length === 1 ? "" : "s"}</span>`;
}

function renderMetrics() {
  const setMetric = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  setMetric(
    "#metric-pendientes",
    data.facturas.filter((factura) => factura.estado === "Sin pagar").length,
  );
  setMetric("#metric-lopd-pendientes", getLopdPendingPatients().length);
  setMetric("#metric-profesionales-incompletos", getProfessionalsWithMissingData().length);
  setMetric("#metric-pacientes-citar", getPatientsToSchedule().length);
}

function renderClientes(clientes = data.clientes) {
  document.querySelector("#clientes-list").innerHTML = clientes
    .map((cliente) => {
      const nombre = getClienteNombre(cliente);
      const pacientes = data.pacientes.filter((paciente) => paciente.clienteId === cliente.id);
      const clinica = getClinica(cliente.clinicaId);
      return `
        <article class="data-card clickable-card" role="button" tabindex="0" data-client-id="${cliente.id}">
          <strong>${nombre}</strong>
          <span class="muted">${cliente.email} · ${cliente.telefono}</span>
          <span>${cliente.ciudad}</span>
          <div class="tag-row">
            <span class="tag">${clinica?.nombre ?? "Sin clínica"}</span>
            <span class="tag">${pacientes.length} paciente${pacientes.length === 1 ? "" : "s"}</span>
            <span class="tag ${cliente.lopd ? "success" : "warning"}">${cliente.lopd ? "LOPD enviada" : "LOPD pendiente"}</span>
            <span class="tag ${cliente.facturasPendientes ? "danger" : "success"}">${cliente.facturasPendientes} facturas pendientes</span>
          </div>
          <button type="button" class="danger-button card-delete-button" data-delete-type="cliente" data-delete-id="${cliente.id}">Eliminar</button>
        </article>
      `;
    })
    .join("");
}

function renderClinicalDashboard() {
  const container = document.querySelector("#clinical-dashboard-content");
  if (!container) return;

  const activePatients = data.pacientes.filter((paciente) => paciente.estado === "Activo");
  const patientsWithMultipleServices = data.pacientes.filter((paciente) => getPacienteServicios(paciente.id).length > 1);
  const sessionsThisMonth = data.sesiones.filter((sesion) => sesion.fecha.startsWith("2026-06"));
  const sessionsWithVideo = data.sesiones.filter((sesion) => (sesion.videos ?? []).length > 0);
  const professionalsWithMissingData = getProfessionalsWithMissingData();
  const lopdPendingPatients = getLopdPendingPatients();

  const serviceUsage = data.servicios
    .map((servicio) => ({
      servicio,
      total: data.pacienteServicios.filter((item) => item.servicioId === servicio.id).length,
    }))
    .sort((a, b) => b.total - a.total);

  const clinicRows = data.clinicas.map((clinica) => {
    const clinicClients = data.clientes.filter((cliente) => cliente.clinicaId === clinica.id);
    const clinicClientIds = clinicClients.map((cliente) => cliente.id);
    const clinicPatients = data.pacientes.filter((paciente) => clinicClientIds.includes(paciente.clienteId));
    const clinicPatientIds = clinicPatients.map((paciente) => paciente.id);
    const clinicSessions = data.sesiones.filter((sesion) => clinicPatientIds.includes(sesion.pacienteId));

    return {
      clinica,
      clientes: clinicClients.length,
      pacientes: clinicPatients.length,
      sesiones: clinicSessions.length,
    };
  });

  container.innerHTML = `
    <div class="clinical-dashboard">
      <div class="panel dashboard-hero">
        <div>
          <p class="eyebrow">Clínica · funcionamiento</p>
          <h2>Dashboard clínico</h2>
          <p class="muted">Una vista rápida para detectar carga de trabajo, tratamientos combinados, actividad y pendientes clínico-administrativos.</p>
        </div>
      </div>

      <div class="metric-grid clinical-metric-grid">
        <article class="metric-card">
          <span>Pacientes activos</span>
          <strong>${activePatients.length}</strong>
        </article>
        <article class="metric-card">
          <span>Sesiones este mes</span>
          <strong>${sessionsThisMonth.length}</strong>
        </article>
        <article class="metric-card">
          <span>Tratamiento combinado</span>
          <strong>${patientsWithMultipleServices.length}</strong>
        </article>
        <article class="metric-card warning clickable-card" role="button" tabindex="0" data-pending-list="lopd">
          <span>LOPD pendiente</span>
          <strong>${lopdPendingPatients.length}</strong>
        </article>
        <article class="metric-card warning clickable-card" role="button" tabindex="0" data-pending-list="profesionales">
          <span>Profesionales incompletos</span>
          <strong>${professionalsWithMissingData.length}</strong>
        </article>
      </div>

      <div class="content-grid">
        <article class="panel">
          <div class="panel-header">
            <h2>Servicios más asignados</h2>
            <span class="muted">Según pacientes vinculados</span>
          </div>
          <div class="dashboard-list">
            ${serviceUsage
              .map(
                ({ servicio, total }) => `
                  <div class="dashboard-list-item">
                    <div>
                      <strong>${servicio.nombre}</strong>
                      <span>${getClinica(servicio.clinicaId)?.nombre ?? "Sin centro"} · ${servicio.duracion} min · ${formatCurrency(servicio.precio)}</span>
                    </div>
                    <b>${total}</b>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>

        <article class="panel">
          <div class="panel-header">
            <h2>Pacientes con varios servicios</h2>
            <span class="muted">Casos tipo logopedia + fisioterapia</span>
          </div>
          <div class="dashboard-list">
            ${
              patientsWithMultipleServices.length
                ? patientsWithMultipleServices
                    .map((paciente) => {
                      const servicios = getPacienteServicios(paciente.id);
                      return `
                        <button class="dashboard-list-item clickable-card" type="button" data-patient-link="${paciente.id}">
                          <div>
                            <strong>${getPacienteNombre(paciente)}</strong>
                            <span>${servicios.map((servicio) => servicio.nombre).join(" + ")}</span>
                          </div>
                          <b>${servicios.length}</b>
                        </button>
                      `;
                    })
                    .join("")
                : `<div class="document-empty">Todavía no hay pacientes con más de un servicio.</div>`
            }
          </div>
        </article>
      </div>

      <div class="content-grid">
        <article class="panel">
          <div class="panel-header">
            <h2>Actividad por centro</h2>
            <span class="muted">Clientes, pacientes y sesiones</span>
          </div>
          <div class="dashboard-list">
            ${clinicRows
              .map(
                (row) => `
                  <div class="dashboard-list-item">
                    <div>
                      <strong>${row.clinica.nombre}</strong>
                      <span>${row.clinica.ciudad || "Sin ciudad"} · ${row.clinica.telefono || "Sin teléfono"}</span>
                    </div>
                    <div class="dashboard-mini-stats">
                      <span>${row.clientes} clientes</span>
                      <span>${row.pacientes} pacientes</span>
                      <span>${row.sesiones} sesiones</span>
                    </div>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>

        <article class="panel accent-panel">
          <div class="panel-header">
            <h2>Señales útiles</h2>
          </div>
          <ul class="todo-list">
            <li>${sessionsWithVideo.length} sesión${sessionsWithVideo.length === 1 ? "" : "es"} con vídeo de seguimiento.</li>
            <li><button type="button" class="inline-alert-button" data-pending-list="lopd">${lopdPendingPatients.length} paciente${lopdPendingPatients.length === 1 ? "" : "s"} sin documento LOPD asociado.</button></li>
            <li><button type="button" class="inline-alert-button" data-pending-list="profesionales">${professionalsWithMissingData.length} profesional${professionalsWithMissingData.length === 1 ? "" : "es"} con expediente incompleto.</button></li>
            <li>${patientsWithMultipleServices.length} paciente${patientsWithMultipleServices.length === 1 ? "" : "s"} con intervención multidisciplinar.</li>
            <li>Próximo paso sugerido: añadir filtros por centro, fechas y profesional.</li>
          </ul>
        </article>
      </div>
    </div>
  `;
}

function renderClinicServices(clinicaId) {
  const servicios = data.servicios.filter((servicio) => servicio.clinicaId === clinicaId);

  return `
    <div class="clinic-services-card">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Servicios del centro</h3>
          <p class="muted">Estos servicios después se pueden asignar a uno o varios pacientes.</p>
        </div>
        <div class="mini-actions">
          <span class="count-pill">${servicios.length}</span>
          <button type="button" class="secondary-button" data-show-service-form="${clinicaId}">Añadir servicio</button>
        </div>
      </div>

      <div class="service-list">
        ${
          servicios.length
            ? servicios
                .map(
                  (servicio) => `
                    <article class="service-item">
                      <div>
                        <strong>${servicio.nombre}</strong>
                        <span>${servicio.categoria} · ${servicio.duracion} min · ${formatCurrency(servicio.precio)}</span>
                      </div>
                      <div class="item-actions">
                        <small>${servicio.activo ? "Activo" : "Inactivo"}</small>
                        <button type="button" class="danger-button small-danger-button" data-delete-type="servicio" data-delete-id="${servicio.id}">Eliminar</button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : `<div class="document-empty">Este centro todavía no tiene servicios configurados.</div>`
        }
      </div>

      <form class="nested-clinical-form service-form" data-service-form="${clinicaId}" hidden>
        <h4>Añadir servicio</h4>
        <div class="form-grid">
          <label>
            Nombre del servicio
            <input name="nombre" type="text" placeholder="Ej. Logopedia, fisioterapia, psicología…" />
          </label>
          <label>
            Categoría
            <input name="categoria" type="text" placeholder="Ej. Terapia, valoración, consulta…" />
          </label>
          <label>
            Duración aproximada
            <input name="duracion" type="number" min="0" placeholder="Minutos" />
          </label>
          <label>
            Precio
            <input name="precio" type="number" min="0" step="0.01" placeholder="Importe" />
          </label>
        </div>
        <div class="detail-actions">
          <button type="button" class="secondary-button" data-hide-service-form>Cancelar</button>
          <button type="submit" class="secondary-button">Añadir servicio</button>
        </div>
      </form>
    </div>
  `;
}

function renderClinicProfessionals(clinicaId) {
  const profesionales = data.profesionales.filter((profesional) => profesional.clinicaId === clinicaId);

  return `
    <div class="clinic-services-card">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Profesionales del centro</h3>
          <p class="muted">Equipo vinculado a esta clínica y acceso a su documentación.</p>
        </div>
        <div class="mini-actions">
          <span class="count-pill">${profesionales.length}</span>
          <button type="button" class="secondary-button" data-show-professional-form="${clinicaId}">Añadir profesional</button>
        </div>
      </div>

      <div class="professional-list">
        ${
          profesionales.length
            ? profesionales
                .map(
                  (profesional) => `
                    <article class="professional-card clickable-card" role="button" tabindex="0" data-professional-link="${profesional.id}">
                      <div>
                        <strong>${getProfesionalNombre(profesional)}</strong>
                        <span>${profesional.puesto} · ${profesional.estado}</span>
                        <small>${profesional.email} · ${profesional.telefono}</small>
                        <div class="tag-row professional-alert-row">
                          ${renderProfessionalAlert(profesional)}
                        </div>
                      </div>
                      <div class="item-actions">
                        <button type="button" class="link-button" data-professional-link="${profesional.id}">Ver ficha</button>
                        ${
                          isProtectedPrimaryManagerProfessional(profesional)
                            ? `<span class="tag success">Gestión total</span>`
                            : `<button type="button" class="danger-button small-danger-button" data-delete-type="profesional" data-delete-id="${profesional.id}">Eliminar</button>`
                        }
                      </div>
                    </article>
                  `,
                )
                .join("")
            : `<div class="document-empty">Este centro todavía no tiene profesionales registrados.</div>`
        }
      </div>

      <form class="nested-clinical-form service-form" data-professional-form="${clinicaId}" hidden>
        <h4>Añadir profesional</h4>
        <div class="form-grid">
          <label>
            Nombre
            <input name="nombre" type="text" placeholder="Nombre" />
          </label>
          <label>
            Apellidos
            <input name="apellidos" type="text" placeholder="Apellidos" />
          </label>
          <label>
            Puesto / especialidad
            <input name="puesto" type="text" placeholder="Ej. logopeda, fisioterapeuta, psicóloga…" />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="correo@ejemplo.com" />
          </label>
          <label>
            Teléfono
            <input name="telefono" type="tel" placeholder="Teléfono" />
          </label>
          <label>
            DNI/NIE
            <input name="dni" type="text" placeholder="Documento de identidad" />
          </label>
        </div>
        <section class="nested-form-section access-form-section">
          <div class="section-title-row compact-title-row">
            <div>
              <h4>Acceso a la aplicación</h4>
              <p class="muted">Opcional. Permite crear usuario y contraseña propios para esta profesional.</p>
            </div>
          </div>
          <div class="form-grid compact-form-grid">
            <label>
              Usuario
              <input name="appUsername" type="text" placeholder="Ej. elena.garcia" autocomplete="off" />
            </label>
            <label>
              Contraseña inicial
              <input name="appPassword" type="password" placeholder="Contraseña temporal" autocomplete="new-password" />
            </label>
          </div>
        </section>
        <div class="detail-actions">
          <button type="button" class="secondary-button" data-hide-professional-form>Cancelar</button>
          <button type="submit" class="secondary-button">Añadir profesional</button>
        </div>
      </form>
    </div>
  `;
}

function renderPatientServicesSection(paciente, cliente) {
  const serviciosAsignados = getPacienteServiceAssignments(paciente.id);
  const assignedIds = serviciosAsignados.map((assignment) => assignment.servicioId);
  const serviciosDisponibles = data.servicios.filter(
    (servicio) => servicio.clinicaId === cliente.clinicaId && !assignedIds.includes(servicio.id) && servicio.activo,
  );
  const profesionalesDisponibles = data.profesionales.filter(
    (profesional) => profesional.clinicaId === cliente.clinicaId && profesional.estado !== "Baja",
  );

  return `
    <section class="detail-section patient-services-section compact-patient-services-section">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Servicios y seguimiento</h3>
          <p class="muted">Cada tratamiento tiene su propia periodicidad, revisión y agenda.</p>
        </div>
        <span class="count-pill">${serviciosAsignados.length}</span>
      </div>

      <div class="patient-service-followup-list">
        ${
          serviciosAsignados.length
            ? serviciosAsignados
                .map(
                  (assignment) => {
                    const servicio = assignment.servicio;
                    const cita = getProgrammedAppointmentForPatient(paciente.id, servicio.id);
                    const profesional = assignment.profesional || (cita ? getProfesional(cita.profesionalId) : null);
                    const horariosFijos = getFixedSchedulesForAssignment(paciente.id, servicio.id);
                    const daysUntilReview = getDaysUntil(assignment.fechaProximaRevision);
                    const needsAlert = serviceNeedsSchedulingAlert(assignment);
                    const reviewLabel =
                      daysUntilReview === null
                        ? "Sin fecha"
                        : daysUntilReview < 0
                          ? `Vencida hace ${Math.abs(daysUntilReview)} día${Math.abs(daysUntilReview) === 1 ? "" : "s"}`
                          : `En ${daysUntilReview} día${daysUntilReview === 1 ? "" : "s"}`;
                    const statusTag = assignment.periodicidadFija
                      ? "Horario fijo"
                      : needsAlert
                        ? "Avisar"
                        : cita
                          ? "Citada"
                          : "Sin cita";
                    const statusClass = assignment.periodicidadFija || cita ? "success" : needsAlert ? "warning" : "neutral";
                    const canAccessClinicalHistory = userCanAccessClinicalService(servicio.id);
                    const followupStatus = assignment.periodicidadFija
                      ? `
                        <small>Horario fijo semanal gestionado desde agenda.</small>
                        <small>${
                          horariosFijos.length
                            ? horariosFijos
                                .map((horario) => {
                                  const fixedProfessional = getProfesional(horario.profesionalId);
                                  return `${formatWeekday(horario.diaSemana)} · ${horario.hora} · ${getProfesionalNombre(fixedProfessional)}`;
                                })
                                .join(" / ")
                            : "Sin horario semanal configurado."
                        }</small>
                      `
                      : `
                        <small>${assignment.fechaProximaRevision ? `${formatDate(assignment.fechaProximaRevision)} · ${reviewLabel}` : "Sin fecha de revisión"}</small>
                        <small>${cita ? `Cita: ${formatDate(cita.fecha)} · ${cita.hora} · ${getProfesionalNombre(profesional)}` : "No hay cita programada"}</small>
                      `;
                    const followupControls = assignment.periodicidadFija
                      ? `
                        <div class="fixed-schedule-note">
                          <strong>${horariosFijos.length || "Sin"} horario${horariosFijos.length === 1 ? "" : "s"} fijo${horariosFijos.length === 1 ? "" : "s"}</strong>
                          <span>Puede tener una o varias sesiones semanales.</span>
                        </div>
                      `
                      : `
                        <form class="service-followup-controls" data-service-schedule="${paciente.id}:${servicio.id}">
                          <label class="checkbox-row compact-checkbox-row">
                            <input name="periodicidadFija" type="checkbox" />
                            <span>Horario fijo</span>
                          </label>
                          <label>
                            <span>Revisión</span>
                            <input name="fechaProximaRevision" type="date" value="${assignment.fechaProximaRevision ?? ""}" />
                          </label>
                          <button type="submit" class="secondary-button">Guardar</button>
                        </form>
                      `;

                    return `
                    <article class="patient-service-followup ${needsAlert ? "needs-attention" : ""}">
                      <div class="service-followup-main">
                        <strong>${servicio.nombre}</strong>
                        <span>${servicio.duracion} min · ${formatCurrency(servicio.precio)}</span>
                        <small>${profesional ? getProfesionalNombre(profesional) : "Sin profesional asignado"}</small>
                        ${renderProfessionalHistory(assignment)}
                      </div>
                      <form class="service-professional-controls" data-service-professional="${paciente.id}:${servicio.id}">
                        <label>
                          <span>Profesional</span>
                          <select name="profesionalId">
                            <option value="">Sin asignar</option>
                            ${profesionalesDisponibles
                              .map(
                                (profesionalItem) =>
                                  `<option value="${profesionalItem.id}" ${Number(assignment.profesionalId) === profesionalItem.id ? "selected" : ""}>${getProfesionalNombre(profesionalItem)}</option>`,
                              )
                              .join("")}
                          </select>
                        </label>
                        <button type="submit" class="secondary-button">Guardar</button>
                      </form>
                      ${followupControls}
                      <div class="service-followup-status">
                        <span class="tag ${statusClass}">${statusTag}</span>
                        ${followupStatus}
                      </div>
                      <div class="service-followup-actions">
                        ${
                          canAccessClinicalHistory
                            ? `<button type="button" class="secondary-button" data-clinical-history="${makePatientServiceKey(paciente.id, servicio.id)}">Historia clínica</button>`
                            : `<span class="tag warning">Historia sin permiso</span>`
                        }
                        <button type="button" class="primary-button" data-open-patient-agenda="${paciente.id}:${servicio.id}">Agenda</button>
                        <button type="button" class="chip-remove-button" title="Quitar servicio" data-delete-type="paciente-servicio" data-delete-id="${paciente.id}:${servicio.id}">×</button>
                      </div>
                    </article>
                  `;
                  },
                )
                .join("")
            : `<div class="document-empty">Este paciente todavía no tiene servicios asignados.</div>`
        }
      </div>

      <form class="compact-service-form" id="patient-service-form" data-patient-service="${paciente.id}">
        <label>
          <span>Añadir servicio</span>
          <select id="patient-service-select" ${serviciosDisponibles.length ? "" : "disabled"}>
            ${
              serviciosDisponibles.length
                ? serviciosDisponibles
                    .map((servicio) => `<option value="${servicio.id}">${servicio.nombre} · ${formatCurrency(servicio.precio)}</option>`)
                    .join("")
                : `<option>No hay más servicios disponibles para este centro</option>`
            }
          </select>
        </label>
        <label>
          <span>Profesional</span>
          <select id="patient-service-professional-select">
            <option value="">Sin profesional asignado</option>
            ${profesionalesDisponibles
              .map((profesional) => `<option value="${profesional.id}">${getProfesionalNombre(profesional)} · ${profesional.puesto}</option>`)
              .join("")}
          </select>
        </label>
        <button type="submit" class="secondary-button" ${serviciosDisponibles.length ? "" : "disabled"}>Añadir</button>
      </form>
    </section>
  `;
}

function renderProfessionalHistory(assignment) {
  const history = ensureProfessionalHistory(assignment);
  return history.length
    ? `
      <details class="professional-history">
        <summary>Historial de profesionales</summary>
        <div class="professional-history-list">
          ${history
            .map(
              (entry) => `
                <div class="professional-history-item">
                  <strong>${entry.nombre}</strong>
                  <span>${formatDate(entry.desde)} — ${entry.hasta ? formatDate(entry.hasta) : "actualidad"}</span>
                  <small>${entry.hasta ? entry.motivoSalida || entry.motivo || "Cambio registrado" : entry.motivo || "Asignación actual"}</small>
                </div>
              `,
            )
            .join("")}
        </div>
      </details>
    `
    : `<small class="muted">Sin historial profesional registrado.</small>`;
}

function renderPatientContactForm(paciente, cliente, contact = null) {
  const isEditing = Boolean(contact);
  const tipo = contact?.tipo || "Familiar";

  return `
    <form class="compact-service-form contact-form ${isEditing ? "contact-edit-form" : ""}" ${
      isEditing ? `data-patient-contact-edit="${contact.id}"` : `data-patient-contact="${paciente.id}"`
    }>
      <input name="clienteId" type="hidden" value="${cliente?.id ?? ""}" />
      <input name="pacienteId" type="hidden" value="${paciente.id}" />
      <label>
        Nombre
        <input name="nombre" type="text" placeholder="Ej. Ana" value="${escapeAttribute(contact?.nombre || "")}" />
      </label>
      <label>
        Apellidos
        <input name="apellidos" type="text" placeholder="Ej. García López" value="${escapeAttribute(contact?.apellidos || "")}" />
      </label>
      <label>
        Relación
        <input name="relacion" type="text" placeholder="Abuelo, maestra, pediatra…" value="${escapeAttribute(contact?.relacion || "")}" />
      </label>
      <label>
        Tipo
        <select name="tipo">
          <option ${tipo === "Familiar" ? "selected" : ""}>Familiar</option>
          <option ${tipo === "Centro educativo" ? "selected" : ""}>Centro educativo</option>
          <option ${tipo === "Sanitario externo" ? "selected" : ""}>Sanitario externo</option>
          <option ${tipo === "Servicios sociales" ? "selected" : ""}>Servicios sociales</option>
          <option ${tipo === "Otro" ? "selected" : ""}>Otro</option>
        </select>
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="correo@ejemplo.com" value="${escapeAttribute(contact?.email || "")}" />
      </label>
      <label>
        Teléfono
        <input name="telefono" type="tel" placeholder="Teléfono" value="${escapeAttribute(contact?.telefono || "")}" />
      </label>
      <label class="wide-field">
        Notas
        <textarea name="notas" rows="2" placeholder="Información útil sobre este contacto">${contact?.notas || ""}</textarea>
      </label>
      <div class="contact-form-actions">
        ${
          isEditing
            ? `<button type="button" class="secondary-button small-secondary-button" data-cancel-contact-edit="${paciente.id}">Cancelar</button>`
            : ""
        }
        <button type="submit" class="secondary-button">${isEditing ? "Guardar cambios" : "Añadir contacto relacionado"}</button>
      </div>
    </form>
  `;
}

function renderPatientContactsSection(paciente, cliente, editContactId = null) {
  const contactos = data.otrosContactos.filter((contacto) => contacto.pacienteId === paciente.id);

  return `
    <section class="detail-section compact-patient-contacts-section">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Otros contactos relacionados</h3>
          <p class="muted">Familiares, maestros, pediatras u otros contactos vinculados a este paciente.</p>
        </div>
        <div class="mini-actions">
          <button type="button" class="secondary-button" data-show-patient-contact-form="${paciente.id}">Añadir contacto relacionado</button>
          <span class="count-pill">${contactos.length}</span>
        </div>
      </div>

      <div class="dashboard-list patient-contact-list">
        ${
          contactos.length
            ? contactos
                .map(
                  (contacto) => `
                    <article class="dashboard-list-item patient-contact-item">
                      <div class="patient-contact-main">
                        <strong>${contacto.nombre} ${contacto.apellidos}</strong>
                        <span>${contacto.relacion} · ${contacto.tipo}</span>
                      </div>
                      <div class="patient-contact-meta">
                        <small>${contacto.email || "Sin email"}</small>
                        <small>${contacto.telefono || "Sin teléfono"}</small>
                      </div>
                      <div class="patient-contact-notes">
                        <small>${contacto.notas || "Sin notas"}</small>
                      </div>
                      <div class="item-actions">
                        <button type="button" class="secondary-button small-secondary-button" data-edit-patient-contact="${contacto.id}">Editar</button>
                        <button type="button" class="danger-button small-danger-button" data-delete-type="otro-contacto" data-delete-id="${contacto.id}">Eliminar</button>
                      </div>
                      ${Number(editContactId) === contacto.id ? renderPatientContactForm(paciente, cliente, contacto) : ""}
                    </article>
                  `,
                )
                .join("")
            : `<div class="document-empty">Este paciente todavía no tiene otros contactos relacionados.</div>`
        }
      </div>

      <div class="hidden-patient-contact-form" data-patient-contact-form-wrapper="${paciente.id}" hidden>
        ${renderPatientContactForm(paciente, cliente)}
      </div>
    </section>
  `;
}

function renderProfessionalCalendar(professionalId) {
  const citas = getProfessionalAppointments(professionalId);
  const googleEvents = data.googleEventosExternos
    .filter((event) => event.profesionalId === Number(professionalId))
    .sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`));
  const calendarItems = [
    ...citas.map((cita) => ({ type: "cita", fecha: cita.fecha, hora: cita.hora, item: cita })),
    ...googleEvents.map((event) => ({ type: "google", fecha: event.fecha, hora: event.hora, item: event })),
  ].sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`));

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Calendario de citas</h3>
          <p class="muted">Vista inicial de las citas asociadas a este profesional, incluyendo eventos importados desde Google.</p>
        </div>
        <span class="count-pill">${calendarItems.length}</span>
      </div>
      <div class="dashboard-list">
        ${
          calendarItems.length
            ? calendarItems
                .map(({ type, item }) => {
                  if (type === "google") {
                    return `
                      <div class="dashboard-list-item">
                        <div>
                          <strong>${formatDate(item.fecha)} · ${item.hora}</strong>
                          <span>${item.resumen}</span>
                          <small>Importado desde Google Calendar</small>
                        </div>
                        <b>Google OK</b>
                      </div>
                    `;
                  }

                  const cita = item;
                  const paciente = getPaciente(cita.pacienteId);
                  const servicio = getServicio(cita.servicioId);
                  return `
                    <button type="button" class="dashboard-list-item clickable-card" data-patient-link="${cita.pacienteId}">
                      <div>
                        <strong>${formatDate(cita.fecha)} · ${cita.hora}</strong>
                        <span>${getPacienteNombre(paciente)} · ${servicio?.nombre ?? paciente?.especialidad ?? "Sin servicio"}</span>
                        <small>${cita.notas ?? ""}</small>
                      </div>
                      <b>${cita.syncEstado === "sincronizado" ? "Google OK" : "Pendiente Google"}</b>
                    </button>
                  `;
                })
                .join("")
            : `<div class="document-empty">Este profesional todavía no tiene citas programadas.</div>`
        }
      </div>
    </section>
  `;
}

function addDaysToDate(dateString, daysToAdd) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + daysToAdd);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function getAgendaStartDate(assignment) {
  const referenceDate =
    assignment?.fechaProximaRevision ||
    [
      dashboardToday.getFullYear(),
      String(dashboardToday.getMonth() + 1).padStart(2, "0"),
      String(dashboardToday.getDate()).padStart(2, "0"),
    ].join("-");
  const reference = new Date(`${referenceDate}T00:00:00`);
  const weekday = reference.getDay();

  if (weekday === 6) return addDaysToDate(referenceDate, 2);
  if (weekday === 0) return addDaysToDate(referenceDate, 1);

  const daysFromMonday = (weekday + 6) % 7;
  return addDaysToDate(referenceDate, -daysFromMonday);
}

function getAgendaWorkWeek(startDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const weekday = start.getDay();
  const daysFromMonday = (weekday + 6) % 7;
  const monday = addDaysToDate(startDate, -daysFromMonday);
  return Array.from({ length: 5 }, (_, index) => addDaysToDate(monday, index));
}

function generateAgendaSlots(duration) {
  const blocks = [
    { start: "09:00", end: "14:00" },
    { start: "16:00", end: "20:00" },
  ];

  return blocks.flatMap((block) => {
    const slots = [];
    const start = timeToMinutes(block.start);
    const end = timeToMinutes(block.end);

    for (let minute = start; minute + duration <= end; minute += 15) {
      slots.push(minutesToTime(minute));
    }

    return slots;
  });
}

function getBusyIntervalsForDate(professionalId, date) {
  const appointments = data.citas.filter(
    (cita) => cita.profesionalId === Number(professionalId) && cita.fecha === date && cita.estado === "Programada",
  );
  const fixedSchedules = getFixedSchedulesForProfessionalOnDate(professionalId, date);
  const googleEvents = data.googleEventosExternos.filter((event) => event.profesionalId === Number(professionalId) && event.fecha === date);

  return [
    ...appointments.map((cita) => ({
      type: "cita",
      item: cita,
      start: timeToMinutes(cita.hora),
      end: timeToMinutes(addMinutesToTime(cita.hora, getServiceDuration(cita.servicioId))),
    })),
    ...fixedSchedules.map((horario) => ({
      type: "fijo",
      item: horario,
      start: timeToMinutes(horario.hora),
      end: timeToMinutes(addMinutesToTime(horario.hora, getServiceDuration(horario.servicioId))),
    })),
    ...googleEvents.map((event) => ({
      type: "google",
      item: event,
      start: timeToMinutes(event.hora),
      end: timeToMinutes(event.horaFin || addMinutesToTime(event.hora, 45)),
    })),
  ].sort((a, b) => a.start - b.start);
}

function isAgendaSlotAvailable(busyIntervals, startTime, duration) {
  const start = timeToMinutes(startTime);
  const end = start + duration;
  return !busyIntervals.some((interval) => intervalsOverlap(start, end, interval.start, interval.end));
}

function renderAgendaBusyItem(interval) {
  const { type, item } = interval;
  const startTime = minutesToTime(interval.start);
  const endTime = minutesToTime(interval.end);

  if (type === "fijo") {
    const fixedPatient = getPaciente(item.pacienteId);
    const fixedService = getServicio(item.servicioId);
    return `<span class="fixed-agenda-item">${startTime}–${endTime} · Fijo · ${getPacienteNombre(fixedPatient)} · ${fixedService?.nombre ?? "Servicio"} · ${item.syncEstado === "sincronizado" ? "Google OK" : "Pendiente Google"}</span>`;
  }

  if (type === "google") {
    return `<span>${startTime}–${endTime} · Google Calendar · ${item.resumen} · Google OK</span>`;
  }

  const bookedPatient = getPaciente(item.pacienteId);
  const bookedService = getServicio(item.servicioId);
  return `<span>${startTime}–${endTime} · ${getPacienteNombre(bookedPatient)} · ${bookedService?.nombre ?? "Cita"} · ${item.syncEstado === "sincronizado" ? "Google OK" : "Pendiente Google"}</span>`;
}

function openPatientAgenda(patientId, serviceId, selectedProfessionalId = null) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const assignment = getPacienteServiceAssignments(paciente.id).find((item) => item.servicioId === Number(serviceId));
  if (!assignment) return;

  const cliente = getCliente(paciente.clienteId);
  const clinica = getClinica(assignment.servicio.clinicaId) || getClinica(cliente?.clinicaId);
  const profesionales = data.profesionales.filter((profesional) => profesional.clinicaId === clinica?.id);
  const selectedProfessional = getProfesional(Number(selectedProfessionalId)) || profesionales[0];
  const startDate = getAgendaStartDate(assignment);
  const dayList = getAgendaWorkWeek(startDate);
  const serviceDuration = getServiceDuration(assignment.servicioId);
  const timeSlots = generateAgendaSlots(serviceDuration);

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Agenda de citas</p>
        <h2 id="client-detail-title">Programar cita para ${getPacienteNombre(paciente)}</h2>
        <div class="tag-row">
          <span class="tag">${clinica?.nombre ?? "Sin clínica"}</span>
          <span class="tag">${assignment.servicio.nombre}</span>
          <span class="tag">${serviceDuration} min por sesión</span>
          <span class="tag ${assignment.periodicidadFija ? "success" : "neutral"}">${assignment.periodicidadFija ? "Horario fijo semanal" : "Cita puntual / revisión"}</span>
          ${
            assignment.periodicidadFija
              ? `<span class="tag">${getFixedSchedulesForAssignment(paciente.id, assignment.servicioId).length} horario${getFixedSchedulesForAssignment(paciente.id, assignment.servicioId).length === 1 ? "" : "s"} fijo${getFixedSchedulesForAssignment(paciente.id, assignment.servicioId).length === 1 ? "" : "s"}</span>`
              : `<span class="tag">${assignment.fechaProximaRevision ? `Referencia: ${formatDate(assignment.fechaProximaRevision)}` : "Sin fecha de referencia"}</span>`
          }
        </div>
      </div>
      <button type="button" class="secondary-button" data-patient-link="${paciente.id}">Volver a ficha</button>
    </header>

    <section class="detail-section agenda-section">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Profesional</h3>
          <p class="muted">Elige una profesional para ver su agenda y seleccionar un hueco.</p>
        </div>
      </div>
      <div class="agenda-professional-row">
        ${
          profesionales.length
            ? profesionales
                .map(
                  (profesional) => `
                    <button type="button" class="agenda-professional-button ${profesional.id === selectedProfessional?.id ? "active" : ""}" data-agenda-professional="${paciente.id}:${assignment.servicioId}:${profesional.id}">
                      <strong>${getProfesionalNombre(profesional)}</strong>
                      <span>${profesional.puesto}</span>
                    </button>
                  `,
                )
                .join("")
            : `<div class="document-empty">No hay profesionales registrados en la clínica de este paciente.</div>`
        }
      </div>
    </section>

    <section class="detail-section agenda-section">
      <div class="section-title-row compact-title-row">
        <div>
          <h3>Agenda semanal</h3>
          <p class="muted">${
            assignment.periodicidadFija
              ? `Selecciona uno o varios huecos libres para fijarlos cada semana. Cada sesión ocupará ${serviceDuration} minutos.`
              : `Selecciona un hueco libre para crear una cita puntual de ${serviceDuration} minutos. Los huecos ocupados aparecen bloqueados.`
          }</p>
        </div>
        ${selectedProfessional ? `<span class="tag">${getProfesionalNombre(selectedProfessional)}</span>` : ""}
      </div>

      <div class="calendar-sync-note">
        <span class="tag success">Google OK</span>
        <span class="muted">Evento ya sincronizado con Google Calendar</span>
        <span class="tag warning">Pendiente Google</span>
        <span class="muted">Creado en la app, pendiente de enviar o confirmar con Google</span>
      </div>

      <div class="agenda-week-grid">
        ${
          selectedProfessional
            ? dayList
                .map((date) => {
                  const busyIntervals = getBusyIntervalsForDate(selectedProfessional.id, date);
                  return `
                    <article class="agenda-day-card">
                      <h4>
                        <span>${formatWeekday(getWeekdayFromDate(date))}</span>
                        <small>${formatDate(date)}</small>
                      </h4>
                      <div class="agenda-existing-list">
                        ${
                          busyIntervals.length
                            ? busyIntervals.map(renderAgendaBusyItem).join("")
                            : `<span class="muted">Sin citas registradas</span>`
                        }
                      </div>
                      <div class="agenda-slot-grid">
                        ${timeSlots
                          .map((time) => {
                            const isBooked = !isAgendaSlotAvailable(busyIntervals, time, serviceDuration);
                            const timeRange = formatTimeRange(time, serviceDuration);
                            return `
                              <button type="button" class="agenda-slot-button ${isBooked ? "booked" : ""}" ${
                                isBooked
                                  ? "disabled"
                                  : assignment.periodicidadFija
                                    ? `data-create-fixed-schedule="${paciente.id}|${assignment.servicioId}|${selectedProfessional.id}|${date}|${time}"`
                                    : `data-create-appointment="${paciente.id}|${assignment.servicioId}|${selectedProfessional.id}|${date}|${time}"`
                              }>
                                ${assignment.periodicidadFija ? `${timeRange} · Fijar` : timeRange}
                              </button>
                            `;
                          })
                          .join("")}
                      </div>
                    </article>
                  `;
                })
                .join("")
            : `<div class="document-empty">Primero registra profesionales en la clínica asociada.</div>`
        }
      </div>
    </section>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function renderClinicas() {
  document.querySelector("#clinicas-list").innerHTML = `
    <div class="clinic-settings-grid">
      ${data.clinicas
        .map((clinica) => {
          const clientes = data.clientes.filter((cliente) => cliente.clinicaId === clinica.id);
          const pacientes = data.pacientes.filter((paciente) => clientes.some((cliente) => cliente.id === paciente.clienteId));
          const servicios = data.servicios.filter((servicio) => servicio.clinicaId === clinica.id);
          const profesionales = data.profesionales.filter((profesional) => profesional.clinicaId === clinica.id);

          return `
            <article class="clinic-summary-card clickable-card" role="button" tabindex="0" data-clinic-id="${clinica.id}">
              <div>
                <p class="eyebrow">Centro / clínica</p>
                <h3>${clinica.nombre}</h3>
                <span class="muted">${clinica.direccion || "Sin dirección"} · ${clinica.ciudad || "Sin ciudad"}</span>
                <div class="tag-row">
                  <span class="tag">${clientes.length} cliente${clientes.length === 1 ? "" : "s"}</span>
                  <span class="tag">${pacientes.length} paciente${pacientes.length === 1 ? "" : "s"}</span>
                  <span class="tag">${servicios.length} servicio${servicios.length === 1 ? "" : "s"}</span>
                  <span class="tag">${profesionales.length} profesional${profesionales.length === 1 ? "" : "es"}</span>
                </div>
              </div>
              <div class="item-actions">
                <button type="button" class="primary-button" data-clinic-id="${clinica.id}">Abrir ficha</button>
                <button type="button" class="danger-button" data-delete-type="clinica" data-delete-id="${clinica.id}">Eliminar</button>
              </div>
            </article>
          `;
        })
        .join("")}

      <form class="clinic-settings-card accent-settings-card" id="new-clinic-form" hidden>
        <div class="section-title-row compact-title-row">
          <div>
            <h3>Añadir nuevo centro</h3>
            <p class="muted">Para una tercera consulta, sede o centro colaborador.</p>
          </div>
        </div>
        <div class="form-grid">
          <label>
            Nombre del centro
            <input id="new-clinic-name" type="text" placeholder="Nombre real del centro" />
          </label>
          <label>
            Teléfono
            <input id="new-clinic-phone" type="tel" placeholder="Teléfono del centro" />
          </label>
          <label>
            Dirección
            <input id="new-clinic-address" type="text" placeholder="Dirección del centro" />
          </label>
          <label>
            Ciudad
            <input id="new-clinic-city" type="text" placeholder="Ciudad" />
          </label>
        </div>
        <div class="detail-actions">
          <button type="button" class="secondary-button" id="hide-new-clinic-form">Cancelar</button>
          <button type="submit" class="primary-button">Añadir centro</button>
        </div>
      </form>
    </div>
  `;
  const showNewClinicButton = document.querySelector("#show-new-clinic-form");
  if (showNewClinicButton) showNewClinicButton.hidden = false;
}

function renderPacientes(pacientes = data.pacientes) {
  document.querySelector("#pacientes-list").innerHTML = pacientes
    .map((paciente) => {
      const cliente = getCliente(paciente.clienteId);
      const servicios = getPacienteServicios(paciente.id);
      const assignments = getPacienteServiceAssignments(paciente.id);
      const cita = getProgrammedAppointmentForPatient(paciente.id);
      const needsAlert = patientNeedsSchedulingAlert(paciente);
      const withoutFixedSchedule = assignments.filter((assignment) => assignment.periodicidadFija === false).length;
      return `
        <article class="data-card clickable-card" role="button" tabindex="0" data-patient-id="${paciente.id}">
          <strong>${paciente.nombre} ${paciente.apellidos}</strong>
          <span class="muted">Cliente: ${getClienteNombre(cliente)}</span>
          <span>${paciente.motivo}</span>
          <div class="tag-row">
            <span class="tag">${paciente.especialidad}</span>
            ${servicios.map((servicio) => `<span class="tag">${servicio.nombre}</span>`).join("")}
            <span class="tag success">${paciente.estado}</span>
            <span class="tag ${needsAlert ? "warning" : withoutFixedSchedule ? "neutral" : "success"}">
              ${needsAlert ? "Avisar para citar" : withoutFixedSchedule ? `${withoutFixedSchedule} servicio${withoutFixedSchedule === 1 ? "" : "s"} sin horario fijo` : "Seguimiento fijo"}
            </span>
            ${cita ? `<span class="tag success">Cita ${formatDate(cita.fecha)}</span>` : ""}
            <span class="tag">${formatDate(paciente.fechaNacimiento)}</span>
          </div>
          <button type="button" class="danger-button card-delete-button" data-delete-type="paciente" data-delete-id="${paciente.id}">Eliminar</button>
        </article>
      `;
    })
    .join("");
}

function renderOtrosContactos(contactos = data.otrosContactos) {
  document.querySelector("#otros-contactos-list").innerHTML = contactos
    .map((contacto) => {
      const paciente = getPaciente(contacto.pacienteId);
      const cliente = getCliente(contacto.clienteId);
      const isIndependent = !paciente && !cliente;
      return `
        <article class="data-card clickable-card" role="button" tabindex="0" data-contact-id="${contacto.id}">
          <strong>${contacto.nombre} ${contacto.apellidos}</strong>
          <span class="muted">${contacto.relacion} · ${contacto.tipo}</span>
          <span>${contacto.email || "Sin email"} · ${contacto.telefono || "Sin teléfono"}</span>
          <div class="tag-row">
            ${paciente ? `<span class="tag">Paciente: ${getPacienteNombre(paciente)}</span>` : ""}
            ${cliente ? `<span class="tag">Cliente: ${getClienteNombre(cliente)}</span>` : ""}
            ${isIndependent ? `<span class="tag success">Contacto independiente</span>` : ""}
          </div>
          <p>${contacto.notas || "Sin notas registradas."}</p>
          <button type="button" class="danger-button card-delete-button" data-delete-type="otro-contacto" data-delete-id="${contacto.id}">Eliminar</button>
        </article>
      `;
    })
    .join("");
}

function renderSesiones(sesiones = data.sesiones) {
  document.querySelector("#sesiones-list").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Paciente</th>
          <th>Especialidad</th>
          <th>Motivo</th>
          <th>Tratamiento</th>
          <th>Observaciones</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${sesiones
          .map((sesion) => {
            const paciente = getPaciente(sesion.pacienteId);
            return `
              <tr>
                <td>${formatDate(sesion.fecha)}</td>
                <td>${paciente?.nombre ?? ""} ${paciente?.apellidos ?? ""}</td>
                <td><span class="tag">${sesion.especialidad}</span></td>
                <td>${sesion.motivo}</td>
                <td>${sesion.tratamiento}</td>
                <td>${sesion.observaciones}</td>
                <td><button type="button" class="danger-button small-danger-button" data-delete-type="sesion" data-delete-id="${sesion.id}">Eliminar</button></td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderFacturas(facturas = data.facturas) {
  document.querySelector("#facturas-list").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Nº factura</th>
          <th>Fecha</th>
          <th>Cliente</th>
          <th>Paciente/s relacionados</th>
          <th>Método</th>
          <th>Estado</th>
          <th>Total</th>
          <th>PDF</th>
        </tr>
      </thead>
      <tbody>
        ${facturas
          .map((factura) => {
            const cliente = getCliente(factura.clienteId);
            const clienteNombre = getClienteNombre(cliente);
            return `
              <tr>
                <td>${factura.id}</td>
                <td>${formatDate(factura.fecha)}</td>
                <td>${clienteNombre}</td>
                <td>${renderInvoicePatientCell(factura)}</td>
                <td>${factura.metodo}</td>
                <td><span class="tag ${factura.estado === "Pagado" ? "success" : "warning"}">${factura.estado}</span></td>
                <td>${formatCurrency(factura.total)}</td>
                <td><button type="button" class="secondary-button small-secondary-button" data-invoice-pdf="${factura.id}">Generar PDF</button></td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderField(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value || "—"}</strong>
    </div>
  `;
}

function renderClinicSelector(cliente) {
  return `
    <label class="detail-field editable-detail-field">
      <span>Clínica asociada</span>
      <select data-client-clinic="${cliente.id}">
        ${data.clinicas
          .map(
            (clinica) =>
              `<option value="${clinica.id}" ${cliente.clinicaId === clinica.id ? "selected" : ""}>${clinica.nombre}</option>`,
          )
          .join("")}
      </select>
    </label>
  `;
}

function createStoredFile(file) {
  if (!file) return null;

  return {
    fileName: file.name,
    fileType: file.type || "application/octet-stream",
    fileUrl: URL.createObjectURL(file),
  };
}

function renderDocumentFileActions(documento, previewKind = "documento") {
  if (!documento.fileUrl) {
    return `
      <div class="document-file-actions">
        <span class="file-placeholder">Archivo de ejemplo · sin fichero real</span>
      </div>
    `;
  }

  return `
    <div class="document-file-actions">
      <button type="button" data-file-action data-preview-kind="${previewKind}" data-preview-document-id="${documento.id}">Abrir / visualizar</button>
      <a href="${documento.fileUrl}" download="${documento.fileName || documento.nombre}" data-file-action>Descargar</a>
      <span>${documento.fileType || "Archivo"}</span>
    </div>
  `;
}

function getProfessionalPhoto(profesionalId) {
  return data.documentosProfesionales
    .filter((documento) => documento.profesionalId === Number(profesionalId) && documento.tipo === "Foto profesional")
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0];
}

function renderProfessionalPhoto(profesional) {
  const foto = getProfessionalPhoto(profesional.id);
  const initials = `${profesional.nombre?.[0] ?? ""}${profesional.apellidos?.[0] ?? ""}`.toUpperCase() || "P";

  return `
    <div class="professional-title-photo ${foto?.fileUrl ? "has-photo" : ""}">
      ${
        foto?.fileUrl
          ? `<img src="${escapeAttribute(foto.fileUrl)}" alt="Foto de ${escapeAttribute(getProfesionalNombre(profesional))}" />`
          : `<span>${initials}</span>`
      }
    </div>
  `;
}

function renderProfessionalPhotoSection(profesional) {
  const foto = getProfessionalPhoto(profesional.id);

  return `
    <section class="detail-section professional-photo-section">
      <div class="section-title-row">
        <div>
          <h3>Foto profesional</h3>
          <p class="muted">Foto identificativa del profesional para uso interno de la aplicación.</p>
        </div>
        <button type="button" class="primary-button" id="show-professional-photo-form">${foto ? "Cambiar foto" : "Añadir foto"}</button>
      </div>

      ${
        foto
          ? `
            <article class="professional-photo-card">
              <img src="${escapeAttribute(foto.fileUrl)}" alt="Foto de ${escapeAttribute(getProfesionalNombre(profesional))}" />
              <div>
                <strong>Foto guardada</strong>
                <span>${foto.descripcion}</span>
                <small>${formatDate(foto.fecha)}</small>
                ${renderDocumentFileActions(foto, "documento-profesional")}
              </div>
            </article>
          `
          : `<div class="document-empty">Todavía no hay foto profesional guardada.</div>`
      }

      <form class="attachment-form" id="professional-photo-form" data-professional-photo="${profesional.id}" hidden>
        <p class="notice-text">La foto debe ser profesional, sobre fondo blanco y con el uniforme del centro.</p>
        <div class="form-grid compact-form-grid">
          <label>
            Foto
            <input id="professional-photo-file" type="file" accept="image/*" />
          </label>
          <label>
            Descripción
            <input id="professional-photo-description" type="text" placeholder="Ej. Foto profesional 2026" />
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar foto</button>
        </div>
      </form>
    </section>
  `;
}

function getPreviewDocument(kind, id) {
  const documentId = Number(id);
  if (kind === "documento-profesional") {
    return data.documentosProfesionales.find((documento) => documento.id === documentId);
  }
  if (kind === "prueba-archivo") {
    return data.historiasClinicas
      .flatMap((historia) => historia.pruebas ?? [])
      .flatMap((prueba) => prueba.archivos ?? [])
      .find((archivo) => archivo.id === documentId);
  }
  return data.documentos.find((documento) => documento.id === documentId);
}

function renderDocumentPreviewContent(documento) {
  const fileType = documento.fileType || "";
  const fileName = documento.fileName || documento.nombre || "documento";
  const fileUrl = documento.fileUrl;
  const escapedUrl = escapeAttribute(fileUrl);
  const escapedName = escapeAttribute(fileName);

  if (fileType.startsWith("image/")) {
    return `<img src="${escapedUrl}" alt="${escapedName}" />`;
  }

  if (fileType.startsWith("video/")) {
    return `<video src="${escapedUrl}" controls></video>`;
  }

  if (fileType === "application/pdf" || fileName.toLowerCase().endsWith(".pdf")) {
    return `<iframe src="${escapedUrl}" title="${escapedName}"></iframe>`;
  }

  return `
    <div class="document-preview-fallback">
      <div>
        <h3>Vista previa no disponible para este tipo de archivo</h3>
        <p>El documento queda guardado en la ficha. Puedes descargarlo para abrirlo con su aplicación correspondiente.</p>
        <a class="secondary-button" href="${escapedUrl}" download="${escapedName}">Descargar archivo</a>
      </div>
    </div>
  `;
}

function openDocumentPreview(kind, id) {
  const documento = getPreviewDocument(kind, id);
  if (!documento?.fileUrl) return;

  document.querySelector("#document-preview-title").textContent = documento.nombre || documento.fileName || "Documento";
  document.querySelector("#document-preview-meta").textContent = `${documento.descripcion || "Sin descripción"} · ${documento.fileType || "Archivo"}`;
  document.querySelector("#document-preview-content").innerHTML = renderDocumentPreviewContent(documento);
  document.querySelector("#document-preview-modal").classList.add("active");
  document.querySelector("#document-preview-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeDocumentPreview() {
  document.querySelector("#document-preview-modal").classList.remove("active");
  document.querySelector("#document-preview-modal").setAttribute("aria-hidden", "true");
  document.querySelector("#document-preview-content").innerHTML = "";

  if (!document.querySelector("#client-detail-modal").classList.contains("active")) {
    document.body.classList.remove("modal-open");
  }
}

function renderDocumentBox(title, documents) {
  const docsHtml = documents.length
    ? documents
        .map((documento) => {
          const paciente = getPaciente(documento.pacienteId);
          const relatedName = paciente ? getPacienteNombre(paciente) : "Documento del cliente";
          return `
            <article class="document-item ${documento.fileUrl ? "clickable-card" : ""}" ${documento.fileUrl ? `data-preview-card data-preview-kind="documento" data-preview-document-id="${documento.id}"` : ""}>
              <div>
                <strong>${documento.nombre}</strong>
                <span>${documento.descripcion}</span>
                <small>${relatedName} · ${formatDate(documento.fecha)}</small>
              </div>
              <p>${documento.notas}</p>
              ${renderDocumentFileActions(documento, "documento")}
              <div class="item-actions">
                <button type="button" class="danger-button small-danger-button" data-delete-type="documento" data-delete-id="${documento.id}">Eliminar</button>
              </div>
            </article>
          `;
        })
        .join("")
    : `<div class="document-empty">Todavía no hay documentos en esta caja.</div>`;

  return `
    <section class="document-box">
      <div class="document-box-header">
        <h3>${title}</h3>
        <span>${documents.length}</span>
      </div>
      ${docsHtml}
    </section>
  `;
}

function renderProfessionalDocumentBox(title, documents) {
  const docsHtml = documents.length
    ? documents
        .map(
          (documento) => `
            <article class="document-item ${documento.fileUrl ? "clickable-card" : ""}" ${documento.fileUrl ? `data-preview-card data-preview-kind="documento-profesional" data-preview-document-id="${documento.id}"` : ""}>
              <div>
                <strong>${documento.nombre}</strong>
                <span>${documento.descripcion}</span>
                <small>${formatDate(documento.fecha)}</small>
              </div>
              <p>${documento.notas}</p>
              ${renderDocumentFileActions(documento, "documento-profesional")}
              <div class="item-actions">
                <button type="button" class="danger-button small-danger-button" data-delete-type="documento-profesional" data-delete-id="${documento.id}">Eliminar</button>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="document-empty">Todavía no hay documentos en esta caja.</div>`;

  return `
    <section class="document-box">
      <div class="document-box-header">
        <h3>${title}</h3>
        <span>${documents.length}</span>
      </div>
      ${docsHtml}
    </section>
  `;
}

function splitProfessionalDocuments(documentos) {
  return {
    contratos: documentos.filter((documento) => documento.tipo === "Contrato de trabajo"),
    diplomas: documentos.filter((documento) => documento.tipo === "Diplomas y formación"),
    delitosSexuales: documentos.filter((documento) => documento.tipo === "Certificado de delitos sexuales"),
    colegiacion: documentos.filter((documento) => documento.tipo === "Colegiación"),
    otros: documentos.filter(
      (documento) =>
        documento.tipo !== "Contrato de trabajo" &&
        documento.tipo !== "Diplomas y formación" &&
        documento.tipo !== "Certificado de delitos sexuales" &&
        documento.tipo !== "Colegiación" &&
        documento.tipo !== "Foto profesional",
    ),
  };
}

function sortInvoicesByDate(facturas) {
  return [...facturas].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}

function getInvoicePatientIds(factura) {
  if (Array.isArray(factura.pacienteIds) && factura.pacienteIds.length) {
    return factura.pacienteIds.map(Number);
  }

  return factura.pacienteId ? [Number(factura.pacienteId)] : [];
}

function getInvoicePatientNames(factura) {
  const patientNames = getInvoicePatientIds(factura)
    .map((patientId) => getPaciente(patientId))
    .filter(Boolean)
    .map(getPacienteNombre);

  return patientNames.length ? patientNames.join(", ") : "Sin paciente asignado";
}

function getInvoicePatients(factura) {
  return getInvoicePatientIds(factura)
    .map((patientId) => getPaciente(patientId))
    .filter(Boolean);
}

function renderInvoicePatientCell(factura) {
  const pacientes = getInvoicePatients(factura);

  if (!pacientes.length) return `<span class="muted">Sin paciente asignado</span>`;

  return `
    <div class="invoice-patient-list">
      ${pacientes
        .map(
          (paciente) => `
            <span class="invoice-patient-pill">
              ${getPacienteNombre(paciente)}
              <small>${paciente.estado}</small>
            </span>
          `,
        )
        .join("")}
    </div>
  `;
}

function formatInvoiceEuros(value) {
  return `${Number(value || 0).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}€`;
}

function getInvoiceClinic(factura) {
  const cliente = getCliente(factura.clienteId);
  return getClinica(cliente?.clinicaId) || data.clinicas[0];
}

function getInvoiceConceptRows(factura) {
  const pacientes = getInvoicePatients(factura);
  const patientServices = pacientes.flatMap((paciente) => getPatientServiceAssignments(paciente.id));
  const uniqueServices = [...new Map(patientServices.map((assignment) => [assignment.servicioId, assignment.servicio])).values()].filter(Boolean);
  const serviceLabel = uniqueServices.length ? uniqueServices.map((servicio) => servicio.nombre.toLowerCase()).join(" + ") : "servicio clínico";
  const patientLabel = pacientes.length > 1 ? ` · ${pacientes.map(getPacienteNombre).join(", ")}` : "";

  return [
    {
      servicio: factura.concepto || `Cuota mensual ${serviceLabel}${patientLabel}`,
      sesiones: factura.sesiones ?? "",
      precioSesion: factura.precioSesion ? formatInvoiceEuros(factura.precioSesion) : "",
      importe: formatInvoiceEuros(factura.total),
    },
  ];
}

function getInvoicePrintableHtml(factura) {
  const cliente = getCliente(factura.clienteId);
  const clinica = getInvoiceClinic(factura);
  const clinicBilling = clinica?.facturacion ?? {};
  const clientBilling = cliente?.facturacion ?? {};
  const invoiceRows = getInvoiceConceptRows(factura);
  const subtotal = Number(factura.subtotal ?? factura.total ?? 0);
  const iva = Number(factura.iva ?? 0);
  const total = Number(factura.total ?? subtotal + iva);
  const logoUrl = new URL("./assets/drm-clinica-logo.png", window.location.href).href;
  const invoiceDate = new Date(`${factura.fecha}T00:00:00`);
  const monthLabel = invoiceDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
  const issuerName = clinicBilling.nombreFiscal || clinica?.nombre || "Compass";
  const issuerTaxId = clinicBilling.nif || "";
  const issuerAddress = [clinicBilling.direccionFiscal || clinica?.direccion, clinicBilling.codigoPostal, clinicBilling.ciudadFiscal || clinica?.ciudad]
    .filter(Boolean)
    .join(", ");
  const receiverName = clientBilling.nombreFiscal || cliente?.empresa || getClienteNombre(cliente);
  const receiverTaxId = clientBilling.nif || "";
  const receiverAddress = [clientBilling.direccion || cliente?.direccion, clientBilling.ciudad || cliente?.ciudad, clientBilling.codigoPostal || cliente?.codigoPostal]
    .filter(Boolean)
    .join(", ");
  const paymentText = `Efectivo, tarjeta de crédito o transferencia bancaria. ${clinicBilling.iban ? `IBAN: ${clinicBilling.iban}.` : "IBAN pendiente de configurar en datos de facturación del centro."}`;
  const transferConcept = `Para pagos por transferencia bancaria el CONCEPTO debe ser “NOMBRE + Nº DE FACTURA”.`;
  const legalText = `PROTECCIÓN DE DATOS: Responsable del Tratamiento: ${issuerName}${issuerTaxId ? ` ${issuerTaxId}` : ""}. Finalidad del Tratamiento: Dar correcto cumplimiento al contrato suscrito, realización de tareas administrativas, contables o fiscales derivadas de la prestación del servicio. Ejercicio de derechos: Podrá acceder, corregir, eliminar y portar sus datos personales, así como oponerse y solicitar la limitación de los mismos. Puede ejercitar sus derechos por escrito en ${issuerAddress || "la dirección del centro"} o en el correo electrónico de contacto del centro.`;

  return `
    <!doctype html>
    <html lang="es">
      <head>
        <meta charset="utf-8" />
        <title>Factura ${escapeHtml(factura.id)}</title>
        <style>
          @page { size: A4; margin: 0; }
          * { box-sizing: border-box; }
          body { margin: 0; background: #f2f2f2; font-family: Arial, Helvetica, sans-serif; color: #111; }
          .toolbar { position: sticky; top: 0; display: flex; justify-content: center; gap: 10px; padding: 10px; background: #111827; z-index: 2; align-items: center; flex-wrap: wrap; }
          .toolbar button { border: 0; border-radius: 999px; padding: 10px 16px; background: #0aa3bd; color: white; font-weight: 800; cursor: pointer; }
          .toolbar button.secondary { background: white; color: #111827; }
          .toolbar-note { color: #d1d5db; font-size: 11px; font-weight: 700; }
          .invoice-page { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 17mm 9mm 14mm; background: white; position: relative; }
          .logo { width: 190px; display: block; margin: 0 0 26px 18px; }
          .top-grid { display: grid; grid-template-columns: 1fr 90mm; gap: 20mm; align-items: start; }
          .issuer { padding-left: 0; font-size: 13px; line-height: 1.35; }
          .issuer strong, .receiver strong { display: block; margin-bottom: 16px; }
          .receiver { border: 1px dashed #0aa3bd; border-radius: 10px; padding: 13px 16px; min-height: 40mm; font-size: 13px; line-height: 1.45; }
          .invoice-meta { margin-top: 20px; font-size: 15px; line-height: 1.55; }
          .invoice-meta strong { font-size: 18px; }
          .invoice-meta small { display: block; margin-top: 5px; color: #777; font-weight: 800; }
          .invoice-table { width: 100%; margin-top: 48px; border-collapse: collapse; font-size: 13px; }
          .invoice-table th { color: #7d7d7d; font-size: 16px; text-align: left; padding: 0 8px 10px; }
          .invoice-table th:nth-child(n+2), .invoice-table td:nth-child(n+2) { text-align: right; }
          .invoice-table td { padding: 0 8px 13px; vertical-align: top; }
          .totals { width: 60%; margin-left: auto; border-left: 1px solid #ddd; font-size: 13px; }
          .total-row { display: grid; grid-template-columns: 1fr auto; gap: 12px; border-bottom: 1px solid #ddd; padding: 14px 10px; }
          .total-row strong { font-size: 15px; }
          .total-row.iva { min-height: 64px; align-items: start; }
          .iva-note { grid-column: 1 / -1; font-size: 11px; line-height: 1.35; color: #333; }
          .total-row.final { margin-top: 18px; background: #f1f1f1; border-bottom: 0; font-size: 16px; font-weight: 900; }
          .notes { position: absolute; left: 10mm; right: 10mm; bottom: 36mm; font-size: 11px; line-height: 1.35; }
          .notes strong { display: block; margin-bottom: 5px; }
          .legal { margin-top: 14px; font-size: 9px; line-height: 1.3; }
          .footer { position: absolute; left: 0; right: 0; bottom: 15mm; text-align: center; color: #009bb7; font-size: 11px; font-weight: 800; line-height: 1.5; }
          @media print {
            body { background: white; }
            .toolbar { display: none; }
            .invoice-page { margin: 0; box-shadow: none; }
          }
        </style>
      </head>
      <body>
        <div class="toolbar">
          <button onclick="window.print()">Imprimir factura</button>
          <button class="secondary" onclick="window.close()">Cerrar</button>
          <span class="toolbar-note">Se imprimirá con la impresora Wi‑Fi configurada en este dispositivo.</span>
        </div>
        <main class="invoice-page">
          <img class="logo" src="${logoUrl}" alt="Clínica DRM" />
          <section class="top-grid">
            <div class="issuer">
              <strong>${escapeHtml(issuerName)}</strong>
              <div>${escapeHtml(issuerTaxId)}</div>
              <div>${escapeHtml(issuerAddress)}</div>
              <div>${escapeHtml(clinica?.telefono || "")}</div>
            </div>
            <div class="receiver">
              <strong>${escapeHtml(receiverName)}</strong>
              <div>${escapeHtml(receiverTaxId)}</div>
              <br />
              <div>${escapeHtml(receiverAddress)}</div>
            </div>
          </section>

          <section class="invoice-meta">
            <strong>FACTURA</strong><br />
            <b>Nº ${escapeHtml(factura.id)}</b><br />
            <b>Fecha: ${escapeHtml(formatDate(factura.fecha))}</b>
            <small>${escapeHtml(monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1))}</small>
          </section>

          <table class="invoice-table">
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Nº de sesiones</th>
                <th>Precio /sesión</th>
                <th>Importe</th>
              </tr>
            </thead>
            <tbody>
              ${invoiceRows
                .map(
                  (row) => `
                    <tr>
                      <td>${escapeHtml(row.servicio)}</td>
                      <td>${escapeHtml(row.sesiones)}</td>
                      <td>${escapeHtml(row.precioSesion)}</td>
                      <td>${escapeHtml(row.importe)}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>

          <section class="totals">
            <div class="total-row"><strong>SUBTOTAL</strong><span>${formatInvoiceEuros(subtotal)}</span></div>
            <div class="total-row iva">
              <strong>IVA</strong><span>${formatInvoiceEuros(iva)}</span>
              <div class="iva-note">Operación exenta de IVA en virtud del artículo 20, apartado Uno, 3º, de la Ley 37/1992 de 28 diciembre del Impuesto sobre Valor Añadido.</div>
            </div>
            <div class="total-row final"><strong>TOTAL</strong><span>${formatInvoiceEuros(total)}</span></div>
          </section>

          <section class="notes">
            <strong>FORMA DE PAGO:</strong>
            <div>${escapeHtml(paymentText)}</div>
            <div>${escapeHtml(transferConcept)}</div>
            <div>El importe deberá ser abonado antes del último día de cada mes.</div>
            <p class="legal">${escapeHtml(legalText)}</p>
          </section>

          <footer class="footer">
            <div>www.compass.es</div>
            <div>${escapeHtml(clinicBilling.email || "informacion@compass.es")}</div>
          </footer>
        </main>
      </body>
    </html>
  `;
}

function openInvoicePdfPreview(invoiceId) {
  const factura = data.facturas.find((invoice) => invoice.id === invoiceId);
  if (!factura) return;

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("No se ha podido abrir la ventana de factura. Revisa si el navegador ha bloqueado ventanas emergentes.");
    return;
  }

  printWindow.document.open();
  printWindow.document.write(getInvoicePrintableHtml(factura));
  printWindow.document.close();
}

function renderInvoiceRows(facturas) {
  return facturas.length
    ? facturas
        .map(
          (factura) => `
            <tr>
              <td>${factura.id}</td>
              <td>${formatDate(factura.fecha)}</td>
              <td>${renderInvoicePatientCell(factura)}</td>
              <td><span class="tag ${factura.estado === "Pagado" ? "success" : "warning"}">${factura.estado}</span></td>
              <td>${factura.metodo}</td>
              <td>${formatCurrency(factura.total)}</td>
              <td><button type="button" class="secondary-button small-secondary-button" data-invoice-pdf="${factura.id}">PDF</button></td>
            </tr>
          `,
        )
        .join("")
    : `
      <tr>
        <td colspan="7">No hay facturas con estos filtros.</td>
      </tr>
    `;
}

function renderInvoiceTable(facturas) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Nº factura</th>
            <th>Fecha</th>
            <th>Paciente/s</th>
            <th>Estado</th>
            <th>Método</th>
            <th>Total</th>
            <th>PDF</th>
          </tr>
        </thead>
        <tbody>
          ${renderInvoiceRows(facturas)}
        </tbody>
      </table>
    </div>
  `;
}

function renderInvoicePreview(clientId) {
  const facturas = sortInvoicesByDate(data.facturas.filter((factura) => factura.clienteId === clientId));
  const pendientes = facturas.filter((factura) => factura.estado === "Sin pagar").slice(0, 3);
  const pagadas = facturas.filter((factura) => factura.estado === "Pagado").slice(0, 3);

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Últimas facturas</h3>
          <p class="muted">Vista previa separada entre facturas pendientes y pagadas.</p>
        </div>
        <button type="button" class="primary-button" data-invoices-link="${clientId}">Ver todas las facturas</button>
      </div>

      <div class="invoice-preview-grid">
        <section class="invoice-preview-card">
          <h4>No pagadas</h4>
          ${renderInvoiceTable(pendientes)}
        </section>
        <section class="invoice-preview-card">
          <h4>Pagadas</h4>
          ${renderInvoiceTable(pagadas)}
        </section>
      </div>
    </section>
  `;
}

function getPatientDocuments(pacienteId) {
  return data.documentos.filter((documento) => documento.pacienteId === pacienteId);
}

function splitDocumentsByType(documentos) {
  return {
    documentosLopd: documentos.filter((documento) => documento.tipo.includes("LOPD")),
    informesCentro: documentos.filter((documento) => documento.tipo === "Informe del centro"),
    informesExternos: documentos.filter((documento) => documento.tipo === "Informe externo"),
    otrosDocumentos: documentos.filter(
      (documento) =>
        !documento.tipo.includes("LOPD") &&
        documento.tipo !== "Informe del centro" &&
        documento.tipo !== "Informe externo",
    ),
  };
}

function renderAttachmentSection(documentos, context = {}) {
  const { documentosLopd, informesCentro, informesExternos, otrosDocumentos } = splitDocumentsByType(documentos);

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Documentos</h3>
          <p class="muted">Cajas separadas para LOPD, informes emitidos DRM, informes externos y otros documentos.</p>
        </div>
        <button type="button" class="primary-button" id="show-document-form">Adjuntar nuevo documento</button>
      </div>

      <form class="attachment-form" id="attachment-form" data-attachment-form data-patient-document="${context.pacienteId ?? ""}" data-client-document="${context.clienteId ?? ""}" hidden>
        <div class="form-grid">
          <label>
            Tipo de documento
            <select id="attachment-document-type">
              <option>Información sobre el tratamiento de los datos (LOPD)</option>
              <option value="Informe del centro">Informes emitidos DRM</option>
              <option>Informe externo</option>
              <option>Otro documento</option>
            </select>
          </label>
          <label>
            Archivo
            <input id="attachment-document-file" type="file" />
          </label>
          <label>
            Descripción
            <input id="attachment-document-description" type="text" placeholder="Ej. informe inicial, autorización firmada…" />
          </label>
          <label>
            Notas
            <textarea id="attachment-document-notes" rows="3" placeholder="Notas internas sobre este documento"></textarea>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar documento</button>
        </div>
      </form>

      <div class="documents-grid">
        ${renderDocumentBox("Información sobre el tratamiento de los datos (LOPD)", documentosLopd)}
        ${renderDocumentBox("Informes emitidos DRM", informesCentro)}
        ${renderDocumentBox("Informes externos", informesExternos)}
        ${renderDocumentBox("Otros documentos", otrosDocumentos)}
      </div>
    </section>
  `;
}

function renderPatientAdministrativeAttachmentSection(documentos, context = {}) {
  const documentosLopd = documentos.filter((documento) => documento.tipo.includes("LOPD"));
  const otrosDocumentos = documentos.filter((documento) => documento.tipo === "Otro documento");

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Documentos administrativos del paciente</h3>
          <p class="muted">LOPD y otros documentos de gestión. Los informes se guardan dentro de la historia clínica.</p>
        </div>
        <button type="button" class="primary-button" id="show-document-form">Adjuntar nuevo documento</button>
      </div>

      <form class="attachment-form" id="attachment-form" data-attachment-form data-patient-document="${context.pacienteId ?? ""}" data-client-document="${context.clienteId ?? ""}" hidden>
        <div class="form-grid">
          <label>
            Tipo de documento
            <select id="attachment-document-type">
              <option>Información sobre el tratamiento de los datos (LOPD)</option>
              <option>Otro documento</option>
            </select>
          </label>
          <label>
            Archivo
            <input id="attachment-document-file" type="file" />
          </label>
          <label>
            Descripción
            <input id="attachment-document-description" type="text" placeholder="Ej. autorización firmada, documento administrativo…" />
          </label>
          <label>
            Notas
            <textarea id="attachment-document-notes" rows="3" placeholder="Notas internas sobre este documento"></textarea>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar documento</button>
        </div>
      </form>

      <div class="documents-grid client-documents-grid">
        ${renderDocumentBox("Información sobre el tratamiento de los datos (LOPD)", documentosLopd)}
        ${renderDocumentBox("Otros documentos", otrosDocumentos)}
      </div>
    </section>
  `;
}

function renderClinicalAttachmentSection(documentos, context = {}) {
  const informesCentro = documentos.filter((documento) => documento.tipo === "Informe del centro");
  const informesExternos = documentos.filter((documento) => documento.tipo === "Informe externo");

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Informes clínicos del paciente</h3>
          <p class="muted">Pantalla dedicada a informes emitidos DRM e informes externos aportados al expediente clínico.</p>
        </div>
        <button type="button" class="primary-button" id="show-document-form">Adjuntar informe</button>
      </div>

      <form class="attachment-form" id="attachment-form" data-attachment-form data-patient-document="${context.pacienteId ?? ""}" data-client-document="${context.clienteId ?? ""}" hidden>
        <div class="form-grid">
          <label>
            Tipo de documento
            <select id="attachment-document-type">
              <option value="Informe del centro">Informes emitidos DRM</option>
              <option>Informe externo</option>
            </select>
          </label>
          <label>
            Archivo
            <input id="attachment-document-file" type="file" />
          </label>
          <label>
            Descripción
            <input id="attachment-document-description" type="text" placeholder="Ej. informe inicial, informe escolar externo…" />
          </label>
          <label>
            Notas
            <textarea id="attachment-document-notes" rows="3" placeholder="Notas clínicas internas sobre este informe"></textarea>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar informe</button>
        </div>
      </form>

      <div class="documents-grid client-documents-grid">
        ${renderDocumentBox("Informes emitidos DRM", informesCentro)}
        ${renderDocumentBox("Informes externos", informesExternos)}
      </div>
    </section>
  `;
}

function renderClientAttachmentSection(documentos, clientId) {
  const documentosLopd = documentos.filter((documento) => documento.tipo.includes("LOPD"));
  const otrosDocumentos = documentos.filter((documento) => !documento.tipo.includes("LOPD"));

  return `
    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Documentos del cliente</h3>
          <p class="muted">Aquí solo aparecen LOPD compartidas con sus pacientes y otros documentos administrativos del cliente.</p>
        </div>
        <button type="button" class="primary-button" id="show-document-form">Adjuntar nuevo documento</button>
      </div>

      <form class="attachment-form" id="attachment-form" data-attachment-form data-client-document="${clientId}" data-patient-document="" hidden>
        <div class="form-grid">
          <label>
            Tipo de documento
            <select id="attachment-document-type">
              <option>Información sobre el tratamiento de los datos (LOPD)</option>
              <option>Otro documento</option>
            </select>
          </label>
          <label>
            Archivo
            <input id="attachment-document-file" type="file" />
          </label>
          <label>
            Descripción
            <input id="attachment-document-description" type="text" placeholder="Ej. LOPD de un paciente, autorización, documento administrativo…" />
          </label>
          <label>
            Notas
            <textarea id="attachment-document-notes" rows="3" placeholder="Notas internas sobre este documento"></textarea>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar documento</button>
        </div>
      </form>

      <div class="documents-grid client-documents-grid">
        ${renderDocumentBox("Información sobre el tratamiento de los datos (LOPD)", documentosLopd)}
        ${renderDocumentBox("Otros documentos", otrosDocumentos)}
      </div>
    </section>
  `;
}

function getHistoriaClinica(pacienteId, servicioId = null) {
  const assignment = getPrimaryPatientServiceAssignment(pacienteId, servicioId);
  const resolvedServiceId = Number(servicioId) || assignment?.servicioId || null;
  let historia = data.historiasClinicas.find(
    (item) => item.pacienteId === Number(pacienteId) && (item.servicioId ?? resolvedServiceId) === resolvedServiceId,
  );

  if (!historia) {
    historia = {
      pacienteId: Number(pacienteId),
      servicioId: resolvedServiceId,
      anamnesis: {
        fecha: new Date().toISOString().slice(0, 10),
        demanda: "",
        antecedentes: "",
        evaluacionInicial: "",
        observaciones: "",
      },
      pruebas: [],
      objetivos: [],
    };
    data.historiasClinicas.push(historia);
  }

  if (!historia.servicioId) historia.servicioId = resolvedServiceId;

  if (!historia.anamnesis) {
    historia.anamnesis = {
      fecha: new Date().toISOString().slice(0, 10),
      demanda: "",
      antecedentes: "",
      evaluacionInicial: "",
      observaciones: "",
    };
  }
  if (!historia.anamnesis.fecha) {
    historia.anamnesis.fecha = historia.pruebas?.[0]?.fecha || new Date().toISOString().slice(0, 10);
  }
  if (!historia.pruebas) historia.pruebas = [];
  historia.pruebas.forEach((prueba) => {
    if (!prueba.archivos) prueba.archivos = [];
  });
  if (!historia.areasEvaluacion) historia.areasEvaluacion = [];
  if (!historia.objetivos) historia.objetivos = [];
  if (!historia.informesPlanificacion) historia.informesPlanificacion = [];
  if (!historia.informesEvaluacion) historia.informesEvaluacion = [];

  return historia;
}

function buildEvaluationReportText(historia, paciente, servicio, profesional) {
  const pruebas = historia.pruebas ?? [];
  const areasEvaluacion = historia.areasEvaluacion ?? [];
  const anamnesis = historia.anamnesis ?? {};
  const serviceName = servicio?.nombre || "Sin servicio asignado";
  const professionalName = getProfesionalNombre(profesional) || "Sin profesional asignado";
  const professionalLicense = profesional?.colegiacion || "Colegiación pendiente de registrar";
  const hasEvaluationAreas = areasEvaluacion.length > 0;
  const recommendations = areasEvaluacion.map((area) => area.recomendaciones).filter(Boolean);

  const lines = [
    `INFORME DE EVALUACIÓN - ${serviceName.toUpperCase()}`,
    "",
    `Paciente: ${getPacienteNombre(paciente) || "Sin paciente registrado"}`,
    `Fecha de nacimiento: ${paciente?.fechaNacimiento ? formatDate(paciente.fechaNacimiento) : "Sin fecha registrada"}`,
    `Edad: ${paciente?.fechaNacimiento ? formatAge(paciente.fechaNacimiento) : "Sin fecha registrada"}`,
    `Fecha de evaluación inicial: ${anamnesis.fecha ? formatDate(anamnesis.fecha) : "Sin fecha registrada"}`,
    `Fecha de emisión: ${formatDate(todayIso())}`,
    "",
    "1. Motivo de consulta",
    "",
    anamnesis.demanda || "Pendiente de completar motivo de consulta.",
    "",
    "2. Antecedentes relevantes",
    "",
    anamnesis.antecedentes || "Pendiente de completar antecedentes relevantes.",
    "",
    "3. Procedimiento de evaluación",
    "",
    pruebas.length
      ? pruebas.map((prueba) => `- ${prueba.nombre}, aplicada el ${formatDate(prueba.fecha)}.`).join("\n")
      : "No constan pruebas aplicadas registradas en esta historia clínica.",
    "",
    "4. Resultados obtenidos por áreas",
    "",
    hasEvaluationAreas
      ? areasEvaluacion
          .map(
            (area) =>
              `${area.titulo}\nResultados: ${area.resultados || "Pendiente de completar resultados de esta área."}\nInterpretación clínica: ${area.interpretacion || "Pendiente de completar interpretación clínica de esta área."}`,
          )
          .join("\n\n")
      : pruebas.length
      ? pruebas.map((prueba) => `- ${prueba.nombre}: ${prueba.resultado}. Interpretación clínica: ${prueba.interpretacion}`).join("\n")
      : "Pendiente de registrar resultados de pruebas.",
    "",
    "5. Síntesis de la evaluación inicial",
    "",
    anamnesis.evaluacionInicial || "Pendiente de completar la síntesis de evaluación inicial.",
    "",
    "6. Observaciones",
    "",
    anamnesis.observaciones || "Sin observaciones adicionales registradas.",
    "",
    "7. Recomendaciones",
    "",
    recommendations.length
      ? recommendations.map((recommendation) => `- ${recommendation}`).join("\n")
      : "Pendiente de completar recomendaciones generales derivadas de la evaluación.",
    "",
    "Firma profesional",
    professionalName,
    `Nº de colegiación: ${professionalLicense}`,
  ];

  return lines.join("\n");
}

function buildPlanningReportText(historia, paciente, servicio, profesional) {
  const generalObjectives = (historia.objetivos ?? []).filter((objetivo) => (objetivo.tipo ?? "General") === "General");
  const specificObjectives = (historia.objetivos ?? []).filter((objetivo) => objetivo.tipo === "Específico");
  const activeObjectives = (historia.objetivos ?? []).filter((objetivo) => objetivo.estado === "En curso");
  const pruebas = historia.pruebas ?? [];
  const anamnesis = historia.anamnesis ?? {};

  const lines = [
    "INFORME DE PLANIFICACIÓN DE INTERVENCIÓN",
    "",
    `Paciente: ${getPacienteNombre(paciente) || "Sin paciente registrado"}`,
    `Fecha de nacimiento: ${paciente?.fechaNacimiento ? formatDate(paciente.fechaNacimiento) : "Sin fecha registrada"}`,
    `Edad: ${paciente?.fechaNacimiento ? formatAge(paciente.fechaNacimiento) : "Sin fecha registrada"}`,
    `Servicio: ${servicio?.nombre || "Sin servicio asignado"}`,
    `Profesional responsable: ${getProfesionalNombre(profesional) || "Sin profesional asignado"}`,
    `Fecha de emisión: ${formatDate(todayIso())}`,
    "",
    "1. Motivo de consulta y evaluación inicial",
    anamnesis.demanda || "Pendiente de completar motivo de consulta.",
    "",
    "Antecedentes relevantes",
    anamnesis.antecedentes || "Pendiente de completar antecedentes relevantes.",
    "",
    "Síntesis de evaluación inicial",
    anamnesis.evaluacionInicial || "Pendiente de completar la síntesis de evaluación inicial.",
    "",
    "Pruebas aplicadas y resultados",
    pruebas.length
      ? pruebas.map((prueba) => `- ${prueba.nombre} (${formatDate(prueba.fecha)}): ${prueba.resultado}. ${prueba.interpretacion}`).join("\n")
      : "No constan pruebas aplicadas registradas en esta historia clínica.",
    "",
    "2. Objetivos generales",
    generalObjectives.length
      ? generalObjectives.map((objetivo) => `- ${objetivo.area}: ${objetivo.descripcion} [${objetivo.estado}]`).join("\n")
      : "No hay objetivos generales registrados.",
    "",
    "3. Objetivos específicos",
    specificObjectives.length
      ? specificObjectives.map((objetivo) => `- ${objetivo.area}: ${objetivo.descripcion} [${objetivo.estado}]`).join("\n")
      : "No hay objetivos específicos registrados.",
    "",
    "4. Planificación de la intervención",
    activeObjectives.length
      ? `La intervención se organizará priorizando los ${activeObjectives.length} objetivo${activeObjectives.length === 1 ? "" : "s"} actualmente en curso, ajustando la secuencia de trabajo según la evolución observada en sesión.`
      : "Pendiente de definir objetivos en curso para concretar la planificación.",
    "",
    "5. Seguimiento y revisión",
    "Se recomienda revisar la evolución del plan de intervención de forma periódica, actualizando los objetivos conseguidos, descartados o modificados según respuesta clínica y necesidades del paciente.",
    "",
    "Observaciones profesionales",
    anamnesis.observaciones || "Sin observaciones adicionales registradas.",
  ];

  return lines.join("\n");
}

function textToWordHtml(text, title = "Informe de planificación") {
  const escapedBlocks = escapeHtml(text)
    .split("\n\n")
    .map((block) => {
      const withBreaks = block.replace(/\n/g, "<br />");
      if (block === block.toUpperCase() && block.length < 80) return `<h1>${withBreaks}</h1>`;
      if (/^\d+\.\s/.test(block)) {
        const [heading, ...contentLines] = block.split("\n");
        const content = contentLines.join("<br />");
        return `<h2>${heading}</h2>${content ? `<p>${content}</p>` : ""}`;
      }
      return `<p>${withBreaks}</p>`;
    })
    .join("");

  return `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title)}</title>
        <style>
          body { font-family: Arial, sans-serif; color: #1f2a37; line-height: 1.45; }
          h1 { color: #0595b5; font-size: 22pt; margin-bottom: 24px; }
          h2 { color: #111827; font-size: 14pt; margin-top: 22px; border-bottom: 1px solid #d9e3ea; padding-bottom: 6px; }
          p { font-size: 11pt; margin: 8px 0; }
        </style>
      </head>
      <body>${escapedBlocks}</body>
    </html>
  `;
}

function downloadWordCompatibleDocument(filename, text, keepUrl = false) {
  const html = textToWordHtml(text, filename.replace(/\.doc$/i, ""));
  const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (!keepUrl) URL.revokeObjectURL(url);
  return url;
}

function isEvaluationAreaPendingResults(area) {
  const resultText = normalizeSearchText(area?.resultados || "");
  return !resultText || resultText.includes("pendiente") || resultText.includes("sin resultados");
}

function renderIssuedReportsList(title, informes = [], emptyText) {
  return `
    <div class="planning-report-list report-history-list issued-report-list">
      <div class="report-history-title">
        <div>
          <strong>${escapeHtml(title)}</strong>
          <small>Acceso rápido. También quedan archivados en “Informes emitidos DRM”.</small>
        </div>
        <span>${informes.length}</span>
      </div>
      ${
        informes.length
          ? informes
              .map(
                (informe) => `
                  <article class="issued-report-item">
                    <div class="issued-report-date">
                      <strong>${formatDate(informe.fecha)}</strong>
                      <span>Emitido</span>
                    </div>
                    <div>
                      <h5>${escapeHtml(informe.nombre)}</h5>
                      <small>${escapeHtml(informe.descripcion || "Validado y guardado en documentos clínicos")}</small>
                    </div>
                    ${informe.fileUrl ? `<a class="ghost-button small-action-button" href="${escapeAttribute(informe.fileUrl)}" download="${escapeAttribute(informe.nombre)}">Descargar</a>` : ""}
                  </article>
                `,
              )
              .join("")
          : `<div class="document-empty">${escapeHtml(emptyText)}</div>`
      }
    </div>
  `;
}

function renderEvaluationReportSection(historia, paciente, servicio, profesional, serviceKey, showEditor = false) {
  const reportText = buildEvaluationReportText(historia, paciente, servicio, profesional);
  const informes = historia.informesEvaluacion ?? [];
  const pruebasCount = historia.pruebas?.length ?? 0;
  const areasCount = historia.areasEvaluacion?.length ?? 0;
  const pendingAreas = (historia.areasEvaluacion ?? []).filter(isEvaluationAreaPendingResults);
  const anamnesisCompleta = Boolean(historia.anamnesis?.demanda || historia.anamnesis?.evaluacionInicial);
  const professionalName = getProfesionalNombre(profesional) || "Sin profesional asignado";

  return `
    <section class="planning-report-card evaluation-report-card">
      <div class="report-hero">
        <div>
          <p class="eyebrow">Emisión de documento clínico</p>
          <h4>Informe de evaluación</h4>
          <p>Genera un informe editable a partir de la anamnesis, las pruebas aplicadas y las áreas de interés evaluadas.</p>
        </div>
        <div class="report-hero-action">
          <button type="button" class="primary-button report-main-button" data-show-evaluation-report="${serviceKey}">
            ${showEditor ? "Actualizar vista previa" : "Generar informe de evaluación"}
          </button>
        </div>
      </div>

      <div class="report-readiness-grid">
        <div class="report-readiness-item ${anamnesisCompleta ? "ready" : "pending"}">
          <span>${anamnesisCompleta ? "✓" : "!"}</span>
          <div>
            <strong>Anamnesis</strong>
            <small>${anamnesisCompleta ? "Datos iniciales disponibles" : "Pendiente de completar"}</small>
          </div>
        </div>
        <div class="report-readiness-item ${pruebasCount ? "ready" : "pending"}">
          <span>${pruebasCount || "0"}</span>
          <div>
            <strong>Pruebas aplicadas</strong>
            <small>${pruebasCount === 1 ? "1 prueba registrada" : `${pruebasCount} pruebas registradas`}</small>
          </div>
        </div>
        <div class="report-readiness-item ${areasCount && !pendingAreas.length ? "ready" : "pending"}">
          <span>${pendingAreas.length ? "!" : areasCount || "0"}</span>
          <div>
            <strong>Áreas evaluadas</strong>
            <small>${
              pendingAreas.length
                ? `${pendingAreas.length} pendiente${pendingAreas.length === 1 ? "" : "s"} de completar resultados`
                : areasCount === 1
                  ? "1 área registrada"
                  : `${areasCount} áreas registradas`
            }</small>
          </div>
        </div>
        <div class="report-readiness-item ready">
          <span>✎</span>
          <div>
            <strong>Firma profesional</strong>
            <small>${escapeHtml(professionalName)}</small>
          </div>
        </div>
      </div>

      <div class="report-flow-strip">
        <span>1. Revisar datos</span>
        <span>2. Generar vista previa</span>
        <span>3. Validar y guardar Word</span>
      </div>

      <div class="report-guidance-card">
        Si hay que corregir algo, modifica primero los datos de evaluación en Compass y vuelve a generar el informe.
        Al validarlo, quedará guardado automáticamente en “Informes emitidos DRM” con la fecha de emisión.
      </div>
      ${
        pendingAreas.length
          ? `<div class="report-alert-card">
              <strong>Áreas con resultados pendientes</strong>
              <span>Antes de emitir el informe, revisa: ${pendingAreas.map((area) => escapeHtml(area.titulo)).join(", ")}.</span>
            </div>`
          : ""
      }
      ${
        showEditor
          ? `
            <form class="clinical-form nested-clinical-form planning-report-form report-preview-panel" data-evaluation-report-form="${serviceKey}">
              <div class="report-preview-header">
                <div>
                  <h4>Vista previa editable</h4>
                  <p class="muted">Puedes ajustar el texto final antes de validarlo y guardarlo como documento clínico.</p>
                </div>
                <span class="tag">Word editable</span>
              </div>
              <label class="form-grid-wide">
                <textarea name="reportContent" rows="18">${escapeHtml(reportText)}</textarea>
              </label>
              <div class="detail-actions report-save-actions">
                <button type="submit" class="primary-button">Validar y guardar Word</button>
                <button type="button" class="ghost-button" data-hide-evaluation-report="${serviceKey}">Cancelar</button>
              </div>
            </form>
          `
          : ""
      }
      ${renderIssuedReportsList("Informes de evaluación emitidos", informes, "Todavía no hay informes de evaluación emitidos.")}
    </section>
  `;
}

function renderPlanningReportSection(historia, paciente, servicio, profesional, serviceKey, showEditor = false) {
  const reportText = buildPlanningReportText(historia, paciente, servicio, profesional);
  const informes = historia.informesPlanificacion ?? [];
  const generalObjectives = (historia.objetivos ?? []).filter((objetivo) => (objetivo.tipo ?? "General") === "General");
  const specificObjectives = (historia.objetivos ?? []).filter((objetivo) => objetivo.tipo === "Específico");
  const activeObjectives = (historia.objetivos ?? []).filter((objetivo) => objetivo.estado === "En curso");
  const professionalName = getProfesionalNombre(profesional) || "Sin profesional asignado";

  return `
    <section class="planning-report-card evaluation-report-card">
      <div class="report-hero">
        <div>
          <p class="eyebrow">Emisión de documento clínico</p>
          <h4>Informe de planificación</h4>
          <p>Genera un documento a partir de los objetivos fijados con el paciente.</p>
        </div>
        <div class="report-hero-action">
          <button type="button" class="primary-button report-main-button" data-show-planning-report="${serviceKey}">
            ${showEditor ? "Actualizar vista previa" : "Generar informe de planificación"}
          </button>
        </div>
      </div>

      <div class="report-readiness-grid">
        <div class="report-readiness-item ${generalObjectives.length ? "ready" : "pending"}">
          <span>${generalObjectives.length || "0"}</span>
          <div>
            <strong>Objetivos generales</strong>
            <small>${generalObjectives.length === 1 ? "1 objetivo general" : `${generalObjectives.length} objetivos generales`}</small>
          </div>
        </div>
        <div class="report-readiness-item ${specificObjectives.length ? "ready" : "pending"}">
          <span>${specificObjectives.length || "0"}</span>
          <div>
            <strong>Objetivos específicos</strong>
            <small>${specificObjectives.length === 1 ? "1 objetivo específico" : `${specificObjectives.length} objetivos específicos`}</small>
          </div>
        </div>
        <div class="report-readiness-item ${activeObjectives.length ? "ready" : "pending"}">
          <span>${activeObjectives.length || "!"}</span>
          <div>
            <strong>Objetivos en curso</strong>
            <small>${activeObjectives.length ? `${activeObjectives.length} en curso` : "Pendiente de definir"}</small>
          </div>
        </div>
        <div class="report-readiness-item ready">
          <span>✎</span>
          <div>
            <strong>Firma profesional</strong>
            <small>${escapeHtml(professionalName)}</small>
          </div>
        </div>
      </div>

      <div class="report-flow-strip">
        <span>1. Revisar objetivos</span>
        <span>2. Generar vista previa</span>
        <span>3. Validar y guardar Word</span>
      </div>
      <div class="report-guidance-card">
        Si hay que cambiar algo, modifica los objetivos o la información clínica en Compass y vuelve a generar el documento final.
        Al validarlo, quedará guardado automáticamente en “Informes emitidos DRM” con la fecha de emisión. Cuando definamos el formato, podrá salir en Word o PDF.
      </div>
      ${
        showEditor
          ? `
            <form class="clinical-form nested-clinical-form planning-report-form report-preview-panel" data-planning-report-form="${serviceKey}">
              <div class="report-preview-header">
                <div>
                  <h4>Vista previa editable</h4>
                  <p class="muted">Puedes ajustar el texto final antes de validarlo y guardarlo como documento clínico.</p>
                </div>
                <span class="tag">Word editable</span>
              </div>
              <label class="form-grid-wide">
                <textarea name="reportContent" rows="18">${escapeHtml(reportText)}</textarea>
              </label>
              <div class="detail-actions report-save-actions">
                <button type="submit" class="primary-button">Validar y guardar Word</button>
                <button type="button" class="ghost-button" data-hide-planning-report="${serviceKey}">Cancelar</button>
              </div>
            </form>
          `
          : ""
      }
      ${renderIssuedReportsList("Informes de planificación emitidos", informes, "Todavía no hay informes de planificación emitidos.")}
    </section>
  `;
}

function getNextClinicalTestFileId() {
  return (
    Math.max(
      0,
      ...data.historiasClinicas.flatMap((historia) =>
        (historia.pruebas ?? []).flatMap((prueba) => (prueba.archivos ?? []).map((archivo) => archivo.id)),
      ),
    ) + 1
  );
}

function renderClinicalTestFiles(archivos = []) {
  return archivos.length
    ? `
      <div class="clinical-test-files">
        ${archivos
          .map(
            (archivo) => `
              <div class="clinical-test-file">
                <div>
                  <strong>${archivo.nombre}</strong>
                  <small>${archivo.descripcion || "Archivo asociado a la prueba"}</small>
                </div>
                ${renderDocumentFileActions(archivo, "prueba-archivo")}
              </div>
            `,
          )
          .join("")}
      </div>
    `
    : `<small class="muted">Sin archivos adjuntos.</small>`;
}

function renderClinicalTestEditForm(prueba, patientId, serviceId) {
  return `
    <form class="clinical-form nested-clinical-form clinical-test-edit-form" data-clinical-test-edit="${makePatientServiceKey(patientId, serviceId)}" data-test-id="${prueba.id}">
      <h4>Editar prueba aplicada</h4>
      <div class="form-grid">
        <label>
          Nombre de la prueba
          <input name="nombre" type="text" value="${escapeAttribute(prueba.nombre)}" />
        </label>
        <label>
          Fecha
          <input name="fecha" type="date" value="${escapeAttribute(prueba.fecha)}" />
        </label>
        <label class="form-grid-wide">
          Resultado / puntuación
          <textarea name="resultado" rows="3">${prueba.resultado}</textarea>
        </label>
        <label class="form-grid-wide">
          Interpretación
          <textarea name="interpretacion" rows="3">${prueba.interpretacion}</textarea>
        </label>
        <label class="form-grid-wide">
          Añadir archivo nuevo
          <input name="archivo" type="file" />
        </label>
        <label class="form-grid-wide">
          Descripción del archivo
          <input name="archivoDescripcion" type="text" placeholder="Ej. hoja de registro, baremación, puntuaciones…" />
        </label>
      </div>
      <div class="detail-actions">
        <button type="submit" class="secondary-button">Guardar cambios</button>
        <button type="button" class="ghost-button" data-cancel-clinical-test-edit="${makePatientServiceKey(patientId, serviceId)}">Cancelar</button>
      </div>
    </form>
  `;
}

function renderClinicalTests(pruebas, patientId, serviceId, editingTestId = null) {
  return pruebas.length
    ? pruebas
        .map(
          (prueba) => `
            <article class="clinical-test-item">
              <div class="clinical-test-date">
                <strong>${formatDate(prueba.fecha)}</strong>
                <span>Prueba</span>
              </div>
              <div>
                <h4>${prueba.nombre}</h4>
                <p>${prueba.resultado}</p>
                <small>${prueba.interpretacion}</small>
                ${renderClinicalTestFiles(prueba.archivos)}
              </div>
              <div class="item-actions">
                <button type="button" class="ghost-button small-action-button" data-edit-clinical-test="${prueba.id}" data-edit-clinical-test-patient="${makePatientServiceKey(patientId, serviceId)}">Editar</button>
                <button type="button" class="danger-button small-danger-button" data-delete-type="prueba" data-delete-id="${prueba.id}">Eliminar</button>
              </div>
              ${Number(editingTestId) === prueba.id ? renderClinicalTestEditForm(prueba, patientId, serviceId) : ""}
            </article>
          `,
        )
        .join("")
    : `<div class="document-empty">Todavía no hay pruebas aplicadas registradas.</div>`;
}

function renderEvaluationAreaEditForm(area, patientServiceKey) {
  return `
    <form class="clinical-form nested-clinical-form clinical-test-edit-form" data-evaluation-area-edit="${patientServiceKey}" data-area-id="${area.id}">
      <h4>Editar área de evaluación</h4>
      <div class="form-grid">
        <label>
          Área de interés
          <input name="titulo" type="text" value="${escapeAttribute(area.titulo)}" />
        </label>
        <label class="form-grid-wide">
          Resultados obtenidos
          <textarea name="resultados" rows="4">${escapeHtml(area.resultados)}</textarea>
        </label>
        <label class="form-grid-wide">
          Interpretación clínica
          <textarea name="interpretacion" rows="4">${escapeHtml(area.interpretacion)}</textarea>
        </label>
        <label class="form-grid-wide">
          Orientaciones / recomendaciones
          <textarea name="recomendaciones" rows="3">${escapeHtml(area.recomendaciones)}</textarea>
        </label>
      </div>
      <div class="detail-actions">
        <button type="submit" class="secondary-button">Guardar cambios</button>
        <button type="button" class="ghost-button" data-cancel-evaluation-area-edit="${patientServiceKey}">Cancelar</button>
      </div>
    </form>
  `;
}

function renderEvaluationAreas(historia, patientServiceKey, editingAreaId = null) {
  const areas = historia.areasEvaluacion ?? [];

  return areas.length
    ? `
      <div class="clinical-test-list evaluation-area-list">
        ${areas
          .map((area) => {
            const pendingResults = isEvaluationAreaPendingResults(area);
            return `
              <article class="clinical-test-item evaluation-area-item">
                <div class="clinical-test-date">
                  <strong>Área</strong>
                  <span>${formatDate(area.fecha || todayIso())}</span>
                </div>
                <div>
                  <div class="evaluation-area-title-row">
                    <h4>${escapeHtml(area.titulo)}</h4>
                    ${pendingResults ? `<span class="tag warning">Resultados pendientes</span>` : ""}
                  </div>
                  ${
                    pendingResults
                      ? `<div class="area-pending-alert">Faltan los resultados de esta área. Completa este campo antes de emitir el informe final.</div>`
                      : ""
                  }
                  <p>${escapeHtml(area.resultados || "Sin resultados registrados.")}</p>
                  <small>${escapeHtml(area.interpretacion || "Sin interpretación registrada.")}</small>
                  ${area.recomendaciones ? `<small>${escapeHtml(area.recomendaciones)}</small>` : ""}
                </div>
                <div class="item-actions">
                  <button type="button" class="ghost-button small-action-button" data-edit-evaluation-area="${area.id}" data-edit-evaluation-area-patient="${patientServiceKey}">Editar</button>
                  <button type="button" class="danger-button small-danger-button" data-delete-type="area-evaluacion" data-delete-id="${area.id}">Eliminar</button>
                </div>
                ${Number(editingAreaId) === area.id ? renderEvaluationAreaEditForm(area, patientServiceKey) : ""}
              </article>
            `;
          })
          .join("")}
      </div>
    `
    : `<div class="document-empty">Todavía no hay áreas de interés registradas para ordenar los resultados.</div>`;
}

function addAreaSuggestion(suggestions, title, reason) {
  if (suggestions.some((suggestion) => normalizeSearchText(suggestion.title) === normalizeSearchText(title))) return;
  suggestions.push({ title, reason });
}

function getSuggestedEvaluationAreas(historia, serviceName) {
  const serviceText = normalizeSearchText(serviceName);
  const anamnesisText = normalizeSearchText(
    [
      historia.anamnesis?.demanda,
      historia.anamnesis?.antecedentes,
      historia.anamnesis?.evaluacionInicial,
      historia.anamnesis?.observaciones,
    ]
      .filter(Boolean)
      .join(" "),
  );
  const suggestions = [];

  if (anamnesisText.includes("voz") || anamnesisText.includes("disfon") || anamnesisText.includes("afonia") || anamnesisText.includes("ronquera")) {
    addAreaSuggestion(suggestions, "Voz", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Cualidad vocal", "Útil para ordenar intensidad, timbre, tono, fatiga vocal o ronquera.");
    addAreaSuggestion(suggestions, "Respiración y coordinación fono-respiratoria", "Relacionado con el uso de la voz y el soporte respiratorio.");
    addAreaSuggestion(suggestions, "Higiene vocal", "Permite recoger hábitos, pautas y factores de riesgo vocal.");
  }

  if (
    anamnesisText.includes("lectura") ||
    anamnesisText.includes("leer") ||
    anamnesisText.includes("dislexia") ||
    anamnesisText.includes("comprension lectora")
  ) {
    addAreaSuggestion(suggestions, "Lectura", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Decodificación lectora", "Ayuda a ordenar precisión, errores y ruta de lectura.");
    addAreaSuggestion(suggestions, "Fluidez lectora", "Útil para velocidad, ritmo y automatización.");
    addAreaSuggestion(suggestions, "Comprensión lectora", "Permite separar comprensión de mecánica lectora.");
    addAreaSuggestion(suggestions, "Conciencia fonológica", "Área frecuentemente relacionada con dificultades lectoras.");
  }

  if (
    anamnesisText.includes("escritura") ||
    anamnesisText.includes("escribir") ||
    anamnesisText.includes("ortografia") ||
    anamnesisText.includes("grafia")
  ) {
    addAreaSuggestion(suggestions, "Escritura", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Ortografía", "Útil para ordenar errores ortográficos y reglas.");
    addAreaSuggestion(suggestions, "Expresión escrita", "Permite recoger organización, coherencia y producción escrita.");
  }

  if (
    anamnesisText.includes("habla") ||
    anamnesisText.includes("articul") ||
    anamnesisText.includes("fonema") ||
    anamnesisText.includes("pronuncia") ||
    anamnesisText.includes("inteligibilidad")
  ) {
    addAreaSuggestion(suggestions, "Habla y articulación", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Procesos fonológicos", "Útil si aparecen sustituciones, omisiones o simplificaciones.");
    addAreaSuggestion(suggestions, "Inteligibilidad", "Permite valorar cuánto se comprende el habla en contexto.");
  }

  if (
    anamnesisText.includes("lenguaje") ||
    anamnesisText.includes("vocabulario") ||
    anamnesisText.includes("frases") ||
    anamnesisText.includes("comprension oral") ||
    anamnesisText.includes("expresion oral")
  ) {
    addAreaSuggestion(suggestions, "Lenguaje oral", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Comprensión oral", "Permite separar lo que comprende de lo que expresa.");
    addAreaSuggestion(suggestions, "Expresión oral", "Útil para vocabulario, estructura de frase y discurso.");
    addAreaSuggestion(suggestions, "Morfosintaxis", "Área relevante cuando hay dificultades en frases o estructuras.");
  }

  if (
    anamnesisText.includes("deglucion") ||
    anamnesisText.includes("tragar") ||
    anamnesisText.includes("mastic") ||
    anamnesisText.includes("respiracion oral") ||
    anamnesisText.includes("frenillo")
  ) {
    addAreaSuggestion(suggestions, "Funciones orofaciales", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Deglución", "Útil si hay dificultades al tragar o patrón alterado.");
    addAreaSuggestion(suggestions, "Masticación", "Permite ordenar información sobre alimentación y funcionalidad oral.");
    addAreaSuggestion(suggestions, "Respiración oral y postura lingual", "Área relevante cuando aparece respiración oral, lengua o frenillo.");
  }

  if (
    anamnesisText.includes("atencion") ||
    anamnesisText.includes("impuls") ||
    anamnesisText.includes("conducta") ||
    anamnesisText.includes("rabieta") ||
    anamnesisText.includes("emocion") ||
    anamnesisText.includes("ansiedad")
  ) {
    addAreaSuggestion(suggestions, "Regulación emocional", "Detectado en el motivo de consulta o anamnesis.");
    addAreaSuggestion(suggestions, "Conducta", "Útil para ordenar respuestas, límites y dificultades observadas.");
    addAreaSuggestion(suggestions, "Atención y funciones ejecutivas", "Área relacionada con atención, impulsividad y planificación.");
    addAreaSuggestion(suggestions, "Contexto familiar y escolar", "Permite recoger impacto en casa y colegio.");
  }

  if (suggestions.length) return suggestions;

  if (serviceText.includes("logopedia")) {
    return [
      { title: "Lenguaje oral", reason: "Propuesta general de logopedia; completa la anamnesis para afinarla más." },
      { title: "Habla y articulación", reason: "Propuesta general de logopedia; completa la anamnesis para afinarla más." },
      { title: "Lectoescritura", reason: "Propuesta general de logopedia; completa la anamnesis para afinarla más." },
      { title: "Funciones orofaciales", reason: "Propuesta general de logopedia; completa la anamnesis para afinarla más." },
    ];
  }
  if (serviceText.includes("psicolog")) {
    return [
      { title: "Área emocional", reason: "Propuesta general de psicología; completa la anamnesis para afinarla más." },
      { title: "Conducta", reason: "Propuesta general de psicología; completa la anamnesis para afinarla más." },
      { title: "Relaciones familiares", reason: "Propuesta general de psicología; completa la anamnesis para afinarla más." },
      { title: "Atención y funciones ejecutivas", reason: "Propuesta general de psicología; completa la anamnesis para afinarla más." },
    ];
  }
  if (serviceText.includes("fisio")) {
    return [
      { title: "Movilidad", reason: "Propuesta general de fisioterapia; completa la anamnesis para afinarla más." },
      { title: "Control postural", reason: "Propuesta general de fisioterapia; completa la anamnesis para afinarla más." },
      { title: "Coordinación", reason: "Propuesta general de fisioterapia; completa la anamnesis para afinarla más." },
      { title: "Dolor y funcionalidad", reason: "Propuesta general de fisioterapia; completa la anamnesis para afinarla más." },
    ];
  }
  if (serviceText.includes("ocupacional")) {
    return [
      { title: "Autonomía en actividades diarias", reason: "Propuesta general de terapia ocupacional; completa la anamnesis para afinarla más." },
      { title: "Procesamiento sensorial", reason: "Propuesta general de terapia ocupacional; completa la anamnesis para afinarla más." },
      { title: "Motricidad fina", reason: "Propuesta general de terapia ocupacional; completa la anamnesis para afinarla más." },
      { title: "Participación escolar", reason: "Propuesta general de terapia ocupacional; completa la anamnesis para afinarla más." },
    ];
  }

  return [
    { title: "Área clínica principal", reason: "No hay suficiente información específica en la anamnesis." },
    { title: "Funcionamiento actual", reason: "No hay suficiente información específica en la anamnesis." },
    { title: "Necesidades detectadas", reason: "No hay suficiente información específica en la anamnesis." },
    { title: "Recomendaciones", reason: "No hay suficiente información específica en la anamnesis." },
  ];
}

function renderEvaluationAreaSuggestionPanel(historia, patientServiceKey, serviceName) {
  const existing = new Set((historia.areasEvaluacion ?? []).map((area) => normalizeSearchText(area.titulo)));
  const suggestions = getSuggestedEvaluationAreas(historia, serviceName).filter((suggestion) => !existing.has(normalizeSearchText(suggestion.title)));

  return `
    <form class="ai-objective-panel evaluation-area-suggestion-panel" data-evaluation-area-suggestions="${patientServiceKey}">
      <div class="section-title-row compact-title-row">
        <div>
          <h4>Propuestas de áreas según la anamnesis</h4>
          <p class="muted">Marca solo las áreas que quieras incorporar al informe. Nada se añade hasta que pulses guardar.</p>
        </div>
        <span class="tag warning">Selección manual</span>
      </div>
      ${
        suggestions.length
          ? `<div class="ai-objective-list">
              ${suggestions
                .map(
                  (suggestion, index) => `
                    <article class="ai-objective-item">
                      <label class="checkbox-row compact-checkbox-row">
                        <input name="incluir" type="checkbox" value="${index}" />
                        <span>${escapeHtml(suggestion.title)}</span>
                      </label>
                      <input name="titulo-${index}" type="hidden" value="${escapeAttribute(suggestion.title)}" />
                      <small>${escapeHtml(suggestion.reason)}</small>
                    </article>
                  `,
                )
                .join("")}
            </div>`
          : `<div class="document-empty">No hay nuevas áreas que sugerir: ya están incorporadas o falta más información en la anamnesis.</div>`
      }
      <div class="detail-actions">
        <button type="submit" class="secondary-button" ${suggestions.length ? "" : "disabled"}>Incorporar áreas seleccionadas</button>
        <button type="button" class="ghost-button" data-cancel-evaluation-area-suggestions="${patientServiceKey}">Cancelar</button>
      </div>
    </form>
  `;
}

function renderSessionVideos(videos = []) {
  return videos.length
    ? `
      <div class="session-video-list">
        ${videos
          .map(
            (video) => `
              <div class="session-video-item">
                <span>Vídeo</span>
                <strong>${video.nombre}</strong>
                <small>${video.descripcion}</small>
              </div>
            `,
          )
          .join("")}
      </div>
    `
    : "";
}

function renderObjectiveGroup(title, objectives) {
  return `
    <section class="objective-group">
      <div class="objective-group-header">
        <h5>${title}</h5>
        <span>${objectives.length}</span>
      </div>
      <div class="objective-list">
        ${
          objectives.length
            ? objectives
                .map(
                  (objetivo) => `
                    <article class="objective-item">
                      <div>
                        <strong>${objetivo.area}</strong>
                        <span>${objetivo.descripcion}</span>
                        ${objetivo.origenIA ? `<small>Propuesto por IA y revisado por profesional</small>` : ""}
                      </div>
                      <div class="item-actions">
                        <small>${objetivo.estado}</small>
                        <button type="button" class="ghost-button small-action-button" data-edit-objective="${objetivo.id}" data-edit-objective-patient="${makePatientServiceKey(objetivo.pacienteId ?? "", objetivo.servicioId ?? "")}">Editar</button>
                        <button type="button" class="danger-button small-danger-button" data-delete-type="objetivo" data-delete-id="${objetivo.id}">Eliminar</button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : `<div class="document-empty">No hay objetivos en este bloque.</div>`
        }
      </div>
    </section>
  `;
}

function renderObjectiveEditForm(objetivo, patientServiceKey) {
  return `
    <form class="clinical-form nested-clinical-form objective-edit-form" data-clinical-objective-edit="${patientServiceKey}" data-objective-id="${objetivo.id}">
      <h4>Editar objetivo</h4>
      <div class="form-grid">
        <label>
          Tipo de objetivo
          <select name="tipo">
            <option ${objetivo.tipo === "General" ? "selected" : ""}>General</option>
            <option ${objetivo.tipo === "Específico" ? "selected" : ""}>Específico</option>
          </select>
        </label>
        <label>
          Área
          <input name="area" type="text" value="${escapeAttribute(objetivo.area)}" />
        </label>
        <label>
          Estado
          <select name="estado">
            <option ${objetivo.estado === "En curso" ? "selected" : ""}>En curso</option>
            <option ${objetivo.estado === "Conseguido" ? "selected" : ""}>Conseguido</option>
            <option ${objetivo.estado === "Descartado" ? "selected" : ""}>Descartado</option>
          </select>
        </label>
        <label class="form-grid-wide">
          Objetivo
          <textarea name="descripcion" rows="3">${escapeHtml(objetivo.descripcion)}</textarea>
        </label>
      </div>
      <div class="detail-actions">
        <button type="submit" class="secondary-button">Guardar cambios</button>
        <button type="button" class="ghost-button" data-cancel-objective-edit="${patientServiceKey}">Cancelar</button>
      </div>
    </form>
  `;
}

function inferObjectiveSuggestions(historia, serviceName) {
  const serviceText = normalizeSearchText(serviceName);
  const evaluationText = normalizeSearchText(
    [
      historia.anamnesis?.demanda,
      historia.anamnesis?.antecedentes,
      historia.anamnesis?.evaluacionInicial,
      historia.anamnesis?.observaciones,
      ...(historia.pruebas ?? []).flatMap((prueba) => [prueba.nombre, prueba.resultado, prueba.interpretacion]),
    ]
      .filter(Boolean)
      .join(" "),
  );

  if (serviceText.includes("logopedia")) {
    const articulation = evaluationText.includes("fonema") || evaluationText.includes("articul") || evaluationText.includes("vibrante");
    return [
      {
        tipo: "General",
        area: articulation ? "Comunicación oral" : "Lenguaje y comunicación",
        descripcion: articulation
          ? "Mejorar la inteligibilidad del habla mediante la intervención en los procesos articulatorios alterados."
          : "Favorecer el desarrollo de las habilidades comunicativas y lingüísticas funcionales del paciente.",
      },
      {
        tipo: "Específico",
        area: articulation ? "Articulación" : "Expresión oral",
        descripcion: articulation
          ? "Adquirir una producción más precisa de los fonemas alterados en habla dirigida y progresivamente espontánea."
          : "Aumentar la precisión y la funcionalidad de la expresión oral en contextos clínicos y cotidianos.",
      },
      {
        tipo: "Específico",
        area: "Generalización",
        descripcion: "Generalizar los avances trabajados en sesión a situaciones comunicativas naturales y familiares.",
      },
    ];
  }

  if (serviceText.includes("psicolog")) {
    return [
      {
        tipo: "General",
        area: "Regulación emocional",
        descripcion: "Favorecer la identificación, comprensión y regulación de las respuestas emocionales en situaciones cotidianas.",
      },
      {
        tipo: "Específico",
        area: "Estrategias de afrontamiento",
        descripcion: "Aprender y aplicar estrategias de calma, anticipación y resolución de dificultades ajustadas a su edad.",
      },
      {
        tipo: "Específico",
        area: "Comunicación familiar",
        descripcion: "Mejorar la expresión de necesidades y malestar para facilitar la coordinación con la familia y el entorno.",
      },
    ];
  }

  if (serviceText.includes("fisio")) {
    return [
      {
        tipo: "General",
        area: "Funcionalidad motora",
        descripcion: "Mejorar la funcionalidad motora y la autonomía en las actividades relevantes para el paciente.",
      },
      {
        tipo: "Específico",
        area: "Control postural",
        descripcion: "Aumentar el control postural y la estabilidad durante las actividades terapéuticas y cotidianas.",
      },
      {
        tipo: "Específico",
        area: "Coordinación",
        descripcion: "Mejorar la coordinación y la calidad del movimiento en tareas funcionales progresivamente complejas.",
      },
    ];
  }

  if (serviceText.includes("ocupacional")) {
    return [
      {
        tipo: "General",
        area: "Autonomía funcional",
        descripcion: "Favorecer la participación y autonomía del paciente en actividades significativas de su vida diaria.",
      },
      {
        tipo: "Específico",
        area: "Procesamiento sensorial",
        descripcion: "Identificar y trabajar las respuestas sensoriales que interfieren en el desempeño funcional.",
      },
      {
        tipo: "Específico",
        area: "Actividades de la vida diaria",
        descripcion: "Entrenar habilidades necesarias para mejorar el desempeño en rutinas personales, escolares o familiares.",
      },
    ];
  }

  return [
    {
      tipo: "General",
      area: "Intervención clínica",
      descripcion: "Mejorar el funcionamiento global del paciente en las áreas detectadas durante la evaluación inicial.",
    },
    {
      tipo: "Específico",
      area: "Necesidades detectadas",
      descripcion: "Trabajar de forma progresiva las dificultades observadas en la evaluación y en las pruebas aplicadas.",
    },
  ];
}

function renderAiObjectiveProposalPanel(historia, serviceName, patientServiceKey) {
  const suggestions = inferObjectiveSuggestions(historia, serviceName);

  return `
    <form class="ai-objective-panel" data-ai-objective-proposals="${patientServiceKey}">
      <div class="section-title-row compact-title-row">
        <div>
          <h4>Propuesta de objetivos con IA</h4>
          <p class="muted">Revisa y modifica antes de incorporar. Al guardar, entrarán directamente como objetivos “En curso”.</p>
        </div>
        <span class="tag warning">Revisión profesional obligatoria</span>
      </div>
      <div class="ai-objective-list">
        ${suggestions
          .map(
            (suggestion, index) => `
              <article class="ai-objective-item">
                <label class="checkbox-row compact-checkbox-row">
                  <input name="incluir" type="checkbox" value="${index}" checked />
                  <span>Incorporar este objetivo</span>
                </label>
                <div class="form-grid compact-form-grid">
                  <label>
                    Tipo
                    <select name="tipo-${index}">
                      <option ${suggestion.tipo === "General" ? "selected" : ""}>General</option>
                      <option ${suggestion.tipo === "Específico" ? "selected" : ""}>Específico</option>
                    </select>
                  </label>
                  <label>
                    Área
                    <input name="area-${index}" type="text" value="${escapeAttribute(suggestion.area)}" />
                  </label>
                  <label class="form-grid-wide">
                    Objetivo
                    <textarea name="descripcion-${index}" rows="3">${escapeHtml(suggestion.descripcion)}</textarea>
                  </label>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
      <div class="detail-actions">
        <button type="submit" class="secondary-button">Incorporar objetivos revisados</button>
        <button type="button" class="ghost-button" data-cancel-ai-objectives="${patientServiceKey}">Cancelar</button>
      </div>
    </form>
  `;
}

function renderClinicalHistorySection(paciente, sesiones, historia, options = {}) {
  const activeAssignment = getPrimaryPatientServiceAssignment(paciente.id, historia.servicioId);
  const serviceKey = makePatientServiceKey(paciente.id, activeAssignment?.servicioId);
  const serviceName = activeAssignment?.servicio?.nombre ?? paciente.especialidad ?? "Servicio";
  const professionalName = activeAssignment?.profesional ? getProfesionalNombre(activeAssignment.profesional) : "Sin profesional asignado";
  const objectives = historia.objetivos.map((objetivo) => ({
    ...objetivo,
    pacienteId: paciente.id,
    servicioId: activeAssignment?.servicioId,
  }));
  const generalObjectives = objectives.filter((objetivo) => (objetivo.tipo ?? "General") === "General");
  const specificObjectives = objectives.filter((objetivo) => objetivo.tipo === "Específico");
  const editingObjective = objectives.find((objetivo) => objetivo.id === Number(options.editObjectiveId));
  const activeClinicalTab =
    options.activeClinicalTab ||
    (options.showAiObjectiveProposal || options.showPlanningReport || editingObjective
      ? "objectives"
      : options.showEvaluationReport
        ? "evaluation"
        : "evaluation");

  return `
    <section class="detail-section clinical-history-section">
      <div class="section-title-row">
        <div>
          <h3>Historia clínica · ${serviceName}</h3>
          <p class="muted">Profesional: ${professionalName}. Esta historia pertenece solo a este servicio.</p>
        </div>
        <span class="count-pill">${sesiones.length}</span>
      </div>

      <div class="clinical-tabs">
        <input class="clinical-tab-input" type="radio" name="clinical-tabs-${paciente.id}" id="clinical-tab-evaluation-${paciente.id}" ${activeClinicalTab === "evaluation" ? "checked" : ""} />
        <input class="clinical-tab-input" type="radio" name="clinical-tabs-${paciente.id}" id="clinical-tab-objectives-${paciente.id}" ${activeClinicalTab === "objectives" ? "checked" : ""} />
        <input class="clinical-tab-input" type="radio" name="clinical-tabs-${paciente.id}" id="clinical-tab-intervention-${paciente.id}" ${activeClinicalTab === "intervention" ? "checked" : ""} />

        <div class="clinical-tab-list" role="tablist" aria-label="Apartados de la historia clínica">
          <label class="clinical-tab-label" for="clinical-tab-evaluation-${paciente.id}">
            <strong>Evaluación</strong>
            <span>Anamnesis, valoración inicial y pruebas</span>
          </label>
          <label class="clinical-tab-label" for="clinical-tab-objectives-${paciente.id}">
            <strong>Objetivos</strong>
            <span>Plan de tratamiento y estado de cada objetivo</span>
          </label>
          <label class="clinical-tab-label" for="clinical-tab-intervention-${paciente.id}">
            <strong>Intervención y seguimiento</strong>
            <span>Sesiones, evolución y vídeos de seguimiento</span>
          </label>
        </div>

        <div class="clinical-tab-panels">
          <section class="clinical-tab-panel clinical-block" id="clinical-evaluation-block">
            <div class="clinical-block-heading">
              <p class="eyebrow">Historia clínica</p>
              <h3>Evaluación</h3>
              <p class="muted">Recoge la información inicial, la valoración y las pruebas aplicadas.</p>
            </div>

            <div class="clinical-grid">
              <div class="clinical-card">
                <div class="clinical-card-header">
                  <h4>Anamnesis</h4>
                  <p class="muted">Información inicial y contexto clínico.</p>
                </div>

                <form class="clinical-form" id="anamnesis-form" data-patient-history="${serviceKey}">
                  <label>
                    Fecha de anamnesis / evaluación inicial
                    <input id="anamnesis-date" type="date" value="${escapeAttribute(historia.anamnesis.fecha || "")}" />
                  </label>
                  <label>
                    Demanda inicial / motivo de consulta
                    <textarea id="anamnesis-demanda" rows="3" placeholder="Describe la demanda inicial o el motivo de consulta">${historia.anamnesis.demanda}</textarea>
                  </label>
                  <label>
                    Antecedentes relevantes
                    <textarea id="anamnesis-antecedentes" rows="3" placeholder="Antecedentes médicos, escolares, familiares o evolutivos relevantes">${historia.anamnesis.antecedentes}</textarea>
                  </label>
                  <label>
                    Evaluación inicial
                    <textarea id="anamnesis-evaluacion" rows="3" placeholder="Resumen de la valoración inicial">${historia.anamnesis.evaluacionInicial}</textarea>
                  </label>
                  <label>
                    Observaciones clínicas
                    <textarea id="anamnesis-observaciones" rows="3" placeholder="Observaciones internas de la clínica">${historia.anamnesis.observaciones}</textarea>
                  </label>
                  <div class="detail-actions">
                    <button type="submit" class="secondary-button">Guardar anamnesis</button>
                  </div>
                </form>
              </div>

              <div class="clinical-card">
                <div class="clinical-card-header compact-clinical-header">
                  <h4>Pruebas aplicadas y resultados</h4>
                  <p class="muted">Registra test, escalas, cuestionarios, valoraciones o pruebas específicas.</p>
                </div>

                <div class="clinical-test-list">
                  ${renderClinicalTests(historia.pruebas, paciente.id, activeAssignment?.servicioId, options.editTestId)}
                </div>

                <div class="detail-actions compact-demand-actions">
                  <button type="button" class="secondary-button" data-show-clinical-test-form="${serviceKey}">Añadir prueba aplicada</button>
                </div>

                <form class="clinical-form nested-clinical-form" id="clinical-test-form" data-patient-test="${serviceKey}" hidden>
                  <h4>Añadir prueba aplicada</h4>
                  <div class="form-grid">
                    <label>
                      Nombre de la prueba
                      <input id="test-name" type="text" placeholder="Ej. WISC, PROLEC-R, entrevista clínica, registro fonológico…" />
                    </label>
                    <label>
                      Fecha
                      <input id="test-date" type="date" />
                    </label>
                    <label class="form-grid-wide">
                      Resultado / puntuación
                      <textarea id="test-result" rows="3" placeholder="Resultado obtenido, puntuación, percentil o descripción clínica"></textarea>
                    </label>
                    <label class="form-grid-wide">
                      Interpretación
                      <textarea id="test-interpretation" rows="3" placeholder="Qué significa el resultado y cómo orienta el tratamiento"></textarea>
                    </label>
                    <label class="form-grid-wide">
                      Archivo asociado
                      <input id="test-file" type="file" />
                    </label>
                    <label class="form-grid-wide">
                      Descripción del archivo
                      <input id="test-file-description" type="text" placeholder="Ej. hoja de registro, puntuaciones, baremación…" />
                    </label>
                  </div>
                  <div class="detail-actions">
                    <button type="submit" class="secondary-button">Guardar prueba</button>
                    <button type="button" class="ghost-button" data-hide-clinical-test-form>Cancelar</button>
                  </div>
                </form>
              </div>
            </div>

            <div class="clinical-single-column">
              <div class="clinical-card">
                <div class="clinical-card-header compact-clinical-header">
                  <h4>Áreas de interés evaluadas</h4>
                  <p class="muted">Agrupa aquí los resultados por áreas clínicas para que el informe quede ordenado y útil.</p>
                </div>

                ${renderEvaluationAreas(historia, serviceKey, options.editEvaluationAreaId)}

                <div class="detail-actions compact-demand-actions">
                  <button type="button" class="secondary-button" data-show-evaluation-area-form="${serviceKey}">Añadir área de interés</button>
                  <button type="button" class="ghost-button" data-suggest-evaluation-areas="${serviceKey}">Sugerir áreas</button>
                </div>

                ${options.showEvaluationAreaSuggestions ? renderEvaluationAreaSuggestionPanel(historia, serviceKey, serviceName) : ""}

                ${
                  options.showEvaluationAreaForm
                    ? `<form class="clinical-form nested-clinical-form" id="evaluation-area-form" data-evaluation-area="${serviceKey}">
                        <h4>Añadir área de interés</h4>
                        <div class="form-grid">
                          <label>
                            Área de interés
                            <input name="titulo" type="text" placeholder="Ej. articulación, comprensión, regulación emocional…" />
                          </label>
                          <label class="form-grid-wide">
                            Resultados obtenidos
                            <textarea name="resultados" rows="4" placeholder="Describe los resultados observados en esta área"></textarea>
                          </label>
                          <label class="form-grid-wide">
                            Interpretación clínica
                            <textarea name="interpretacion" rows="4" placeholder="Qué significan esos resultados y cómo se interpretan clínicamente"></textarea>
                          </label>
                          <label class="form-grid-wide">
                            Orientaciones / recomendaciones
                            <textarea name="recomendaciones" rows="3" placeholder="Recomendaciones, necesidades detectadas o propuestas de intervención"></textarea>
                          </label>
                        </div>
                        <div class="detail-actions">
                          <button type="submit" class="secondary-button">Guardar área</button>
                          <button type="button" class="ghost-button" data-hide-evaluation-area-form="${serviceKey}">Cancelar</button>
                        </div>
                      </form>`
                    : ""
                }
              </div>
            </div>

            ${renderEvaluationReportSection(historia, paciente, activeAssignment?.servicio, activeAssignment?.profesional, serviceKey, options.showEvaluationReport)}
          </section>

          <section class="clinical-tab-panel clinical-block" id="clinical-objectives-block">
            <div class="clinical-block-heading">
              <p class="eyebrow">Historia clínica</p>
              <h3>Objetivos de tratamiento</h3>
              <p class="muted">Define qué se va a trabajar con el paciente y en qué estado está cada objetivo.</p>
            </div>

            <div class="clinical-single-column">
              <div class="clinical-card">
                <div class="clinical-card-header">
                  <h4>Objetivos de tratamiento</h4>
                  <p class="muted">Separa el marco general del tratamiento y los objetivos específicos que se van trabajando.</p>
                </div>
                <div class="detail-actions compact-demand-actions">
                  <button type="button" class="secondary-button" data-show-objective-form="${serviceKey}">Añadir nuevo objetivo</button>
                  <button type="button" class="primary-button" data-show-ai-objectives="${serviceKey}">Proponer objetivos con IA</button>
                </div>
                ${options.showAiObjectiveProposal ? renderAiObjectiveProposalPanel(historia, serviceName, serviceKey) : ""}
                <div class="objective-groups">
                  ${historia.objetivos.length ? `${renderObjectiveGroup("Objetivos generales", generalObjectives)}${renderObjectiveGroup("Objetivos específicos", specificObjectives)}` : `<div class="document-empty">Todavía no hay objetivos registrados.</div>`}
                </div>

                ${editingObjective ? renderObjectiveEditForm(editingObjective, serviceKey) : ""}

                ${renderPlanningReportSection(historia, paciente, activeAssignment?.servicio, activeAssignment?.profesional, serviceKey, options.showPlanningReport)}

                ${
                  options.showObjectiveForm
                    ? `<form class="clinical-form nested-clinical-form" id="clinical-objective-form" data-patient-objectives="${serviceKey}">
                        <h4>Añadir objetivo</h4>
                        <div class="form-grid">
                          <label>
                            Tipo de objetivo
                            <select id="objective-type">
                              <option>General</option>
                              <option>Específico</option>
                            </select>
                          </label>
                          <label>
                            Área
                            <input id="objective-area" type="text" placeholder="Ej. lenguaje, regulación emocional, movilidad…" />
                          </label>
                          <label>
                            Estado
                            <select id="objective-status">
                              <option>En curso</option>
                              <option>Conseguido</option>
                              <option>Descartado</option>
                            </select>
                          </label>
                          <label class="form-grid-wide">
                            Objetivo
                            <textarea id="objective-description" rows="3" placeholder="Describe el objetivo que se va a trabajar"></textarea>
                          </label>
                        </div>
                        <div class="detail-actions">
                          <button type="submit" class="secondary-button">Guardar objetivo</button>
                          <button type="button" class="ghost-button" data-hide-objective-form="${serviceKey}">Cancelar</button>
                        </div>
                      </form>`
                    : ""
                }
              </div>
            </div>
          </section>

          <section class="clinical-tab-panel clinical-block" id="clinical-intervention-block">
            <div class="clinical-block-heading">
              <p class="eyebrow">Historia clínica</p>
              <h3>Intervención y seguimiento</h3>
              <p class="muted">Registro de lo trabajado en cada sesión, evolución del tratamiento y vídeos de seguimiento.</p>
            </div>

            <div class="clinical-single-column">
              <div class="clinical-card sessions-clinical-card">
                <div class="clinical-card-header">
                  <h4>Seguimiento y sesiones</h4>
                  <p class="muted">Registro de lo trabajado en cada sesión y evolución del tratamiento.</p>
                </div>

                <form class="clinical-form nested-clinical-form" id="clinical-session-form" data-patient-session="${serviceKey}">
                  <div class="form-grid">
                    <label>
                      Fecha
                      <input id="session-date" type="date" />
                    </label>
                    <label>
                      Servicio
                      <input id="session-specialty" type="text" value="${escapeAttribute(serviceName)}" disabled />
                    </label>
                    <label>
                      Motivo / foco de la sesión
                      <input id="session-reason" type="text" placeholder="Ej. revisión, intervención, valoración…" />
                    </label>
                    <label class="form-grid-wide">
                      Qué se ha trabajado
                      <textarea id="session-treatment" rows="3" placeholder="Describe técnicas, actividades, ejercicios o intervención realizada"></textarea>
                    </label>
                    <label class="form-grid-wide">
                      Observaciones y próximos pasos
                      <textarea id="session-observations" rows="3" placeholder="Evolución, respuesta del paciente, tareas o pautas para la próxima sesión"></textarea>
                    </label>
                    <label>
                      Vídeo de seguimiento
                      <input id="session-video" type="file" accept="video/*" />
                    </label>
                    <label>
                      Descripción del vídeo
                      <input id="session-video-description" type="text" placeholder="Ej. marcha, articulación, ejercicio en camilla…" />
                    </label>
                  </div>
                  <div class="detail-actions">
                    <button type="submit" class="primary-button">Guardar sesión</button>
                  </div>
                </form>

                <div class="session-history-list">
                  ${
                    sesiones.length
                      ? sesiones
                          .map(
                            (sesion) => `
                              <article class="session-history-item">
                                <div class="session-history-date">
                                  <strong>${formatDate(sesion.fecha)}</strong>
                                  <span>${sesion.especialidad}</span>
                                </div>
                                <div>
                                  <h4>${sesion.motivo}</h4>
                                  <p>${sesion.tratamiento}</p>
                                  <small>${sesion.observaciones}</small>
                                  ${renderSessionVideos(sesion.videos)}
                                  <div class="item-actions">
                                    <button type="button" class="danger-button small-danger-button" data-delete-type="sesion" data-delete-id="${sesion.id}">Eliminar sesión</button>
                                  </div>
                                </div>
                              </article>
                            `,
                          )
                          .join("")
                      : `<div class="document-empty">Este paciente todavía no tiene sesiones registradas.</div>`
                  }
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  `;
}

function renderPatientDetailNav(paciente, activeSection = "resumen") {
  const cliente = getCliente(paciente.clienteId);
  const serviciosAsignados = getPacienteServiceAssignments(paciente.id);
  const serviciosClinicosPermitidos = getAccessiblePatientServiceAssignments(paciente.id);
  const permittedServiceIds = new Set(serviciosClinicosPermitidos.map((assignment) => assignment.servicioId));
  const sesiones = data.sesiones.filter((sesion) => sesion.pacienteId === paciente.id && permittedServiceIds.has(sesion.servicioId));
  const documentos = getPatientDocuments(paciente.id);
  const informesClinicos = documentos.filter((documento) => documento.tipo === "Informe del centro" || documento.tipo === "Informe externo");
  const pendingAlerts = serviciosAsignados.filter(serviceNeedsSchedulingAlert).length;
  const canOpenClinicalHistory = serviciosClinicosPermitidos.length > 0;

  const navItemClass = (section) => `patient-nav-item ${activeSection === section ? "active" : ""}`;

  return `
    <aside class="patient-detail-nav" aria-label="Navegación de la ficha del paciente">
      <a href="javascript:patientNavigation.openSummary(${paciente.id})" class="${navItemClass("resumen")}" data-patient-link="${paciente.id}">
        <span>Datos y gestión administrativa</span>
        <small>Ficha principal</small>
      </a>

      <a href="${canOpenClinicalHistory ? `javascript:patientNavigation.openHistory(${paciente.id})` : "#"}" class="${navItemClass("historia")} ${canOpenClinicalHistory ? "" : "disabled"}" ${canOpenClinicalHistory ? `data-patient-history-nav="${paciente.id}"` : ""}>
        <span>Historia clínica</span>
        <small>${canOpenClinicalHistory ? `${sesiones.length} sesión${sesiones.length === 1 ? "" : "es"}` : "sin permiso"}</small>
      </a>

      <a href="${canOpenClinicalHistory ? `javascript:patientNavigation.openReports(${paciente.id})` : "#"}" class="${navItemClass("informes")} ${canOpenClinicalHistory ? "" : "disabled"}" ${canOpenClinicalHistory ? `data-patient-reports="${paciente.id}"` : ""}>
        <span>Informes clínicos</span>
        <small>${canOpenClinicalHistory ? `${informesClinicos.length} informe${informesClinicos.length === 1 ? "" : "s"}` : "sin permiso"}</small>
      </a>

      <a href="javascript:patientNavigation.openSchedule(${paciente.id})" class="${navItemClass("agenda")}" data-patient-schedule="${paciente.id}">
        <span>Agenda y seguimiento</span>
        <small>${serviciosAsignados.length} servicio${serviciosAsignados.length === 1 ? "" : "s"} · ${pendingAlerts ? `${pendingAlerts} aviso${pendingAlerts === 1 ? "" : "s"}` : "sin avisos"}</small>
      </a>

      <a href="${cliente ? `javascript:patientNavigation.openClient(${cliente.id})` : "#"}" class="${navItemClass("cliente")} ${cliente ? "" : "disabled"}" data-client-link="${cliente?.id ?? ""}">
        <span>Cliente asociado</span>
        <small>${cliente ? getClienteNombre(cliente) : "Sin cliente"}</small>
      </a>
    </aside>
  `;
}

function openPatientClinicalHistory(patientId, options = {}) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const cliente = getCliente(paciente.clienteId);
  const clinica = getClinica(cliente?.clinicaId);
  const documentos = getPatientDocuments(paciente.id);
  const allAssignments = getPatientServiceAssignments(paciente.id);
  const assignments = allAssignments.filter((assignment) => userCanAccessClinicalService(assignment.servicioId));
  const requestedAssignment = assignments.find((item) => item.servicioId === Number(options.serviceId));
  const activeAssignment = requestedAssignment || assignments[0] || null;
  const activeServiceId = activeAssignment?.servicioId ?? null;
  const sesiones = data.sesiones.filter((sesion) => sesion.pacienteId === paciente.id && (activeServiceId ? sesion.servicioId === activeServiceId : true));
  const historia = getHistoriaClinica(paciente.id, activeServiceId);

  if (!assignments.length) {
    document.querySelector("#client-detail-content").innerHTML = `
      <header class="detail-header">
        <div>
          <p class="eyebrow">Historia clínica del centro</p>
          <h2 id="client-detail-title">${getPacienteNombre(paciente)}</h2>
          <div class="tag-row">
            <span class="tag warning">Sin permiso de historia clínica</span>
          </div>
        </div>
      </header>

      <div class="patient-detail-layout">
        ${renderPatientDetailNav(paciente, "historia")}
        <div class="patient-detail-main">
          <section class="detail-section warning-section">
            <h3>No tienes acceso a las historias clínicas de este paciente</h3>
            <p class="muted">Tu usuario no tiene permisos para consultar los historiales de los servicios asignados a este paciente.</p>
          </section>
        </div>
      </div>
    `;

    document.querySelector("#client-detail-modal").classList.add("active");
    document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    return;
  }

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Historia clínica del centro</p>
        <h2 id="client-detail-title">${getPacienteNombre(paciente)}</h2>
        <div class="tag-row">
          <span class="tag">${clinica?.nombre ?? "Sin clínica asociada"}</span>
          <span class="tag">${activeAssignment?.servicio?.nombre ?? paciente.especialidad}</span>
          <span class="tag">${activeAssignment?.profesional ? getProfesionalNombre(activeAssignment.profesional) : "Sin profesional"}</span>
          <span class="tag">${sesiones.length} sesión${sesiones.length === 1 ? "" : "es"}</span>
          <span class="tag">${historia.objetivos.length} objetivo${historia.objetivos.length === 1 ? "" : "s"}</span>
        </div>
      </div>
    </header>

    <div class="patient-detail-layout">
      ${renderPatientDetailNav(paciente, "historia")}
      <div class="patient-detail-main">
        <section class="detail-section service-history-switcher">
          <div class="section-title-row compact-title-row">
            <div>
              <h3>Historias por servicio</h3>
              <p class="muted">Elige qué historia clínica quieres consultar o completar.</p>
            </div>
          </div>
          <div class="service-history-tabs">
            ${
              assignments.length
                ? assignments
                    .map(
                      (assignment) => `
                        <button type="button" class="service-history-tab ${assignment.servicioId === activeServiceId ? "active" : ""}" data-clinical-history="${makePatientServiceKey(paciente.id, assignment.servicioId)}">
                          <strong>${assignment.servicio.nombre}</strong>
                          <span>${assignment.profesional ? getProfesionalNombre(assignment.profesional) : "Sin profesional asignado"}</span>
                        </button>
                      `,
                    )
                    .join("")
                : `<div class="document-empty">Añade primero un servicio al paciente para crear su historia clínica.</div>`
            }
          </div>
        </section>

        ${renderClinicalHistorySection(paciente, sesiones, historia, options)}
      </div>
    </div>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openPatientClinicalReports(patientId) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const cliente = getCliente(paciente.clienteId);
  const clinica = getClinica(cliente?.clinicaId);
  const documentos = getPatientDocuments(paciente.id);
  const assignments = getPatientServiceAssignments(paciente.id).filter((assignment) => userCanAccessClinicalService(assignment.servicioId));
  const informesClinicos = documentos.filter((documento) => documento.tipo === "Informe del centro" || documento.tipo === "Informe externo");

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Historia clínica del centro</p>
        <h2 id="client-detail-title">${getPacienteNombre(paciente)}</h2>
        <div class="tag-row">
          <span class="tag">${clinica?.nombre ?? "Sin clínica asociada"}</span>
          <span class="tag">${informesClinicos.length} informe${informesClinicos.length === 1 ? "" : "s"}</span>
          <span class="tag">Documentación clínica</span>
        </div>
      </div>
    </header>

    <div class="patient-detail-layout">
      ${renderPatientDetailNav(paciente, "informes")}
      <div class="patient-detail-main">
        ${
          assignments.length
            ? renderClinicalAttachmentSection(documentos, { pacienteId: paciente.id, clienteId: cliente?.id })
            : `<section class="detail-section warning-section">
                <h3>No tienes acceso a los informes clínicos de este paciente</h3>
                <p class="muted">Tu usuario no tiene permisos para consultar la documentación clínica de los servicios asignados a este paciente.</p>
              </section>`
        }
      </div>
    </div>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openPatientScheduleDetail(patientId) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const cliente = getCliente(paciente.clienteId);
  const serviciosAsignados = getPacienteServiceAssignments(paciente.id);
  const fixedSchedulesCount = serviciosAsignados.reduce(
    (total, assignment) => total + getFixedSchedulesForAssignment(paciente.id, assignment.servicioId).length,
    0,
  );
  const pendingAlerts = serviciosAsignados.filter(serviceNeedsSchedulingAlert).length;

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Agenda y seguimiento</p>
        <h2 id="client-detail-title">${getPacienteNombre(paciente)}</h2>
        <div class="tag-row">
          <span class="tag">${serviciosAsignados.length} servicio${serviciosAsignados.length === 1 ? "" : "s"}</span>
          <span class="tag">${fixedSchedulesCount} horario${fixedSchedulesCount === 1 ? "" : "s"} fijo${fixedSchedulesCount === 1 ? "" : "s"}</span>
          <span class="tag ${pendingAlerts ? "warning" : "success"}">${pendingAlerts ? `${pendingAlerts} pendiente${pendingAlerts === 1 ? "" : "s"} de citar` : "Sin avisos pendientes"}</span>
        </div>
      </div>
    </header>

    <div class="patient-detail-layout">
      ${renderPatientDetailNav(paciente, "agenda")}
      <div class="patient-detail-main">
        ${renderPatientServicesSection(paciente, cliente)}
      </div>
    </div>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openOtherContactDetail(contactId) {
  const contacto = getOtroContacto(Number(contactId));
  if (!contacto) return;

  const paciente = getPaciente(contacto.pacienteId);
  const cliente = getCliente(contacto.clienteId);
  const isIndependent = !paciente && !cliente;

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Otro contacto</p>
        <h2 id="client-detail-title">${contacto.nombre} ${contacto.apellidos}</h2>
        <div class="tag-row">
          <span class="tag">${contacto.relacion}</span>
          <span class="tag">${contacto.tipo}</span>
          ${isIndependent ? `<span class="tag success">Contacto independiente</span>` : ""}
        </div>
      </div>
      <button type="button" class="danger-button" data-delete-type="otro-contacto" data-delete-id="${contacto.id}">Eliminar contacto</button>
    </header>

    <section class="detail-section">
        <h3>Datos de contacto</h3>
        <div class="detail-fields">
          ${renderField("Nombre", `${contacto.nombre} ${contacto.apellidos}`)}
          ${renderField("Relación", contacto.relacion)}
          ${renderField("Tipo", contacto.tipo)}
          ${renderField("Email", contacto.email)}
          ${renderField("Teléfono", contacto.telefono)}
        </div>
        <p>${contacto.notas || "Sin notas registradas."}</p>
      </section>

    <div class="detail-grid">
      <section class="detail-section">
        <h3>Relaciones</h3>
        <div class="detail-fields">
          ${renderField("Paciente relacionado", paciente ? getPacienteNombre(paciente) : "Sin paciente")}
          ${renderField("Cliente relacionado", cliente ? getClienteNombre(cliente) : "Sin cliente")}
          ${isIndependent ? renderField("Uso", "Contacto laboral / agenda propia") : ""}
        </div>
        <div class="detail-actions">
          ${paciente ? `<button type="button" class="primary-button" data-patient-link="${paciente.id}">Ver paciente</button>` : ""}
          ${cliente ? `<button type="button" class="secondary-button" data-client-link="${cliente.id}">Ver cliente</button>` : ""}
        </div>
      </section>
    </div>

  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openClientDetail(clientId) {
  const cliente = getCliente(Number(clientId));
  if (!cliente) return;

  const pacientes = data.pacientes.filter((paciente) => paciente.clienteId === cliente.id);
  const facturas = data.facturas.filter((factura) => factura.clienteId === cliente.id);
  const patientIds = pacientes.map((paciente) => paciente.id);
  const clinica = getClinica(cliente.clinicaId);
  const documentos = data.documentos.filter((documento) => {
    const isSharedLopd = documento.tipo.includes("LOPD") && patientIds.includes(documento.pacienteId);
    const isClientLopd = documento.clienteId === cliente.id && !documento.pacienteId && documento.tipo.includes("LOPD");
    const isClientAdministrativeDocument = documento.clienteId === cliente.id && !documento.pacienteId && documento.tipo === "Otro documento";
    return isSharedLopd || isClientLopd || isClientAdministrativeDocument;
  });
  const facturaPendiente = facturas.filter((factura) => factura.estado === "Sin pagar").length;

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Ficha de cliente y paciente</p>
        <h2 id="client-detail-title">${getClienteNombre(cliente)}</h2>
        <div class="tag-row">
          <span class="tag">${pacientes.length} paciente${pacientes.length === 1 ? "" : "s"} asociado${pacientes.length === 1 ? "" : "s"}</span>
          <span class="tag">${clinica?.nombre ?? "Sin clínica asociada"}</span>
          <span class="tag ${cliente.lopd ? "success" : "warning"}">${cliente.lopd ? "Protección de datos OK" : "Protección de datos pendiente"}</span>
          <span class="tag ${facturaPendiente ? "danger" : "success"}">${facturaPendiente} factura${facturaPendiente === 1 ? "" : "s"} pendiente${facturaPendiente === 1 ? "" : "s"}</span>
        </div>
      </div>
    </header>

    <div class="client-profile-grid">
      <section class="client-data-stack">
        <div class="detail-section client-personal-section">
          <h3>Datos personales</h3>
          <form class="client-personal-form" data-client-details-form="${cliente.id}">
            <div class="form-grid compact-form-grid client-personal-grid">
              <label>
                Nombre
                <input name="nombre" type="text" value="${escapeAttribute(cliente.nombre)}" />
              </label>
              <label>
                Apellidos
                <input name="apellidos" type="text" value="${escapeAttribute(cliente.apellidos)}" />
              </label>
              <label>
                Empresa
                <input name="empresa" type="text" value="${escapeAttribute(cliente.empresa)}" />
              </label>
              <label>
                Email
                <input name="email" type="email" value="${escapeAttribute(cliente.email)}" />
              </label>
              <label>
                Teléfono
                <input name="telefono" type="tel" value="${escapeAttribute(cliente.telefono)}" />
              </label>
              <label>
                Dirección
                <input name="direccion" type="text" value="${escapeAttribute(cliente.direccion)}" />
              </label>
              <label>
                Ciudad
                <input name="ciudad" type="text" value="${escapeAttribute(cliente.ciudad)}" />
              </label>
              <label>
                Provincia
                <input name="provincia" type="text" value="${escapeAttribute(cliente.provincia)}" />
              </label>
              <label>
                Código postal
                <input name="codigoPostal" type="text" value="${escapeAttribute(cliente.codigoPostal)}" />
              </label>
              <label>
                País
                <input name="pais" type="text" value="${escapeAttribute(cliente.pais)}" />
              </label>
            </div>
            <div class="detail-actions">
              <button type="submit" class="secondary-button">Guardar datos del cliente</button>
            </div>
          </form>
          <div class="detail-fields single-detail-field compact-client-clinic-field">
            ${renderClinicSelector(cliente)}
          </div>
          ${
            cliente.facturacionIgualCliente
              ? `
                <div class="inline-billing-status">
                  <div>
                    <span class="tag success">Facturación igual que cliente</span>
                    <small>Se usarán los datos personales y dirección registrados arriba.</small>
                  </div>
                  <button type="button" class="secondary-button" data-edit-client-billing="${cliente.id}">Cambiar facturación</button>
                </div>
              `
              : ""
          }
        </div>

        ${
          cliente.facturacionIgualCliente
            ? ""
            : `
              <div class="detail-section compact-billing-section">
                <h3>Datos de facturación</h3>
                <form class="compact-billing-edit-form" data-client-billing-form="${cliente.id}">
                  <label class="checkbox-row">
                    <input name="facturacionIgualCliente" type="checkbox" />
                    <span>Usar los mismos datos del cliente</span>
                  </label>
                  <div class="form-grid compact-form-grid">
                    <label>
                      Nombre fiscal
                      <input name="nombreFiscal" type="text" value="${cliente.facturacion.nombreFiscal ?? ""}" />
                    </label>
                    <label>
                      NIF/CIF
                      <input name="nif" type="text" value="${cliente.facturacion.nif ?? ""}" />
                    </label>
                    <label>
                      Dirección fiscal
                      <input name="direccion" type="text" value="${cliente.facturacion.direccion ?? ""}" />
                    </label>
                    <label>
                      Ciudad
                      <input name="ciudad" type="text" value="${cliente.facturacion.ciudad ?? ""}" />
                    </label>
                    <label>
                      Provincia
                      <input name="provincia" type="text" value="${cliente.facturacion.provincia ?? ""}" />
                    </label>
                    <label>
                      Código postal
                      <input name="codigoPostal" type="text" value="${cliente.facturacion.codigoPostal ?? ""}" />
                    </label>
                  </div>
                  <div class="detail-actions">
                    <button type="submit" class="secondary-button">Guardar facturación</button>
                  </div>
                </form>
              </div>
            `
        }
      </section>

      <section class="detail-section associated-patients-panel">
        <div class="section-title-row compact-title-row">
          <div>
            <h3>Pacientes asociados</h3>
            <p class="muted">Listado independiente para clientes con muchos pacientes.</p>
          </div>
          <div class="mini-actions">
            <button type="button" class="secondary-button" data-add-patient-for-client="${cliente.id}">Añadir paciente asociado</button>
            <span class="count-pill">${pacientes.length}</span>
          </div>
        </div>
        <div class="patient-mini-list">
          ${
            pacientes.length
              ? pacientes
                  .map(
                    (paciente) => `
                      <article class="patient-mini-card clickable-card" role="button" tabindex="0" data-patient-link="${paciente.id}">
                        <strong>${getPacienteNombre(paciente)}</strong>
                        <span>${paciente.especialidad} · ${paciente.estado}</span>
                        <small>${paciente.motivo}</small>
                        <button type="button" class="link-button" data-patient-link="${paciente.id}">Ver ficha del paciente</button>
                      </article>
                    `,
                  )
                  .join("")
              : `<div class="document-empty">Este cliente todavía no tiene pacientes asociados.</div>`
          }
        </div>
      </section>
    </div>

    <section class="detail-section compact-client-notes-section" data-client-notes-section="${cliente.id}">
      <div class="compact-title-row">
        <div>
          <h3>Notas</h3>
          <p class="muted">Se guardan automáticamente al escribir.</p>
        </div>
        <span class="autosave-status" data-client-notes-status="${cliente.id}">Guardado</span>
      </div>
      <textarea class="notes-area compact-notes-area" name="notas" rows="3" data-client-notes-auto="${cliente.id}" placeholder="Notas administrativas internas del cliente">${cliente.notas}</textarea>
    </section>

    ${renderInvoicePreview(cliente.id)}

    ${renderClientAttachmentSection(documentos, cliente.id)}

    <section class="detail-section danger-zone">
      <div>
        <h3>Zona de eliminación</h3>
        <p class="muted">Acciones poco frecuentes. Mejor tenerlas apartadas para evitar clics accidentales.</p>
      </div>
      <button type="button" class="danger-button" data-delete-type="cliente" data-delete-id="${cliente.id}">Eliminar cliente</button>
    </section>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openClientInvoices(clientId, filters = {}) {
  const cliente = getCliente(Number(clientId));
  if (!cliente) return;

  const pacientes = data.pacientes.filter((paciente) => paciente.clienteId === cliente.id);
  const clientInvoices = sortInvoicesByDate(data.facturas.filter((factura) => factura.clienteId === cliente.id));
  const selectedDateFrom = filters.dateFrom || "";
  const selectedDateTo = filters.dateTo || "";
  const selectedPatientId = filters.patientId || "all";
  const selectedStatus = filters.status || "all";

  const filteredInvoices = clientInvoices.filter((factura) => {
    const invoiceDate = new Date(`${factura.fecha}T00:00:00`);
    const matchesDateFrom = !selectedDateFrom || invoiceDate >= new Date(`${selectedDateFrom}T00:00:00`);
    const matchesDateTo = !selectedDateTo || invoiceDate <= new Date(`${selectedDateTo}T23:59:59`);
    const matchesPatient = selectedPatientId === "all" || getInvoicePatientIds(factura).includes(Number(selectedPatientId));
    const matchesStatus = selectedStatus === "all" || factura.estado === selectedStatus;
    return matchesDateFrom && matchesDateTo && matchesPatient && matchesStatus;
  });

  const total = filteredInvoices.reduce((sum, factura) => sum + factura.total, 0);
  const pendingTotal = filteredInvoices
    .filter((factura) => factura.estado === "Sin pagar")
    .reduce((sum, factura) => sum + factura.total, 0);

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Facturación del cliente</p>
        <h2 id="client-detail-title">Facturas · ${getClienteNombre(cliente)}</h2>
        <div class="tag-row">
          <span class="tag">${filteredInvoices.length} factura${filteredInvoices.length === 1 ? "" : "s"}</span>
          <span class="tag">${formatCurrency(total)} total filtrado</span>
          <span class="tag ${pendingTotal ? "warning" : "success"}">${formatCurrency(pendingTotal)} pendiente</span>
        </div>
      </div>
    </header>

    <section class="relationship-card">
      <div>
        <span class="muted">Cliente</span>
        <strong>${getClienteNombre(cliente)}</strong>
        <small>Filtra por fecha, estado o paciente asociado.</small>
      </div>
      <button type="button" class="primary-button" data-client-link="${cliente.id}">Volver a ficha del cliente</button>
    </section>

    <section class="detail-section">
      <h3>Filtros</h3>
      <div class="filter-grid" data-invoice-filters="${cliente.id}">
        <label>
          Desde
          <input id="invoice-date-from-filter" type="date" value="${selectedDateFrom}" />
        </label>
        <label>
          Hasta
          <input id="invoice-date-to-filter" type="date" value="${selectedDateTo}" />
        </label>
        <label>
          Paciente
          <select id="invoice-patient-filter">
            <option value="all" ${selectedPatientId === "all" ? "selected" : ""}>Todos los pacientes</option>
            ${pacientes
              .map(
                (paciente) =>
                  `<option value="${paciente.id}" ${String(selectedPatientId) === String(paciente.id) ? "selected" : ""}>${getPacienteNombre(paciente)}</option>`,
              )
              .join("")}
          </select>
        </label>
        <label>
          Estado
          <select id="invoice-status-filter">
            <option value="all" ${selectedStatus === "all" ? "selected" : ""}>Todas</option>
            <option value="Sin pagar" ${selectedStatus === "Sin pagar" ? "selected" : ""}>No pagadas</option>
            <option value="Pagado" ${selectedStatus === "Pagado" ? "selected" : ""}>Pagadas</option>
          </select>
        </label>
      </div>
    </section>

    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Todas las facturas asociadas</h3>
          <p class="muted">Ejemplo: puedes elegir solo Lucía para excluir las facturas de Daniel.</p>
        </div>
      </div>
      ${renderInvoiceTable(filteredInvoices)}
    </section>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openClinicDetail(clinicId) {
  const clinica = getClinica(Number(clinicId));
  if (!clinica) return;

  const clinicBilling = clinica.facturacion ?? {};
  const clientes = data.clientes.filter((cliente) => cliente.clinicaId === clinica.id);
  const pacientes = data.pacientes.filter((paciente) => clientes.some((cliente) => cliente.id === paciente.clienteId));
  const servicios = data.servicios.filter((servicio) => servicio.clinicaId === clinica.id);
  const profesionales = data.profesionales.filter((profesional) => profesional.clinicaId === clinica.id);

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Ficha de centro / clínica</p>
        <h2 id="client-detail-title">${clinica.nombre}</h2>
        <div class="tag-row">
          <span class="tag">${clientes.length} cliente${clientes.length === 1 ? "" : "s"}</span>
          <span class="tag">${pacientes.length} paciente${pacientes.length === 1 ? "" : "s"}</span>
          <span class="tag">${servicios.length} servicio${servicios.length === 1 ? "" : "s"}</span>
          <span class="tag">${profesionales.length} profesional${profesionales.length === 1 ? "" : "es"}</span>
        </div>
      </div>
      <button type="button" class="danger-button" data-delete-type="clinica" data-delete-id="${clinica.id}">Eliminar centro</button>
    </header>

    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Datos del centro</h3>
          <p class="muted">Información básica editable de esta clínica.</p>
        </div>
      </div>

      <form data-clinic-form="${clinica.id}">
        <div class="form-grid">
          <label>
            Nombre del centro
            <input name="nombre" type="text" value="${escapeAttribute(clinica.nombre)}" placeholder="Nombre real de tu centro" />
          </label>
          <label>
            Teléfono
            <input name="telefono" type="tel" value="${escapeAttribute(clinica.telefono)}" placeholder="Teléfono del centro" />
          </label>
          <label>
            Dirección
            <input name="direccion" type="text" value="${escapeAttribute(clinica.direccion)}" placeholder="Dirección del centro" />
          </label>
          <label>
            Ciudad
            <input name="ciudad" type="text" value="${escapeAttribute(clinica.ciudad)}" placeholder="Ciudad" />
          </label>
        </div>

        <section class="nested-form-section compact-billing-section">
          <div class="section-title-row compact-title-row">
            <div>
              <h4>Datos de facturación del centro</h4>
              <p class="muted">Datos fiscales que se usarán para emitir documentos o facturas desde esta sede.</p>
            </div>
          </div>
          <div class="form-grid compact-form-grid">
            <label>
              Nombre fiscal
              <input name="billingName" type="text" value="${escapeAttribute(clinicBilling.nombreFiscal ?? clinica.nombre)}" placeholder="Nombre fiscal o razón social" />
            </label>
            <label>
              NIF/CIF
              <input name="billingTaxId" type="text" value="${escapeAttribute(clinicBilling.nif ?? "")}" placeholder="NIF/CIF" />
            </label>
            <label>
              Dirección fiscal
              <input name="billingAddress" type="text" value="${escapeAttribute(clinicBilling.direccionFiscal ?? clinica.direccion)}" placeholder="Dirección fiscal" />
            </label>
            <label>
              Ciudad fiscal
              <input name="billingCity" type="text" value="${escapeAttribute(clinicBilling.ciudadFiscal ?? clinica.ciudad)}" placeholder="Ciudad" />
            </label>
            <label>
              Código postal
              <input name="billingPostalCode" type="text" value="${escapeAttribute(clinicBilling.codigoPostal ?? "")}" placeholder="Código postal" />
            </label>
            <label>
              Provincia
              <input name="billingProvince" type="text" value="${escapeAttribute(clinicBilling.provincia ?? "")}" placeholder="Provincia" />
            </label>
          </div>
        </section>

        <div class="form-grid">
          <label class="checkbox-row compact-checkbox-row">
            <input name="billingSameAsCenter" type="checkbox" ${clinicBilling.igualCentro ? "checked" : ""} />
            <span>Usar los datos del centro como datos de facturación</span>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar datos del centro</button>
        </div>
      </form>
    </section>

    <section class="detail-section">
      ${renderClinicProfessionals(clinica.id)}
    </section>

    <section class="detail-section">
      ${renderClinicServices(clinica.id)}
    </section>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openPatientDetail(patientId, options = {}) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const cliente = getCliente(paciente.clienteId);
  const clinica = getPacienteClinica(paciente);
  const profesionalPrincipal = getPacienteProfesionalPrincipal(paciente);
  const serviciosAsignados = getPatientServiceAssignments(paciente.id);
  const serviceSummary = serviciosAsignados.length
    ? serviciosAsignados.map((assignment) => assignment.servicio.nombre).join(" · ")
    : "Sin servicios asignados";
  const teamSummary = serviciosAsignados
    .map((assignment) => assignment.profesional)
    .filter(Boolean)
    .map(getProfesionalNombre)
    .join(" · ");
  const sesiones = data.sesiones.filter((sesion) => sesion.pacienteId === paciente.id);
  const historia = getHistoriaClinica(paciente.id);
  const documentos = getPatientDocuments(paciente.id);
  const informesClinicos = documentos.filter((documento) => documento.tipo === "Informe del centro" || documento.tipo === "Informe externo");

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <h2 id="client-detail-title">${getPacienteNombre(paciente)}</h2>
        <div class="tag-row">
          <span class="tag">${serviciosAsignados.length} servicio${serviciosAsignados.length === 1 ? "" : "s"}</span>
          <span class="tag">${clinica?.nombre ?? "Sin clínica asociada"}</span>
          <span class="tag success">${paciente.estado}</span>
        </div>
      </div>
    </header>

    <div class="patient-detail-layout">
      ${renderPatientDetailNav(paciente, "resumen")}
      <div class="patient-detail-main">
        <section class="patient-admin-strip">
          <div>
            <span>Cliente</span>
            <strong>${getClienteNombre(cliente)}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>${cliente.email}</strong>
          </div>
          <div>
            <span>Teléfono</span>
            <strong>${cliente.telefono}</strong>
          </div>
          <div>
            <span>Clínica</span>
            <strong>${clinica?.nombre ?? "Sin clínica"}</strong>
          </div>
          <div>
            <span>Servicios</span>
            <strong>${serviceSummary}</strong>
          </div>
          <div>
            <span>Equipo</span>
            <strong>${teamSummary || (profesionalPrincipal ? getProfesionalNombre(profesionalPrincipal) : "Sin profesional asignado")}</strong>
          </div>
          <button type="button" class="secondary-button" data-client-link="${cliente.id}">Ver cliente</button>
        </section>

        <div class="patient-summary-grid">
          <section class="detail-section patient-personal-section">
            <h3>Datos del paciente</h3>
            <form class="patient-personal-form" data-patient-details-form="${paciente.id}">
              <div class="form-grid compact-form-grid patient-personal-grid">
                <label>
                  Nombre
                  <input name="nombre" type="text" value="${escapeAttribute(paciente.nombre)}" />
                </label>
                <label>
                  Apellidos
                  <input name="apellidos" type="text" value="${escapeAttribute(paciente.apellidos)}" />
                </label>
                <label>
                  Fecha nacimiento
                  <input name="fechaNacimiento" type="date" value="${escapeAttribute(paciente.fechaNacimiento)}" />
                </label>
                <div class="calculated-age-field">
                  <span>Edad automática</span>
                  <strong data-patient-age-output="${paciente.id}">${formatAge(paciente.fechaNacimiento)}</strong>
                </div>
                <label>
                  Estado
                  <select name="estado">
                    <option ${paciente.estado === "Activo" ? "selected" : ""}>Activo</option>
                    <option ${paciente.estado === "Revisión" ? "selected" : ""}>Revisión</option>
                    <option ${paciente.estado === "Alta" ? "selected" : ""}>Alta</option>
                    <option ${paciente.estado === "Pausado" ? "selected" : ""}>Pausado</option>
                  </select>
                </label>
                <label class="form-grid-wide patient-motive-field">
                  Motivo de consulta
                  <textarea name="motivo" rows="2">${paciente.motivo}</textarea>
                </label>
              </div>
              ${renderPrivacySelfSignatureWarning(paciente.fechaNacimiento, paciente.id)}
              <div class="detail-actions">
                <button type="submit" class="secondary-button">Guardar datos del paciente</button>
              </div>
            </form>
          </section>
        </div>

        ${renderPatientContactsSection(paciente, cliente, options.editContactId)}

        ${renderPatientAdministrativeAttachmentSection(documentos, { pacienteId: paciente.id, clienteId: cliente?.id })}

        <section class="detail-section danger-zone">
          <div>
            <h3>Zona de eliminación</h3>
            <p class="muted">Acción poco frecuente. La dejamos al final para evitar borrados accidentales.</p>
          </div>
          <button type="button" class="danger-button" data-delete-type="paciente" data-delete-id="${paciente.id}">Eliminar paciente</button>
        </section>
      </div>
    </div>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openProfessionalDetail(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional) return;

  const clinica = getClinica(profesional.clinicaId);
  const documentos = data.documentosProfesionales.filter((documento) => documento.profesionalId === profesional.id);
  const { contratos, diplomas, delitosSexuales, colegiacion, otros } = splitProfessionalDocuments(documentos);
  const missingItems = getProfessionalMissingItems(profesional);
  const appUser = data.usuariosApp.find((usuario) => usuario.profesionalId === profesional.id);
  const isPrimaryManagerProfile = appUser && isAdminUser(appUser);

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div class="professional-title-row">
        ${renderProfessionalPhoto(profesional)}
        <div>
          <p class="eyebrow">Ficha de profesional</p>
          <h2 id="client-detail-title">${getProfesionalNombre(profesional)}</h2>
          <div class="tag-row">
            <span class="tag">${profesional.puesto}</span>
            <span class="tag">${clinica?.nombre ?? "Sin clínica asociada"}</span>
            <span class="tag success">${profesional.estado}</span>
            <span class="tag">${documentos.length} documento${documentos.length === 1 ? "" : "s"}</span>
            ${renderProfessionalAlert(profesional)}
          </div>
        </div>
      </div>
      ${
        isPrimaryManagerProfile
          ? `<span class="tag success">Administradora principal</span>`
          : `<button type="button" class="danger-button" data-delete-type="profesional" data-delete-id="${profesional.id}">Eliminar profesional</button>`
      }
    </header>

    <section class="relationship-card">
      <div>
        <span class="muted">Centro asociado</span>
        <strong>${clinica?.nombre ?? "Sin clínica"}</strong>
        <small>${clinica?.direccion ?? ""} · ${clinica?.telefono ?? ""}</small>
      </div>
      <button type="button" class="primary-button" data-section-link="clinicas">Volver a sedes</button>
    </section>

    ${renderProfessionalPhotoSection(profesional)}

    ${
      missingItems.length
        ? `
          <section class="detail-section warning-section">
            <div class="section-title-row">
              <div>
                <h3>Alerta: expediente incompleto</h3>
                <p class="muted">Faltan datos o documentos importantes de este profesional.</p>
              </div>
              <span class="tag warning">${missingItems.length} pendiente${missingItems.length === 1 ? "" : "s"}</span>
            </div>
            <div class="missing-list">
              ${missingItems.map((item) => `<span>${item}</span>`).join("")}
            </div>
          </section>
        `
        : `
          <section class="detail-section success-section">
            <h3>Expediente completo</h3>
            <p class="muted">No se detectan datos obligatorios pendientes en esta ficha.</p>
          </section>
        `
    }

    <div class="detail-grid">
      <section class="detail-section">
        <h3>Datos personales</h3>
        <div class="detail-fields">
          ${renderField("Nombre", getProfesionalNombre(profesional))}
          ${renderField("Puesto", profesional.puesto)}
          ${renderField("Email", profesional.email)}
          ${renderField("Teléfono", profesional.telefono)}
          ${renderField("DNI/NIE", profesional.dni)}
          ${renderField("Fecha de alta", formatDate(profesional.fechaAlta))}
          ${renderField("Estado", profesional.estado)}
          ${renderField("Colegiación", profesional.colegiacion)}
          ${renderField("Acceso app", appUser ? `${appUser.usuario} · ${appUser.activo ? "activo" : "inactivo"}` : "Sin usuario creado")}
        </div>
      </section>

      <section class="detail-section">
        <h3>Notas internas</h3>
        <textarea class="notes-area" rows="8">${profesional.notas}</textarea>
        <div class="detail-actions">
          <button type="button" class="secondary-button">Guardar nota</button>
        </div>
      </section>
    </div>

    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Acceso y permisos de la aplicación</h3>
          <p class="muted">${
            isPrimaryManagerProfile
              ? "Tu cuenta mantiene acceso completo. Desde aquí puedes cambiar el usuario o la contraseña."
              : "Como gestora principal puedes decidir qué módulos puede ver y usar esta profesional."
          }</p>
        </div>
        <span class="tag ${appUser?.activo ? "success" : "warning"}">${appUser ? (appUser.activo ? "Usuario activo" : "Usuario inactivo") : "Sin acceso creado"}</span>
      </div>
      ${
        appUser
          ? `
            <form class="permissions-form" data-app-user-permissions="${appUser.id}">
              <div class="form-grid compact-form-grid">
                <label>
                  Usuario
                  <input name="usuario" type="text" value="${escapeAttribute(appUser.usuario)}" />
                </label>
                <label>
                  Nueva contraseña
                  <input name="password" type="password" placeholder="Dejar en blanco para no cambiar" autocomplete="new-password" />
                </label>
                ${
                  isPrimaryManagerProfile
                    ? `<label><span>Permisos</span><strong>Acceso completo como gestora principal</strong></label>`
                    : `
                      <label class="checkbox-row compact-checkbox-row">
                        <input name="activo" type="checkbox" ${appUser.activo ? "checked" : ""} />
                        <span>Usuario activo</span>
                      </label>
                    `
                }
              </div>
              ${isPrimaryManagerProfile ? "" : `<div class="permissions-panel">${renderPermissionCheckboxes(appUser.permisos ?? [], "permisos")}</div>`}
              <div class="detail-actions">
                <button type="submit" class="secondary-button">${isPrimaryManagerProfile ? "Guardar acceso" : "Guardar permisos"}</button>
              </div>
            </form>
          `
          : `
            <form class="permissions-form" data-create-app-user="${profesional.id}">
              <div class="form-grid compact-form-grid">
                <label>
                  Usuario
                  <input name="usuario" type="text" placeholder="Ej. ${normalizeSearchText(profesional.nombre)}.${normalizeSearchText(profesional.apellidos).split(" ")[0] || "usuario"}" autocomplete="off" />
                </label>
                <label>
                  Contraseña inicial
                  <input name="password" type="password" placeholder="Contraseña temporal" autocomplete="new-password" />
                </label>
              </div>
              <div class="permissions-panel">
                ${renderPermissionCheckboxes(getDefaultAppPermissionsForProfessional(profesional), "permisos")}
              </div>
              <div class="detail-actions">
                <button type="submit" class="secondary-button">Crear acceso y guardar permisos</button>
              </div>
            </form>
          `
      }
    </section>

    ${isPrimaryManagerProfile ? renderManagementTransferPanel(appUser) : ""}

    ${renderGoogleCalendarStatus(profesional)}

    ${renderProfessionalCalendar(profesional.id)}

    <section class="detail-section">
      <div class="section-title-row">
        <div>
          <h3>Documentación profesional</h3>
          <p class="muted">Contrato, documentación laboral, diplomas, certificado de delitos sexuales y colegiación.</p>
        </div>
        <button type="button" class="primary-button" id="show-professional-document-form">Adjuntar nuevo documento</button>
      </div>

      <form class="attachment-form" id="professional-document-form" data-professional-document="${profesional.id}" hidden>
        <div class="form-grid">
          <label>
            Tipo de documento
            <select id="professional-document-type">
              <option>Contrato de trabajo</option>
              <option>Documentación laboral</option>
              <option>Diplomas y formación</option>
              <option>Certificado de delitos sexuales</option>
              <option>Colegiación</option>
              <option>Otro documento</option>
            </select>
          </label>
          <label>
            Archivo
            <input id="professional-document-file" type="file" />
          </label>
          <label>
            Descripción
            <input id="professional-document-description" type="text" placeholder="Ej. contrato firmado, diploma, certificado…" />
          </label>
          <label>
            Notas
            <textarea id="professional-document-notes" rows="3" placeholder="Notas internas sobre este documento"></textarea>
          </label>
        </div>
        <div class="detail-actions">
          <button type="submit" class="secondary-button">Guardar documento</button>
        </div>
      </form>

      <div class="documents-grid">
        ${renderProfessionalDocumentBox("Contrato de trabajo", contratos)}
        ${renderProfessionalDocumentBox("Diplomas y formación", diplomas)}
        ${renderProfessionalDocumentBox("Certificado de delitos sexuales", delitosSexuales)}
        ${renderProfessionalDocumentBox("Colegiación", colegiacion)}
        ${renderProfessionalDocumentBox("Otros documentos laborales", otros)}
      </div>
    </section>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openPendingList(type) {
  if (type === "facturas-pendientes") {
    const pendingInvoices = data.facturas.filter((factura) => factura.estado === "Sin pagar");

    document.querySelector("#client-detail-content").innerHTML = `
      <header class="detail-header">
        <div>
          <p class="eyebrow">Administración</p>
          <h2 id="client-detail-title">Facturas pendientes</h2>
          <div class="tag-row">
            <span class="tag warning">${pendingInvoices.length} pendiente${pendingInvoices.length === 1 ? "" : "s"}</span>
            <span class="tag">${formatCurrency(pendingInvoices.reduce((total, factura) => total + factura.total, 0))} total</span>
          </div>
        </div>
      </header>

      <section class="detail-section">
        <div class="dashboard-list">
          ${
            pendingInvoices.length
              ? pendingInvoices
                  .map((factura) => {
                    const cliente = getCliente(factura.clienteId);
                    const paciente = getPaciente(factura.pacienteId);
                    return `
                      <button type="button" class="dashboard-list-item clickable-card" data-invoices-link="${factura.clienteId}">
                        <div>
                          <strong>${factura.numero} · ${formatCurrency(factura.total)}</strong>
                          <span>${getClienteNombre(cliente)} · ${getPacienteNombre(paciente)}</span>
                          <small>${formatDate(factura.fecha)} · Click para ver todas las facturas del cliente</small>
                        </div>
                        <b>Ver facturas</b>
                      </button>
                    `;
                  })
                  .join("")
              : `<div class="document-empty">No hay facturas pendientes.</div>`
          }
        </div>
      </section>
    `;
  }

  if (type === "lopd") {
    const pendingPatients = getLopdPendingPatients();

    document.querySelector("#client-detail-content").innerHTML = `
      <header class="detail-header">
        <div>
          <p class="eyebrow">Tareas pendientes</p>
          <h2 id="client-detail-title">Pacientes sin LOPD</h2>
          <div class="tag-row">
            <span class="tag warning">${pendingPatients.length} pendiente${pendingPatients.length === 1 ? "" : "s"}</span>
          </div>
        </div>
      </header>

      <section class="detail-section">
        <div class="dashboard-list">
          ${
            pendingPatients.length
              ? pendingPatients
                  .map((paciente) => {
                    const cliente = getCliente(paciente.clienteId);
                    const clinica = getClinica(cliente?.clinicaId);
                    return `
                      <button type="button" class="dashboard-list-item clickable-card" data-patient-link="${paciente.id}">
                        <div>
                          <strong>${getPacienteNombre(paciente)}</strong>
                          <span>${getClienteNombre(cliente)} · ${clinica?.nombre ?? "Sin clínica"}</span>
                          <small>Falta Información sobre el tratamiento de los datos (LOPD)</small>
                        </div>
                        <b>Abrir ficha</b>
                      </button>
                    `;
                  })
                  .join("")
              : `<div class="document-empty">No hay pacientes con LOPD pendiente.</div>`
          }
        </div>
      </section>
    `;
  }

  if (type === "profesionales") {
    const pendingProfessionals = getProfessionalsWithMissingData();

    document.querySelector("#client-detail-content").innerHTML = `
      <header class="detail-header">
        <div>
          <p class="eyebrow">Tareas pendientes</p>
          <h2 id="client-detail-title">Profesionales con expediente incompleto</h2>
          <div class="tag-row">
            <span class="tag warning">${pendingProfessionals.length} pendiente${pendingProfessionals.length === 1 ? "" : "s"}</span>
          </div>
        </div>
      </header>

      <section class="detail-section">
        <div class="dashboard-list">
          ${
            pendingProfessionals.length
              ? pendingProfessionals
                  .map(({ profesional, missing }) => {
                    const clinica = getClinica(profesional.clinicaId);
                    return `
                      <button type="button" class="dashboard-list-item clickable-card pending-detail-item" data-professional-link="${profesional.id}">
                        <div>
                          <strong>${getProfesionalNombre(profesional)}</strong>
                          <span>${profesional.puesto} · ${clinica?.nombre ?? "Sin clínica"}</span>
                          <div class="missing-list compact-missing-list">
                            ${missing.map((item) => `<span>${item}</span>`).join("")}
                          </div>
                        </div>
                        <b>Abrir ficha</b>
                      </button>
                    `;
                  })
                  .join("")
              : `<div class="document-empty">No hay profesionales con expediente incompleto.</div>`
          }
        </div>
      </section>
    `;
  }

  if (type === "pacientes-citar") {
    const patientsToSchedule = getPatientsToSchedule();

    document.querySelector("#client-detail-content").innerHTML = `
      <header class="detail-header">
        <div>
          <p class="eyebrow">Clínica</p>
          <h2 id="client-detail-title">Pacientes por revisar o citar</h2>
          <div class="tag-row">
            <span class="tag warning">${patientsToSchedule.length} paciente${patientsToSchedule.length === 1 ? "" : "s"}</span>
          </div>
        </div>
      </header>

      <section class="detail-section">
        <div class="dashboard-list">
          ${
            patientsToSchedule.length
              ? patientsToSchedule
                  .map((paciente) => {
                    const cliente = getCliente(paciente.clienteId);
                    const schedulingItems = getPatientSchedulingItems(paciente);
                    const alertNow = schedulingItems.some(serviceNeedsSchedulingAlert);
                    return `
                      <button type="button" class="dashboard-list-item clickable-card pending-detail-item" data-patient-link="${paciente.id}">
                        <div>
                          <strong>${getPacienteNombre(paciente)}</strong>
                          <span>${getClienteNombre(cliente)} · ${paciente.estado}</span>
                          <div class="missing-list compact-missing-list">
                            ${schedulingItems
                              .map((assignment) => {
                                const cita = getProgrammedAppointmentForPatient(paciente.id, assignment.servicioId);
                                const daysUntilReview = getDaysUntil(assignment.fechaProximaRevision);
                                const status =
                                  daysUntilReview === null
                                    ? "sin fecha"
                                    : daysUntilReview < 0
                                      ? `vencida ${Math.abs(daysUntilReview)}d`
                                      : `${daysUntilReview}d`;
                                return `<span>${assignment.servicio.nombre}: ${assignment.periodicidadFija ? "fijo" : "sin fijo"} · ${status} · ${cita ? "citada" : "sin cita"}</span>`;
                              })
                              .join("")}
                          </div>
                        </div>
                        <b>${alertNow ? "Avisar ahora" : "Abrir ficha"}</b>
                      </button>
                    `;
                  })
                  .join("")
              : `<div class="document-empty">No hay pacientes pendientes de revisión o citación.</div>`
          }
        </div>
      </section>
    `;
  }

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeClientDetail() {
  document.querySelector("#client-detail-modal").classList.remove("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderDocumentos(documentos = data.documentos) {
  document.querySelector("#documentos-list").innerHTML = documentos
    .map((documento) => {
      const paciente = getPaciente(documento.pacienteId);
      return `
        <article class="data-card">
          <strong>${documento.nombre}</strong>
          <span class="muted">${paciente?.nombre ?? ""} ${paciente?.apellidos ?? ""}</span>
          <div class="tag-row">
            <span class="tag">${documento.tipo}</span>
            <span class="tag">${formatDate(documento.fecha)}</span>
          </div>
          <button type="button" class="danger-button card-delete-button" data-delete-type="documento" data-delete-id="${documento.id}">Eliminar</button>
        </article>
      `;
    })
    .join("");
}

function renderRecentActivity() {
  const container = document.querySelector("#recent-activity");
  if (!container) return;

  const activity = [
    "Nueva sesión registrada para Laura Martín.",
    "Factura F-2026-003 marcada como pendiente.",
    "Documento añadido: Pauta terapia ocupacional junio.pdf.",
  ];

  container.innerHTML = activity
    .map((item) => `<div class="activity-item">${item}</div>`)
    .join("");
}

function switchSection(sectionId) {
  if (!userCanAccess(sectionId)) {
    const fallbackSection = getFirstAllowedSection();
    if (fallbackSection !== sectionId) switchSection(fallbackSection);
    return;
  }

  currentSection = sectionId;

  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === sectionId);
  });

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });

  document.querySelector("#page-title").textContent = sectionTitles[sectionId];
  updatePermissionUi();
}

function openNewPatientForm(preselectedClientId = null) {
  const defaultCliente = preselectedClientId ? getCliente(Number(preselectedClientId)) : data.clientes[0];
  const defaultClinica = getClinica(defaultCliente?.clinicaId);

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Alta de paciente</p>
        <h2 id="client-detail-title">Añadir paciente asociado</h2>
        <div class="tag-row">
          <span class="tag">Formulario</span>
          <span class="tag">${getClienteNombre(defaultCliente)}</span>
          <span class="tag">${defaultClinica?.nombre ?? "Clínica heredada del cliente"}</span>
        </div>
      </div>
    </header>

    <form class="detail-section patient-form" id="new-patient-form">
      <div class="section-title-row">
        <div>
          <h3>Datos iniciales</h3>
          <p class="muted">El paciente queda asociado a un cliente. La clínica se toma automáticamente del cliente seleccionado.</p>
        </div>
      </div>

      <div class="form-grid">
        <label>
          Cliente asociado
          <select id="new-patient-client" ${preselectedClientId ? "disabled" : ""}>
            ${data.clientes
              .map(
                (cliente) =>
                  `<option value="${cliente.id}" ${cliente.id === defaultCliente?.id ? "selected" : ""}>${getClienteNombre(cliente)}</option>`,
              )
              .join("")}
          </select>
          <input id="new-patient-client-hidden" type="hidden" value="${defaultCliente?.id ?? ""}" />
        </label>
        <label>
          Clínica asociada
          <input id="new-patient-clinic" type="text" value="${defaultClinica?.nombre ?? ""}" disabled />
        </label>
        <label>
          Nombre
          <input id="new-patient-name" type="text" placeholder="Nombre del paciente" />
        </label>
        <label>
          Apellidos
          <input id="new-patient-lastname" type="text" placeholder="Apellidos del paciente" />
        </label>
        <label>
          Especialidad
          <select id="new-patient-specialty">
            <option>Logopedia</option>
            <option>Psicología</option>
            <option>Fisioterapia</option>
            <option>Terapia ocupacional</option>
          </select>
        </label>
        <label>
          Fecha de nacimiento
          <input id="new-patient-birthdate" type="date" />
        </label>
        <div class="form-grid-wide">
          ${renderPrivacySelfSignatureWarning("")}
        </div>
        <label>
          Estado
          <select id="new-patient-status">
            <option>Activo</option>
            <option>Revisión</option>
            <option>Alta</option>
          </select>
        </label>
        <label>
          Motivo de consulta
          <textarea id="new-patient-reason" rows="3" placeholder="Motivo de consulta o demanda inicial"></textarea>
        </label>
      </div>

      <div class="detail-actions">
        <button type="button" class="secondary-button" data-close-detail>Cancelar</button>
        <button type="submit" class="primary-button">Guardar paciente asociado</button>
      </div>
    </form>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openNewClientForm() {
  const defaultClinica = data.clinicas[0];

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Alta de cliente</p>
        <h2 id="client-detail-title">Nuevo cliente de prueba</h2>
        <div class="tag-row">
          <span class="tag">Administración</span>
          <span class="tag">${defaultClinica?.nombre ?? "Clínica asociada"}</span>
        </div>
      </div>
    </header>

    <form class="detail-section patient-form" id="new-client-form">
      <div class="section-title-row">
        <div>
          <h3>Datos del cliente</h3>
          <p class="muted">Primero creamos el cliente. Después podremos asociarle uno o varios pacientes.</p>
        </div>
      </div>

      <div class="form-grid">
        <label>
          Clínica asociada
          <select id="new-client-clinic">
            ${data.clinicas.map((clinica) => `<option value="${clinica.id}">${clinica.nombre}</option>`).join("")}
          </select>
        </label>
        <label>
          Tipo de cliente
          <select id="new-client-type">
            <option value="persona">Persona / familiar</option>
            <option value="empresa">Empresa / aseguradora / entidad</option>
          </select>
        </label>
        <label>
          Nombre
          <input id="new-client-name" type="text" placeholder="Nombre del cliente o responsable" />
        </label>
        <label>
          Apellidos
          <input id="new-client-lastname" type="text" placeholder="Apellidos del cliente o responsable" />
        </label>
        <label>
          Empresa
          <input id="new-client-company" type="text" placeholder="Solo si es empresa o entidad" />
        </label>
        <label>
          Email
          <input id="new-client-email" type="email" placeholder="correo@ejemplo.com" />
        </label>
        <label>
          Teléfono
          <input id="new-client-phone" type="tel" placeholder="Teléfono de contacto" />
        </label>
        <label>
          Dirección
          <input id="new-client-address" type="text" placeholder="Dirección" />
        </label>
        <label>
          Ciudad
          <input id="new-client-city" type="text" placeholder="Ciudad" />
        </label>
        <label>
          Provincia
          <input id="new-client-province" type="text" placeholder="Provincia" />
        </label>
        <label>
          Código postal
          <input id="new-client-postal-code" type="text" placeholder="Código postal" />
        </label>
        <label>
          País
          <input id="new-client-country" type="text" placeholder="País" />
        </label>
      </div>

      <section class="nested-form-section">
        <div class="section-title-row compact-title-row">
          <div>
            <h3>Datos de facturación</h3>
            <p class="muted">Por defecto se usarán los mismos datos del cliente.</p>
          </div>
          <label class="checkbox-row compact-checkbox-row">
            <input id="new-client-same-billing" type="checkbox" checked />
            <span>Mismos datos</span>
          </label>
        </div>
        <div class="form-grid compact-form-grid">
          <label>
            NIF/CIF
            <input id="new-client-tax-id" type="text" placeholder="NIF/CIF para facturación" />
          </label>
        </div>
        <div class="form-grid compact-fiscal-fields" id="new-client-fiscal-fields" hidden>
          <label>
            Nombre fiscal
            <input id="new-client-fiscal-name" type="text" placeholder="Nombre fiscal" />
          </label>
          <label>
            Dirección fiscal
            <input id="new-client-fiscal-address" type="text" placeholder="Dirección fiscal" />
          </label>
          <label>
            Ciudad fiscal
            <input id="new-client-fiscal-city" type="text" placeholder="Ciudad fiscal" />
          </label>
          <label>
            Provincia fiscal
            <input id="new-client-fiscal-province" type="text" placeholder="Provincia fiscal" />
          </label>
          <label>
            Código postal fiscal
            <input id="new-client-fiscal-postal-code" type="text" placeholder="Código postal fiscal" />
          </label>
        </div>
      </section>

      <label class="full-width-label">
        Notas administrativas
        <textarea id="new-client-notes" rows="3" placeholder="Notas administrativas internas"></textarea>
      </label>

      <div class="detail-actions">
        <button type="button" class="secondary-button" data-close-detail>Cancelar</button>
        <button type="submit" class="primary-button">Guardar cliente de prueba</button>
      </div>
    </form>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openUnifiedIntakeForm() {
  const defaultClinica = data.clinicas[0];

  document.querySelector("#client-detail-content").innerHTML = `
    <header class="detail-header">
      <div>
        <p class="eyebrow">Alta única</p>
        <h2 id="client-detail-title">Nuevo cliente y paciente</h2>
        <div class="tag-row">
          <span class="tag">Paso único para usuarios</span>
          <span class="tag">${defaultClinica?.nombre ?? "Clínica asociada"}</span>
        </div>
      </div>
    </header>

    <form class="detail-section patient-form" id="unified-intake-form">
      <section class="nested-form-section first-nested-section">
        <div class="section-title-row">
          <div>
            <h3>1. Cliente / responsable</h3>
            <p class="muted">Datos administrativos, contacto, clínica y facturación.</p>
          </div>
        </div>

        <div class="form-grid">
          <label>
            Clínica asociada
            <select id="intake-client-clinic">
              ${data.clinicas.map((clinica) => `<option value="${clinica.id}">${clinica.nombre}</option>`).join("")}
            </select>
          </label>
          <label>
            Tipo de cliente
            <select id="intake-client-type">
              <option value="persona">Persona / familiar</option>
              <option value="empresa">Empresa / aseguradora / entidad</option>
            </select>
          </label>
          <label>
            Nombre cliente
            <input id="intake-client-name" type="text" placeholder="Nombre del cliente o responsable" />
          </label>
          <label>
            Apellidos cliente
            <input id="intake-client-lastname" type="text" placeholder="Apellidos del cliente o responsable" />
          </label>
          <label>
            Empresa
            <input id="intake-client-company" type="text" placeholder="Solo si aplica" />
          </label>
          <label>
            Email
            <input id="intake-client-email" type="email" placeholder="correo@ejemplo.com" />
          </label>
          <label>
            Teléfono
            <input id="intake-client-phone" type="tel" placeholder="Teléfono de contacto" />
          </label>
          <label>
            Dirección
            <input id="intake-client-address" type="text" placeholder="Dirección" />
          </label>
          <label>
            Ciudad
            <input id="intake-client-city" type="text" placeholder="Ciudad" />
          </label>
          <label>
            Provincia
            <input id="intake-client-province" type="text" placeholder="Provincia" />
          </label>
          <label>
            Código postal
            <input id="intake-client-postal-code" type="text" placeholder="Código postal" />
          </label>
          <label>
            País
            <input id="intake-client-country" type="text" placeholder="País" />
          </label>
        </div>

        <div class="nested-form-section">
          <div class="section-title-row compact-title-row">
            <div>
              <h3>Datos de facturación</h3>
              <p class="muted">Por defecto se usarán los mismos datos del cliente.</p>
            </div>
            <label class="checkbox-row compact-checkbox-row">
              <input id="intake-same-billing" type="checkbox" checked />
              <span>Mismos datos</span>
            </label>
          </div>
          <div class="form-grid compact-form-grid">
            <label>
              NIF/CIF
              <input id="intake-tax-id" type="text" placeholder="NIF/CIF para facturación" />
            </label>
          </div>
          <div class="form-grid compact-fiscal-fields" id="intake-fiscal-fields" hidden>
            <label>
              Nombre fiscal
              <input id="intake-fiscal-name" type="text" placeholder="Nombre fiscal" />
            </label>
            <label>
              Dirección fiscal
              <input id="intake-fiscal-address" type="text" placeholder="Dirección fiscal" />
            </label>
            <label>
              Ciudad fiscal
              <input id="intake-fiscal-city" type="text" placeholder="Ciudad fiscal" />
            </label>
            <label>
              Provincia fiscal
              <input id="intake-fiscal-province" type="text" placeholder="Provincia fiscal" />
            </label>
            <label>
              Código postal fiscal
              <input id="intake-fiscal-postal-code" type="text" placeholder="Código postal fiscal" />
            </label>
          </div>
        </div>
      </section>

      <section class="nested-form-section">
        <div class="section-title-row">
          <div>
            <h3>2. Paciente asociado</h3>
            <p class="muted">Se creará automáticamente vinculado al cliente anterior.</p>
          </div>
        </div>

        <div class="form-grid">
          <label>
            Nombre paciente
            <input id="intake-patient-name" type="text" placeholder="Nombre del paciente" />
          </label>
          <label>
            Apellidos paciente
            <input id="intake-patient-lastname" type="text" placeholder="Apellidos del paciente" />
          </label>
          <label>
            Especialidad
            <select id="intake-patient-specialty">
              <option>Logopedia</option>
              <option>Psicología</option>
              <option>Fisioterapia</option>
              <option>Terapia ocupacional</option>
            </select>
          </label>
          <label>
            Fecha de nacimiento
            <input id="intake-patient-birthdate" type="date" />
          </label>
          <div class="form-grid-wide">
            ${renderPrivacySelfSignatureWarning("")}
          </div>
          <label>
            Estado
            <select id="intake-patient-status">
              <option>Activo</option>
              <option>Revisión</option>
              <option>Alta</option>
            </select>
          </label>
          <label>
            Motivo de consulta
            <textarea id="intake-patient-reason" rows="3" placeholder="Motivo de consulta o demanda inicial"></textarea>
          </label>
        </div>
      </section>

      <label class="full-width-label">
        Notas administrativas
        <textarea id="intake-client-notes" rows="3" placeholder="Notas administrativas internas"></textarea>
      </label>

      <div class="detail-actions">
        <button type="button" class="secondary-button" data-close-detail>Cancelar</button>
        <button type="submit" class="primary-button">Guardar alta completa</button>
      </div>
    </form>
  `;

  document.querySelector("#client-detail-modal").classList.add("active");
  document.querySelector("#client-detail-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function saveNewPatientFromForm() {
  const clienteId = Number(document.querySelector("#new-patient-client-hidden").value || document.querySelector("#new-patient-client").value);
  const nextPatientId = Math.max(...data.pacientes.map((paciente) => paciente.id)) + 1;
  const paciente = {
    id: nextPatientId,
    clienteId,
    nombre: document.querySelector("#new-patient-name").value || "Sin nombre",
    apellidos: document.querySelector("#new-patient-lastname").value || "Sin apellidos",
    especialidad: document.querySelector("#new-patient-specialty").value,
    fechaNacimiento: document.querySelector("#new-patient-birthdate").value || new Date().toISOString().slice(0, 10),
    motivo: document.querySelector("#new-patient-reason").value || "Sin motivo registrado",
    estado: document.querySelector("#new-patient-status").value,
  };

  data.pacientes.push(paciente);
  const servicio = findServiceForClientSpecialty(clienteId, paciente.especialidad);
  if (servicio) {
    data.pacienteServicios.push({
      pacienteId: paciente.id,
      servicioId: servicio.id,
      profesionalId: null,
      historialProfesionales: [],
      periodicidadFija: false,
      fechaProximaRevision: "",
    });
    getHistoriaClinica(paciente.id, servicio.id);
  }
  renderMetrics();
  renderPacientes();
  renderClientes();
  switchSection("pacientes");
  openPatientDetail(paciente.id);
}

function saveNewClientFromForm() {
  const nextClientId = Math.max(...data.clientes.map((cliente) => cliente.id)) + 1;
  const sameBilling = document.querySelector("#new-client-same-billing").checked;
  const nombre = document.querySelector("#new-client-name").value || "Cliente";
  const apellidos = document.querySelector("#new-client-lastname").value || "De Prueba";
  const empresa = document.querySelector("#new-client-company").value;
  const direccion = document.querySelector("#new-client-address").value;
  const ciudad = document.querySelector("#new-client-city").value;
  const provincia = document.querySelector("#new-client-province").value;
  const codigoPostal = document.querySelector("#new-client-postal-code").value;
  const pais = document.querySelector("#new-client-country").value;
  const fiscalName = sameBilling ? empresa || `${nombre} ${apellidos}`.trim() : document.querySelector("#new-client-fiscal-name").value;

  const cliente = {
    id: nextClientId,
    clinicaId: Number(document.querySelector("#new-client-clinic").value),
    nombre,
    apellidos,
    empresa,
    email: document.querySelector("#new-client-email").value,
    telefono: document.querySelector("#new-client-phone").value,
    direccion,
    ciudad,
    provincia,
    codigoPostal,
    pais,
    lopd: false,
    facturasPendientes: 0,
    facturacionIgualCliente: sameBilling,
    facturacion: {
      nombreFiscal: fiscalName,
      nif: document.querySelector("#new-client-tax-id").value,
      direccion: sameBilling ? direccion : document.querySelector("#new-client-fiscal-address").value,
      ciudad: sameBilling ? ciudad : document.querySelector("#new-client-fiscal-city").value,
      provincia: sameBilling ? provincia : document.querySelector("#new-client-fiscal-province").value,
      codigoPostal: sameBilling ? codigoPostal : document.querySelector("#new-client-fiscal-postal-code").value,
      pais,
    },
    notas: document.querySelector("#new-client-notes").value,
  };

  data.clientes.push(cliente);
  renderMetrics();
  renderClientes();
  renderPacientes();
  switchSection("clientes");
  openClientDetail(cliente.id);
}

function saveUnifiedIntakeFromForm() {
  const nextClientId = Math.max(...data.clientes.map((cliente) => cliente.id)) + 1;
  const nextPatientId = Math.max(...data.pacientes.map((paciente) => paciente.id)) + 1;
  const sameBilling = document.querySelector("#intake-same-billing").checked;
  const nombre = document.querySelector("#intake-client-name").value || "Sin nombre";
  const apellidos = document.querySelector("#intake-client-lastname").value || "Sin apellidos";
  const empresa = document.querySelector("#intake-client-company").value;
  const direccion = document.querySelector("#intake-client-address").value;
  const ciudad = document.querySelector("#intake-client-city").value;
  const provincia = document.querySelector("#intake-client-province").value;
  const codigoPostal = document.querySelector("#intake-client-postal-code").value;
  const pais = document.querySelector("#intake-client-country").value;
  const fiscalName = sameBilling ? empresa || `${nombre} ${apellidos}`.trim() : document.querySelector("#intake-fiscal-name").value;

  const cliente = {
    id: nextClientId,
    clinicaId: Number(document.querySelector("#intake-client-clinic").value),
    nombre,
    apellidos,
    empresa,
    email: document.querySelector("#intake-client-email").value,
    telefono: document.querySelector("#intake-client-phone").value,
    direccion,
    ciudad,
    provincia,
    codigoPostal,
    pais,
    lopd: false,
    facturasPendientes: 0,
    facturacionIgualCliente: sameBilling,
    facturacion: {
      nombreFiscal: fiscalName,
      nif: document.querySelector("#intake-tax-id").value,
      direccion: sameBilling ? direccion : document.querySelector("#intake-fiscal-address").value,
      ciudad: sameBilling ? ciudad : document.querySelector("#intake-fiscal-city").value,
      provincia: sameBilling ? provincia : document.querySelector("#intake-fiscal-province").value,
      codigoPostal: sameBilling ? codigoPostal : document.querySelector("#intake-fiscal-postal-code").value,
      pais,
    },
    notas: document.querySelector("#intake-client-notes").value,
  };

  const paciente = {
    id: nextPatientId,
    clienteId: nextClientId,
    nombre: document.querySelector("#intake-patient-name").value || "Sin nombre",
    apellidos: document.querySelector("#intake-patient-lastname").value || "Sin apellidos",
    especialidad: document.querySelector("#intake-patient-specialty").value,
    fechaNacimiento: document.querySelector("#intake-patient-birthdate").value || new Date().toISOString().slice(0, 10),
    motivo: document.querySelector("#intake-patient-reason").value || "Sin motivo registrado",
    estado: document.querySelector("#intake-patient-status").value,
  };

  data.clientes.push(cliente);
  data.pacientes.push(paciente);
  const servicio = findServiceForClientSpecialty(cliente.id, paciente.especialidad);
  if (servicio) {
    data.pacienteServicios.push({
      pacienteId: paciente.id,
      servicioId: servicio.id,
      profesionalId: null,
      historialProfesionales: [],
      periodicidadFija: false,
      fechaProximaRevision: "",
    });
    getHistoriaClinica(paciente.id, servicio.id);
  }
  renderMetrics();
  renderClientes();
  renderPacientes();
  switchSection("clientes");
  openClientDetail(cliente.id);
}

function saveClinicSettings(form) {
  const clinica = getClinica(Number(form.dataset.clinicForm));
  if (!clinica) return;

  const formData = new FormData(form);
  clinica.nombre = formData.get("nombre") || "Centro sin nombre";
  clinica.telefono = formData.get("telefono") || "";
  clinica.direccion = formData.get("direccion") || "";
  clinica.ciudad = formData.get("ciudad") || "";
  const billingSameAsCenter = formData.get("billingSameAsCenter") === "on";
  clinica.facturacion = {
    igualCentro: billingSameAsCenter,
    nombreFiscal: billingSameAsCenter ? clinica.nombre : formData.get("billingName") || clinica.nombre,
    nif: formData.get("billingTaxId") || "",
    direccionFiscal: billingSameAsCenter ? clinica.direccion : formData.get("billingAddress") || clinica.direccion,
    ciudadFiscal: billingSameAsCenter ? clinica.ciudad : formData.get("billingCity") || clinica.ciudad,
    codigoPostal: formData.get("billingPostalCode") || "",
    provincia: formData.get("billingProvince") || "",
  };

  renderClinicas();
  renderClientes();
  renderPacientes();
  renderClinicalDashboard();

  if (document.querySelector("#client-detail-modal").classList.contains("active")) {
    openClinicDetail(clinica.id);
  }
}

function saveNewClinicFromForm() {
  const nextClinicId = Math.max(0, ...data.clinicas.map((clinica) => clinica.id)) + 1;
  const clinicName = document.querySelector("#new-clinic-name").value || "Centro sin nombre";
  const clinicAddress = document.querySelector("#new-clinic-address").value || "";
  const clinicCity = document.querySelector("#new-clinic-city").value || "";

  data.clinicas.push({
    id: nextClinicId,
    nombre: clinicName,
    direccion: clinicAddress,
    ciudad: clinicCity,
    telefono: document.querySelector("#new-clinic-phone").value || "",
    facturacion: {
      igualCentro: true,
      nombreFiscal: clinicName,
      nif: "",
      direccionFiscal: clinicAddress,
      ciudadFiscal: clinicCity,
      codigoPostal: "",
      provincia: "",
    },
  });

  renderClinicas();
  renderClinicalDashboard();

  openClinicDetail(nextClinicId);
}

function saveNewServiceFromForm(form) {
  const clinicaId = Number(form.dataset.serviceForm);
  const formData = new FormData(form);
  const nextServiceId = Math.max(0, ...data.servicios.map((servicio) => servicio.id)) + 1;

  data.servicios.push({
    id: nextServiceId,
    clinicaId,
    nombre: formData.get("nombre") || "Servicio sin nombre",
    categoria: formData.get("categoria") || "Servicio",
    duracion: Number(formData.get("duracion")) || 0,
    precio: Number(formData.get("precio")) || 0,
    activo: true,
  });

  renderClinicas();
  renderClinicalDashboard();

  if (document.querySelector("#client-detail-modal").classList.contains("active")) {
    openClinicDetail(clinicaId);
  }
}

function saveNewProfessionalFromForm(form) {
  const clinicaId = Number(form.dataset.professionalForm);
  const formData = new FormData(form);
  const nextProfessionalId = Math.max(0, ...data.profesionales.map((profesional) => profesional.id)) + 1;
  const appUsername = String(formData.get("appUsername") || "").trim();
  const appPassword = String(formData.get("appPassword") || "").trim();
  const nombre = formData.get("nombre") || "Sin nombre";
  const apellidos = formData.get("apellidos") || "Sin apellidos";
  const nuevoProfesional = {
    id: nextProfessionalId,
    clinicaId,
    nombre,
    apellidos,
    puesto: formData.get("puesto") || "Profesional",
    email: formData.get("email") || "",
    telefono: formData.get("telefono") || "",
    dni: formData.get("dni") || "",
    fechaAlta: new Date().toISOString().slice(0, 10),
    estado: "Activo",
    colegiacion: "",
    googleCalendar: {
      conectado: false,
      calendarId: formData.get("email") || "",
      syncToken: "",
      ultimoSync: "",
    },
    notas: "",
  };

  data.profesionales.push(nuevoProfesional);

  if (appUsername && appPassword) {
    const nextUserId = Math.max(0, ...data.usuariosApp.map((usuario) => usuario.id)) + 1;
    data.usuariosApp.push({
      id: nextUserId,
      profesionalId: nextProfessionalId,
      nombre: `${nombre} ${apellidos}`.trim(),
      usuario: appUsername,
      password: appPassword,
      rol: "Profesional",
      permisos: getDefaultAppPermissionsForProfessional(nuevoProfesional),
      activo: true,
    });
  }

  renderClinicas();

  if (document.querySelector("#client-detail-modal").classList.contains("active")) {
    openClinicDetail(clinicaId);
  }
}

function saveAppUserPermissionsFromForm(form) {
  const user = data.usuariosApp.find((usuario) => usuario.id === Number(form.dataset.appUserPermissions));
  if (!user) return;

  const formData = new FormData(form);
  const password = String(formData.get("password") || "").trim();
  user.usuario = String(formData.get("usuario") || user.usuario).trim();
  if (password) user.password = password;

  if (isAdminUser(user)) {
    user.activo = true;
    user.permisos = ["*"];
    user.rol = "Gestora principal";
  } else {
    user.activo = formData.get("activo") === "on";
    user.permisos = formData.getAll("permisos");
  }

  openProfessionalDetail(user.profesionalId);
}

function createAppUserForProfessionalFromForm(form) {
  const profesional = getProfesional(Number(form.dataset.createAppUser));
  if (!profesional) return;

  const formData = new FormData(form);
  const username = String(formData.get("usuario") || "").trim();
  const password = String(formData.get("password") || "").trim();
  if (!username || !password) return;

  const nextUserId = Math.max(0, ...data.usuariosApp.map((usuario) => usuario.id)) + 1;
  data.usuariosApp.push({
    id: nextUserId,
    profesionalId: profesional.id,
    nombre: getProfesionalNombre(profesional),
    usuario: username,
    password,
    rol: "Profesional",
    permisos: formData.getAll("permisos"),
    activo: true,
  });

  openProfessionalDetail(profesional.id);
}

function transferPrimaryManagementFromForm(form) {
  const fromUser = data.usuariosApp.find((usuario) => usuario.id === Number(form.dataset.transferManagement));
  if (!fromUser || !isAdminUser(fromUser)) return;

  const formData = new FormData(form);
  const targetUser = data.usuariosApp.find((usuario) => usuario.id === Number(formData.get("targetUserId")) && usuario.activo);
  const confirmation = String(formData.get("confirmation") || "").trim().toUpperCase();

  if (!targetUser || targetUser.id === fromUser.id) return;

  if (confirmation !== "TRANSFERIR") {
    alert("Para confirmar la transferencia escribe TRANSFERIR.");
    return;
  }

  targetUser.rol = "Gestora principal";
  targetUser.permisos = ["*"];
  targetUser.activo = true;

  fromUser.rol = "Gestora anterior";
  fromUser.permisos = ["dashboard", "clinicas"];
  fromUser.activo = true;

  const fromProfessional = getProfesional(fromUser.profesionalId);
  if (fromProfessional) {
    fromProfessional.puesto = fromProfessional.serviciosClinicos?.length
      ? `Gestora anterior · ${fromProfessional.serviciosClinicos.join(" · ")}`
      : "Gestora anterior";
    fromProfessional.notas = `${fromProfessional.notas || ""}\nGestión total transferida el ${formatDate(todayIso())}.`.trim();
  }

  const targetProfessional = getProfesional(targetUser.profesionalId);
  if (targetProfessional) {
    targetProfessional.puesto = targetProfessional.serviciosClinicos?.length
      ? `Gestora principal · ${targetProfessional.serviciosClinicos.join(" · ")}`
      : "Gestora principal";
    targetProfessional.perfilGestion = true;
  }

  if (currentAppUser?.id === fromUser.id) setAuthenticatedUser(fromUser);

  renderClinicas();
  openProfessionalDetail(fromUser.profesionalId);
  alert(`Gestión total transferida a ${targetUser.nombre}.`);
}

function saveProfessionalDocumentFromForm(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional) return;

  const file = document.querySelector("#professional-document-file").files[0];
  const storedFile = createStoredFile(file);
  const nextDocumentId = Math.max(0, ...data.documentosProfesionales.map((documento) => documento.id)) + 1;

  data.documentosProfesionales.push({
    id: nextDocumentId,
    profesionalId: profesional.id,
    nombre: file?.name || "Documento sin archivo adjunto",
    tipo: document.querySelector("#professional-document-type").value,
    descripcion: document.querySelector("#professional-document-description").value || "Sin descripción",
    notas: document.querySelector("#professional-document-notes").value || "Sin notas",
    fecha: new Date().toISOString().slice(0, 10),
    ...(storedFile ?? {}),
  });

  openProfessionalDetail(profesional.id);
}

function saveProfessionalPhotoFromForm(professionalId) {
  const profesional = getProfesional(Number(professionalId));
  if (!profesional) return;

  const file = document.querySelector("#professional-photo-file").files[0];
  if (!file) {
    alert("Selecciona una foto antes de guardar.");
    return;
  }

  const storedFile = createStoredFile(file);
  const nextDocumentId = Math.max(0, ...data.documentosProfesionales.map((documento) => documento.id)) + 1;

  data.documentosProfesionales = data.documentosProfesionales.filter(
    (documento) => !(documento.profesionalId === profesional.id && documento.tipo === "Foto profesional"),
  );

  data.documentosProfesionales.push({
    id: nextDocumentId,
    profesionalId: profesional.id,
    nombre: file.name || `Foto profesional · ${getProfesionalNombre(profesional)}`,
    tipo: "Foto profesional",
    descripcion: document.querySelector("#professional-photo-description").value || "Foto profesional del equipo",
    notas: "La foto debe ser profesional, sobre fondo blanco y con el uniforme del centro.",
    fecha: new Date().toISOString().slice(0, 10),
    ...(storedFile ?? {}),
  });

  openProfessionalDetail(profesional.id);
}

function saveAttachmentDocumentFromForm(form) {
  const patientId = Number(form.dataset.patientDocument) || null;
  const clientId = Number(form.dataset.clientDocument) || getPaciente(patientId)?.clienteId || null;
  const file = document.querySelector("#attachment-document-file").files[0];
  const storedFile = createStoredFile(file);
  const documentType = document.querySelector("#attachment-document-type").value;
  const nextDocumentId = Math.max(0, ...data.documentos.map((documento) => documento.id)) + 1;

  data.documentos.push({
    id: nextDocumentId,
    pacienteId: patientId,
    clienteId: clientId,
    nombre: file?.name || document.querySelector("#attachment-document-description").value || "Documento sin archivo adjunto",
    tipo: documentType,
    descripcion: document.querySelector("#attachment-document-description").value || "Sin descripción",
    notas: document.querySelector("#attachment-document-notes").value || "Sin notas",
    fecha: new Date().toISOString().slice(0, 10),
    ...(storedFile ?? {}),
  });

  refreshAllViews();
  if (patientId && (documentType === "Informe del centro" || documentType === "Informe externo")) {
    openPatientClinicalHistory(patientId);
  } else if (patientId) openPatientDetail(patientId);
  else if (clientId) openClientDetail(clientId);
}

function savePatientServiceFromForm(patientId) {
  const servicioId = Number(document.querySelector("#patient-service-select").value);
  const profesionalId = Number(document.querySelector("#patient-service-professional-select")?.value) || null;
  const alreadyAssigned = data.pacienteServicios.some(
    (item) => item.pacienteId === Number(patientId) && item.servicioId === servicioId,
  );

  if (!alreadyAssigned && servicioId) {
    const assignment = {
      pacienteId: Number(patientId),
      servicioId,
      profesionalId,
      historialProfesionales: [],
      periodicidadFija: false,
      fechaProximaRevision: "",
    };
    if (profesionalId) {
      const profesional = getProfesional(profesionalId);
      assignment.historialProfesionales.push({
        profesionalId,
        nombre: profesional ? getProfesionalNombre(profesional) : "Profesional eliminado",
        desde: todayIso(),
        hasta: "",
        motivo: "Asignación inicial del servicio",
      });
    }
    data.pacienteServicios.push(assignment);
    getHistoriaClinica(Number(patientId), servicioId);
  }

  renderPacientes();
  renderClinicalDashboard();
  openPatientDetail(patientId);
}

function saveServiceProfessionalFromForm(form) {
  const [patientId, serviceId] = form.dataset.serviceProfessional.split(":").map(Number);
  const assignment = data.pacienteServicios.find((item) => item.pacienteId === patientId && item.servicioId === serviceId);
  if (!assignment) return;

  registerProfessionalAssignmentChange(assignment, Number(form.elements.profesionalId.value) || null, "Cambio manual desde ficha de paciente");
  renderPacientes();
  openPatientDetail(patientId);
}

function savePatientContactFromForm(form) {
  const patientId = Number(form.dataset.patientContact);
  const paciente = getPaciente(patientId);
  if (!paciente) return;

  const formData = new FormData(form);
  const nextContactId = Math.max(0, ...data.otrosContactos.map((contacto) => contacto.id)) + 1;

  data.otrosContactos.push({
    id: nextContactId,
    pacienteId: patientId,
    clienteId: Number(formData.get("clienteId")) || paciente.clienteId,
    nombre: formData.get("nombre") || "Contacto",
    apellidos: formData.get("apellidos") || "sin apellidos",
    relacion: formData.get("relacion") || "Contacto relacionado",
    tipo: formData.get("tipo") || "Otro",
    email: formData.get("email") || "",
    telefono: formData.get("telefono") || "",
    notas: formData.get("notas") || "",
  });

  renderOtrosContactos();
  openPatientDetail(patientId);
}

function savePatientContactEditFromForm(form) {
  const contact = getOtroContacto(Number(form.dataset.patientContactEdit));
  if (!contact) return;

  const formData = new FormData(form);
  const patientId = Number(formData.get("pacienteId")) || contact.pacienteId;

  contact.clienteId = Number(formData.get("clienteId")) || contact.clienteId;
  contact.nombre = formData.get("nombre") || "Contacto";
  contact.apellidos = formData.get("apellidos") || "sin apellidos";
  contact.relacion = formData.get("relacion") || "Contacto relacionado";
  contact.tipo = formData.get("tipo") || "Otro";
  contact.email = formData.get("email") || "";
  contact.telefono = formData.get("telefono") || "";
  contact.notas = formData.get("notas") || "";

  renderOtrosContactos();
  openPatientDetail(patientId);
}

function saveStandaloneContactFromForm(form) {
  const formData = new FormData(form);
  const nextContactId = Math.max(0, ...data.otrosContactos.map((contacto) => contacto.id)) + 1;

  data.otrosContactos.push({
    id: nextContactId,
    pacienteId: null,
    clienteId: null,
    nombre: formData.get("nombre") || "Contacto",
    apellidos: formData.get("apellidos") || "sin apellidos",
    relacion: formData.get("relacion") || "Contacto laboral",
    tipo: formData.get("tipo") || "Contacto laboral",
    email: formData.get("email") || "",
    telefono: formData.get("telefono") || "",
    notas: formData.get("notas") || "",
  });

  form.reset();
  form.hidden = true;
  document.querySelector("#show-standalone-contact-form").hidden = false;
  renderOtrosContactos();
}

function saveClientBillingFromForm(form) {
  const cliente = getCliente(Number(form.dataset.clientBillingForm));
  if (!cliente) return;

  const formData = new FormData(form);
  const sameBilling = formData.get("facturacionIgualCliente") === "on";
  cliente.facturacionIgualCliente = sameBilling;

  if (sameBilling) {
    cliente.facturacion = {
      nombreFiscal: cliente.empresa || getClienteNombre(cliente),
      nif: formData.get("nif") || cliente.facturacion?.nif || "",
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      provincia: cliente.provincia,
      codigoPostal: cliente.codigoPostal,
      pais: cliente.pais,
    };
  } else {
    cliente.facturacion = {
      nombreFiscal: formData.get("nombreFiscal") || cliente.empresa || getClienteNombre(cliente),
      nif: formData.get("nif") || "",
      direccion: formData.get("direccion") || "",
      ciudad: formData.get("ciudad") || "",
      provincia: formData.get("provincia") || "",
      codigoPostal: formData.get("codigoPostal") || "",
      pais: cliente.facturacion?.pais || cliente.pais,
    };
  }

  renderClientes();
  openClientDetail(cliente.id);
}

function saveClientDetailsFromForm(form) {
  const cliente = getCliente(Number(form.dataset.clientDetailsForm));
  if (!cliente) return;

  const formData = new FormData(form);
  cliente.nombre = formData.get("nombre") || "";
  cliente.apellidos = formData.get("apellidos") || "";
  cliente.empresa = formData.get("empresa") || "";
  cliente.email = formData.get("email") || "";
  cliente.telefono = formData.get("telefono") || "";
  cliente.direccion = formData.get("direccion") || "";
  cliente.ciudad = formData.get("ciudad") || "";
  cliente.provincia = formData.get("provincia") || "";
  cliente.codigoPostal = formData.get("codigoPostal") || "";
  cliente.pais = formData.get("pais") || "";

  if (cliente.facturacionIgualCliente) {
    cliente.facturacion = {
      ...cliente.facturacion,
      nombreFiscal: cliente.empresa || getClienteNombre(cliente),
      direccion: cliente.direccion,
      ciudad: cliente.ciudad,
      provincia: cliente.provincia,
      codigoPostal: cliente.codigoPostal,
      pais: cliente.pais,
    };
  }

  refreshAllViews();
  openClientDetail(cliente.id);
}

function saveClientNotesFromForm(form) {
  const cliente = getCliente(Number(form.dataset.clientNotesForm));
  if (!cliente) return;

  cliente.notas = new FormData(form).get("notas") || "";
  renderClientes();
  openClientDetail(cliente.id);
}

function autoSaveClientNotes(textarea) {
  const cliente = getCliente(Number(textarea.dataset.clientNotesAuto));
  if (!cliente) return;

  const status = document.querySelector(`[data-client-notes-status="${cliente.id}"]`);
  if (status) {
    status.textContent = "Guardando…";
    status.classList.add("saving");
  }

  clearTimeout(clientNotesSaveTimer);
  clientNotesSaveTimer = setTimeout(() => {
    cliente.notas = textarea.value;
    renderClientes();
    if (status) {
      status.textContent = "Guardado";
      status.classList.remove("saving");
    }
  }, 450);
}

function savePatientDetailsFromForm(form) {
  const paciente = getPaciente(Number(form.dataset.patientDetailsForm));
  if (!paciente) return;

  const formData = new FormData(form);
  paciente.nombre = formData.get("nombre") || "";
  paciente.apellidos = formData.get("apellidos") || "";
  paciente.fechaNacimiento = formData.get("fechaNacimiento") || paciente.fechaNacimiento;
  paciente.estado = formData.get("estado") || paciente.estado;
  paciente.motivo = formData.get("motivo") || "";

  refreshAllViews();
  openPatientDetail(paciente.id);
}

function saveServiceScheduleFromForm(form) {
  const [patientId, serviceId] = form.dataset.serviceSchedule.split(":").map(Number);
  const assignment = data.pacienteServicios.find((item) => item.pacienteId === patientId && item.servicioId === serviceId);
  if (!assignment) return;

  assignment.periodicidadFija = form.elements.periodicidadFija.checked;
  assignment.fechaProximaRevision = form.elements.fechaProximaRevision.value;

  renderMetrics();
  renderPacientes();
  openPatientDetail(patientId);
}

async function createAppointmentFromAgenda(patientId, serviceId, professionalId, date, time) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const assignment = data.pacienteServicios.find(
    (item) => item.pacienteId === Number(patientId) && item.servicioId === Number(serviceId),
  );
  const serviceDuration = getServiceDuration(serviceId);

  const nextAppointmentId = Math.max(0, ...data.citas.map((cita) => cita.id)) + 1;

  const newAppointment = {
    id: nextAppointmentId,
    pacienteId: paciente.id,
    servicioId: Number(serviceId),
    profesionalId: Number(professionalId),
    fecha: date,
    hora: time,
    estado: "Programada",
    googleEventId: `pending-google-event-${nextAppointmentId}`,
    syncEstado: "pendiente",
    notas: `Cita programada desde la agenda. Duración prevista: ${serviceDuration} minutos.`,
  };

  data.citas.push(newAppointment);

  const profesional = getProfesional(Number(professionalId));
  if (profesional?.googleCalendar?.conectado && window.gapi?.client?.getToken?.()) {
    try {
      const response = await window.gapi.client.calendar.events.insert({
        calendarId: getGoogleCalendarId(profesional),
        resource: buildGoogleEventForAppointment(newAppointment),
      });
      newAppointment.googleEventId = response.result.id;
      newAppointment.syncEstado = "sincronizado";
    } catch {
      newAppointment.syncEstado = "pendiente";
    }
  }

  if (assignment) {
    assignment.fechaProximaRevision = date;
    registerProfessionalAssignmentChange(assignment, Number(professionalId), "Asignación desde cita programada");
  }
  renderMetrics();
  renderPacientes();
  openPatientDetail(patientId);
}

async function createFixedScheduleFromAgenda(patientId, serviceId, professionalId, date, time) {
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;

  const assignment = data.pacienteServicios.find(
    (item) => item.pacienteId === Number(patientId) && item.servicioId === Number(serviceId),
  );
  if (!assignment) return;

  const serviceDuration = getServiceDuration(serviceId);
  const diaSemana = getWeekdayFromDate(date);
  const alreadyExists = data.horariosFijos.some(
    (horario) =>
      horario.pacienteId === Number(patientId) &&
      horario.servicioId === Number(serviceId) &&
      horario.profesionalId === Number(professionalId) &&
      horario.diaSemana === diaSemana &&
      horario.hora === time &&
      horario.activo,
  );

  if (!alreadyExists) {
    const nextFixedScheduleId = Math.max(0, ...data.horariosFijos.map((horario) => horario.id)) + 1;
    const newFixedSchedule = {
      id: nextFixedScheduleId,
      pacienteId: Number(patientId),
      servicioId: Number(serviceId),
      profesionalId: Number(professionalId),
      diaSemana,
      hora: time,
      activo: true,
      googleRecurringEventId: `pending-google-recurring-${nextFixedScheduleId}`,
      syncEstado: "pendiente",
      notas: `Horario fijo semanal creado desde la agenda. Duración prevista: ${serviceDuration} minutos.`,
    };

    data.horariosFijos.push(newFixedSchedule);

    const profesional = getProfesional(Number(professionalId));
    if (profesional?.googleCalendar?.conectado && window.gapi?.client?.getToken?.()) {
      try {
        const response = await window.gapi.client.calendar.events.insert({
          calendarId: getGoogleCalendarId(profesional),
          resource: buildGoogleEventForFixedSchedule(newFixedSchedule),
        });
        newFixedSchedule.googleRecurringEventId = response.result.id;
        newFixedSchedule.syncEstado = "sincronizado";
      } catch {
        newFixedSchedule.syncEstado = "pendiente";
      }
    }
  }

  assignment.periodicidadFija = true;
  assignment.fechaProximaRevision = "";
  registerProfessionalAssignmentChange(assignment, Number(professionalId), "Asignación desde horario fijo semanal");
  renderMetrics();
  renderPacientes();
  openPatientDetail(patientId);
}

function saveAnamnesisFromForm(patientServiceKey) {
  const { patientId, serviceId } = parsePatientServiceKey(patientServiceKey);
  const historia = getHistoriaClinica(patientId, serviceId);
  historia.anamnesis = {
    fecha: document.querySelector("#anamnesis-date").value || new Date().toISOString().slice(0, 10),
    demanda: document.querySelector("#anamnesis-demanda").value,
    antecedentes: document.querySelector("#anamnesis-antecedentes").value,
    evaluacionInicial: document.querySelector("#anamnesis-evaluacion").value,
    observaciones: document.querySelector("#anamnesis-observaciones").value,
  };

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
}

function getNextEvaluationAreaId() {
  return Math.max(0, ...data.historiasClinicas.flatMap((historia) => (historia.areasEvaluacion ?? []).map((area) => area.id))) + 1;
}

function saveEvaluationAreaFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.evaluationArea);
  const historia = getHistoriaClinica(patientId, serviceId);
  const formData = new FormData(form);

  historia.areasEvaluacion.push({
    id: getNextEvaluationAreaId(),
    titulo: String(formData.get("titulo") || "").trim() || "Área sin título",
    resultados: String(formData.get("resultados") || "").trim() || "Sin resultados registrados.",
    interpretacion: String(formData.get("interpretacion") || "").trim() || "Sin interpretación registrada.",
    recomendaciones: String(formData.get("recomendaciones") || "").trim(),
    fecha: todayIso(),
  });

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
}

function saveEvaluationAreaEditFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.evaluationAreaEdit);
  const historia = getHistoriaClinica(patientId, serviceId);
  const area = (historia.areasEvaluacion ?? []).find((item) => item.id === Number(form.dataset.areaId));
  if (!area) return;

  const formData = new FormData(form);
  area.titulo = String(formData.get("titulo") || "").trim() || "Área sin título";
  area.resultados = String(formData.get("resultados") || "").trim() || "Sin resultados registrados.";
  area.interpretacion = String(formData.get("interpretacion") || "").trim() || "Sin interpretación registrada.";
  area.recomendaciones = String(formData.get("recomendaciones") || "").trim();

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
}

function saveSuggestedEvaluationAreasFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.evaluationAreaSuggestions);
  const historia = getHistoriaClinica(patientId, serviceId);
  const existing = new Set((historia.areasEvaluacion ?? []).map((area) => normalizeSearchText(area.titulo)));
  let nextId = getNextEvaluationAreaId();
  const formData = new FormData(form);
  const selectedIndexes = formData.getAll("incluir");

  selectedIndexes.forEach((index) => {
    const title = String(formData.get(`titulo-${index}`) || "").trim();
    if (!title) return;
    if (existing.has(normalizeSearchText(title))) return;
    historia.areasEvaluacion.push({
      id: nextId,
      titulo: title,
      resultados: "Pendiente de completar resultados de esta área.",
      interpretacion: "Pendiente de completar interpretación clínica de esta área.",
      recomendaciones: "",
      fecha: todayIso(),
      sugerida: true,
    });
    existing.add(normalizeSearchText(title));
    nextId += 1;
  });

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
}

function saveObjectiveFromForm(patientServiceKey) {
  const { patientId, serviceId } = parsePatientServiceKey(patientServiceKey);
  const historia = getHistoriaClinica(patientId, serviceId);
  const nextObjectiveId = Math.max(0, ...data.historiasClinicas.flatMap((item) => item.objetivos.map((objetivo) => objetivo.id))) + 1;
  const descripcion = document.querySelector("#objective-description").value;

  historia.objetivos.push({
    id: nextObjectiveId,
    tipo: document.querySelector("#objective-type").value || "General",
    area: document.querySelector("#objective-area").value || "Sin área registrada",
    descripcion: descripcion || "Sin objetivo descrito",
    estado: document.querySelector("#objective-status").value || "En curso",
  });

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
}

function saveAiObjectiveProposalsFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.aiObjectiveProposals);
  const historia = getHistoriaClinica(patientId, serviceId);
  const formData = new FormData(form);
  const selectedIndexes = formData.getAll("incluir");
  let nextObjectiveId = Math.max(0, ...data.historiasClinicas.flatMap((item) => item.objetivos.map((objetivo) => objetivo.id))) + 1;

  selectedIndexes.forEach((index) => {
    const descripcion = String(formData.get(`descripcion-${index}`) || "").trim();
    if (!descripcion) return;

    historia.objetivos.push({
      id: nextObjectiveId,
      tipo: formData.get(`tipo-${index}`) || "Específico",
      area: formData.get(`area-${index}`) || "Área propuesta por IA",
      descripcion,
      estado: "En curso",
      origenIA: true,
      validadoPor: currentAppUser?.nombre || "Profesional",
      fechaValidacion: todayIso(),
    });
    nextObjectiveId += 1;
  });

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
}

function saveObjectiveEditFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.clinicalObjectiveEdit);
  const historia = getHistoriaClinica(patientId, serviceId);
  const objetivo = historia.objetivos.find((item) => item.id === Number(form.dataset.objectiveId));
  if (!objetivo) return;

  const formData = new FormData(form);
  objetivo.tipo = formData.get("tipo") || "General";
  objetivo.area = formData.get("area") || "Sin área registrada";
  objetivo.descripcion = formData.get("descripcion") || "Sin objetivo descrito";
  objetivo.estado = formData.get("estado") || "En curso";

  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
}

function handlePlanningReportFormSubmit(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.planningReportForm);
  const historia = getHistoriaClinica(patientId, serviceId);
  const paciente = getPaciente(patientId);
  const servicio = getServicio(serviceId);
  const clienteId = getPaciente(patientId)?.clienteId || null;
  const reportText = String(new FormData(form).get("reportContent") || "").trim();
  const safePatientName = normalizeSearchText(getPacienteNombre(paciente) || "paciente").replace(/\s+/g, "-") || "paciente";
  const safeServiceName = normalizeSearchText(servicio?.nombre || "servicio").replace(/\s+/g, "-") || "servicio";
  const filename = `informe-planificacion-${safePatientName}-${safeServiceName}.doc`;

  if (!reportText) {
    alert("El informe está vacío. Genera o escribe contenido antes de descargarlo.");
    return;
  }

  const fileUrl = downloadWordCompatibleDocument(filename, reportText, true);
  const nextDocumentId = Math.max(0, ...data.documentos.map((documento) => documento.id)) + 1;
  data.documentos.push({
    id: nextDocumentId,
    pacienteId: Number(patientId),
    clienteId,
    nombre: filename,
    tipo: "Informe del centro",
    descripcion: `Informe de planificación · ${servicio?.nombre || "Servicio"}`,
    notas: `Emitido y validado desde objetivos de intervención el ${formatDate(todayIso())}.`,
    fecha: todayIso(),
    fileName: filename,
    fileType: "application/msword",
    fileUrl,
  });

  historia.informesPlanificacion.push({
    id: Math.max(0, ...(historia.informesPlanificacion ?? []).map((informe) => informe.id)) + 1,
    nombre: filename,
    fecha: todayIso(),
    descripcion: "Validado y guardado en documentos clínicos",
    fileUrl,
    fileType: "application/msword",
    documentoId: nextDocumentId,
  });
  refreshAllViews();
  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives", showPlanningReport: true });
}

function handleEvaluationReportFormSubmit(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.evaluationReportForm);
  const historia = getHistoriaClinica(patientId, serviceId);
  const paciente = getPaciente(patientId);
  const servicio = getServicio(serviceId);
  const clienteId = paciente?.clienteId || null;
  const reportText = String(new FormData(form).get("reportContent") || "").trim();
  const safePatientName = normalizeSearchText(getPacienteNombre(paciente) || "paciente").replace(/\s+/g, "-") || "paciente";
  const safeServiceName = normalizeSearchText(servicio?.nombre || "servicio").replace(/\s+/g, "-") || "servicio";
  const filename = `informe-evaluacion-${safePatientName}-${safeServiceName}.doc`;

  if (!reportText) {
    alert("El informe está vacío. Genera o escribe contenido antes de descargarlo.");
    return;
  }

  const fileUrl = downloadWordCompatibleDocument(filename, reportText, true);
  const nextDocumentId = Math.max(0, ...data.documentos.map((documento) => documento.id)) + 1;
  data.documentos.push({
    id: nextDocumentId,
    pacienteId: Number(patientId),
    clienteId,
    nombre: filename,
    tipo: "Informe del centro",
    descripcion: `Informe de evaluación · ${servicio?.nombre || "Servicio"}`,
    notas: `Emitido y validado desde datos de evaluación el ${formatDate(todayIso())}.`,
    fecha: todayIso(),
    fileName: filename,
    fileType: "application/msword",
    fileUrl,
  });

  historia.informesEvaluacion.push({
    id: Math.max(0, ...(historia.informesEvaluacion ?? []).map((informe) => informe.id)) + 1,
    nombre: filename,
    fecha: todayIso(),
    descripcion: "Validado y guardado en documentos clínicos",
    fileUrl,
    fileType: "application/msword",
    documentoId: nextDocumentId,
  });
  refreshAllViews();
  openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation", showEvaluationReport: true });
}

function saveClinicalTestFromForm(patientServiceKey) {
  const { patientId, serviceId } = parsePatientServiceKey(patientServiceKey);
  const historia = getHistoriaClinica(patientId, serviceId);
  const nextTestId = Math.max(0, ...data.historiasClinicas.flatMap((item) => (item.pruebas ?? []).map((prueba) => prueba.id))) + 1;
  const file = document.querySelector("#test-file").files[0];
  const storedFile = createStoredFile(file);

  historia.pruebas.push({
    id: nextTestId,
    nombre: document.querySelector("#test-name").value || "Prueba sin nombre",
    fecha: document.querySelector("#test-date").value || new Date().toISOString().slice(0, 10),
    resultado: document.querySelector("#test-result").value || "Sin resultado registrado",
    interpretacion: document.querySelector("#test-interpretation").value || "Sin interpretación registrada",
    archivos: storedFile
      ? [
          {
            id: getNextClinicalTestFileId(),
            nombre: file.name,
            descripcion: document.querySelector("#test-file-description").value || "Archivo asociado a la prueba",
            fecha: new Date().toISOString().slice(0, 10),
            ...storedFile,
          },
        ]
      : [],
  });

  openPatientClinicalHistory(patientId, { serviceId });
}

function saveClinicalTestEditFromForm(form) {
  const { patientId, serviceId } = parsePatientServiceKey(form.dataset.clinicalTestEdit);
  const testId = Number(form.dataset.testId);
  const historia = getHistoriaClinica(patientId, serviceId);
  const prueba = historia.pruebas.find((item) => item.id === testId);
  if (!prueba) return;

  prueba.nombre = form.elements.nombre.value || "Prueba sin nombre";
  prueba.fecha = form.elements.fecha.value || new Date().toISOString().slice(0, 10);
  prueba.resultado = form.elements.resultado.value || "Sin resultado registrado";
  prueba.interpretacion = form.elements.interpretacion.value || "Sin interpretación registrada";
  if (!prueba.archivos) prueba.archivos = [];

  const file = form.elements.archivo.files[0];
  const storedFile = createStoredFile(file);
  if (storedFile) {
    prueba.archivos.push({
      id: getNextClinicalTestFileId(),
      nombre: file.name,
      descripcion: form.elements.archivoDescripcion.value || "Archivo asociado a la prueba",
      fecha: new Date().toISOString().slice(0, 10),
      ...storedFile,
    });
  }

  openPatientClinicalHistory(patientId, { serviceId });
}

function saveClinicalSessionFromForm(patientServiceKey) {
  const { patientId, serviceId } = parsePatientServiceKey(patientServiceKey);
  const paciente = getPaciente(Number(patientId));
  if (!paciente) return;
  const assignment = getPrimaryPatientServiceAssignment(patientId, serviceId);

  const nextSessionId = Math.max(0, ...data.sesiones.map((sesion) => sesion.id)) + 1;
  const videoFile = document.querySelector("#session-video").files[0];
  const videoDescription = document.querySelector("#session-video-description").value;

  data.sesiones.push({
    id: nextSessionId,
    pacienteId: paciente.id,
    servicioId: serviceId,
    profesionalId: assignment?.profesionalId ?? null,
    fecha: document.querySelector("#session-date").value || new Date().toISOString().slice(0, 10),
    especialidad: document.querySelector("#session-specialty").value,
    motivo: document.querySelector("#session-reason").value || "Sesión clínica",
    tratamiento: document.querySelector("#session-treatment").value || "Sin intervención registrada",
    observaciones: document.querySelector("#session-observations").value || "Sin observaciones registradas",
    videos: videoFile
      ? [
          {
            id: Date.now(),
            nombre: videoFile.name,
            descripcion: videoDescription || "Vídeo de seguimiento de la sesión",
          },
        ]
      : [],
  });

  renderMetrics();
  renderSesiones();
  renderClinicalDashboard();
  renderRecentActivity();
  openPatientClinicalHistory(patientId, { serviceId });
}

function refreshAllViews() {
  renderMetrics();
  renderClientes();
  renderClinicas();
  renderClinicalDashboard();
  renderPacientes();
  renderOtrosContactos();
  renderSesiones();
  renderFacturas();
  renderDocumentos();
  renderRecentActivity();
}

function deletePatientCascade(patientId) {
  const id = Number(patientId);
  data.pacientes = data.pacientes.filter((paciente) => paciente.id !== id);
  data.sesiones = data.sesiones.filter((sesion) => sesion.pacienteId !== id);
  data.documentos = data.documentos.filter((documento) => documento.pacienteId !== id);
  data.historiasClinicas = data.historiasClinicas.filter((historia) => historia.pacienteId !== id);
  data.pacienteServicios = data.pacienteServicios.filter((item) => item.pacienteId !== id);
  data.citas = data.citas.filter((cita) => cita.pacienteId !== id);
  data.horariosFijos = data.horariosFijos.filter((horario) => horario.pacienteId !== id);
  data.otrosContactos = data.otrosContactos.filter((contacto) => contacto.pacienteId !== id);
}

function deleteClientCascade(clientId) {
  const id = Number(clientId);
  data.pacientes.filter((paciente) => paciente.clienteId === id).forEach((paciente) => deletePatientCascade(paciente.id));
  data.documentos = data.documentos.filter((documento) => documento.clienteId !== id);
  data.otrosContactos = data.otrosContactos.filter((contacto) => contacto.clienteId !== id);
  data.clientes = data.clientes.filter((cliente) => cliente.id !== id);
}

function deleteProfessionalCascade(professionalId) {
  const id = Number(professionalId);
  const professional = getProfesional(id);
  const professionalName = professional ? getProfesionalNombre(professional) : "Profesional eliminado";
  data.documentosProfesionales = data.documentosProfesionales.filter((documento) => documento.profesionalId !== id);
  data.citas = data.citas.filter((cita) => cita.profesionalId !== id);
  data.horariosFijos = data.horariosFijos.filter((horario) => horario.profesionalId !== id);
  data.pacienteServicios.forEach((assignment) => {
    ensureProfessionalHistory(assignment);
    assignment.historialProfesionales.forEach((entry) => {
      if (entry.profesionalId === id && !entry.nombre) entry.nombre = professionalName;
    });
    if (assignment.profesionalId === id) {
      const currentOpenEntry = assignment.historialProfesionales.find((entry) => entry.profesionalId === id && !entry.hasta);
      if (currentOpenEntry) {
        currentOpenEntry.hasta = todayIso();
        currentOpenEntry.motivoSalida = "Profesional eliminado del centro";
      }
      assignment.profesionalId = null;
    }
  });
  data.usuariosApp = data.usuariosApp.filter((usuario) => usuario.profesionalId !== id);
  data.profesionales = data.profesionales.filter((profesional) => profesional.id !== id);
}

function deleteClinicCascade(clinicId) {
  const id = Number(clinicId);
  data.clientes.filter((cliente) => cliente.clinicaId === id).forEach((cliente) => deleteClientCascade(cliente.id));
  data.profesionales.filter((profesional) => profesional.clinicaId === id).forEach((profesional) => deleteProfessionalCascade(profesional.id));
  const serviceIds = data.servicios.filter((servicio) => servicio.clinicaId === id).map((servicio) => servicio.id);
  data.pacienteServicios = data.pacienteServicios.filter((item) => !serviceIds.includes(item.servicioId));
  data.servicios = data.servicios.filter((servicio) => servicio.clinicaId !== id);
  data.clinicas = data.clinicas.filter((clinica) => clinica.id !== id);
}

function deleteRecord(type, id) {
  const messages = {
    cliente: "¿Eliminar este cliente? Sus pacientes y documentos asociados también se quitarán. Las facturas no se eliminarán.",
    paciente: "¿Eliminar este paciente? Se quitarán sus sesiones, historia clínica, servicios y documentos. Las facturas no se eliminarán.",
    clinica: "¿Eliminar este centro? Se quitarán sus clientes, pacientes, profesionales y servicios. Las facturas no se eliminarán.",
    servicio: "¿Eliminar este servicio? Se quitará también de los pacientes que lo tengan asignado.",
    profesional: "¿Eliminar este profesional? Se quitará también su documentación.",
    documento: "¿Eliminar este documento?",
    "documento-profesional": "¿Eliminar este documento del profesional?",
    sesion: "¿Eliminar esta sesión?",
    objetivo: "¿Eliminar este objetivo?",
    prueba: "¿Eliminar esta prueba aplicada?",
    "paciente-servicio": "¿Quitar este servicio del paciente?",
    "otro-contacto": "¿Eliminar este contacto relacionado?",
  };

  if (!window.confirm(messages[type] || "¿Eliminar este registro?")) return;

  if (type === "cliente") deleteClientCascade(id);
  if (type === "paciente") deletePatientCascade(id);
  if (type === "clinica") deleteClinicCascade(id);
  if (type === "servicio") {
    const serviceId = Number(id);
    data.servicios = data.servicios.filter((servicio) => servicio.id !== serviceId);
    data.pacienteServicios = data.pacienteServicios.filter((item) => item.servicioId !== serviceId);
    data.citas = data.citas.filter((cita) => cita.servicioId !== serviceId);
    data.horariosFijos = data.horariosFijos.filter((horario) => horario.servicioId !== serviceId);
  }
  if (type === "profesional") deleteProfessionalCascade(id);
  if (type === "documento") data.documentos = data.documentos.filter((documento) => documento.id !== Number(id));
  if (type === "documento-profesional") {
    data.documentosProfesionales = data.documentosProfesionales.filter((documento) => documento.id !== Number(id));
  }
  if (type === "sesion") data.sesiones = data.sesiones.filter((sesion) => sesion.id !== Number(id));
  if (type === "objetivo") {
    const objectiveHistory = data.historiasClinicas.find((historia) =>
      historia.objetivos?.some((objetivo) => objetivo.id === Number(id)),
    );
    data.historiasClinicas.forEach((historia) => {
      historia.objetivos = historia.objetivos.filter((objetivo) => objetivo.id !== Number(id));
    });
    refreshAllViews();
    if (objectiveHistory) {
      openPatientClinicalHistory(objectiveHistory.pacienteId, {
        serviceId: objectiveHistory.servicioId,
        activeClinicalTab: "objectives",
      });
    }
    return;
  }
  if (type === "prueba") {
    data.historiasClinicas.forEach((historia) => {
      historia.pruebas = (historia.pruebas ?? []).filter((prueba) => prueba.id !== Number(id));
    });
  }
  if (type === "area-evaluacion") {
    const evaluationAreaHistory = data.historiasClinicas.find((historia) =>
      historia.areasEvaluacion?.some((area) => area.id === Number(id)),
    );
    data.historiasClinicas.forEach((historia) => {
      historia.areasEvaluacion = (historia.areasEvaluacion ?? []).filter((area) => area.id !== Number(id));
    });
    refreshAllViews();
    if (evaluationAreaHistory) {
      openPatientClinicalHistory(evaluationAreaHistory.pacienteId, {
        serviceId: evaluationAreaHistory.servicioId,
        activeClinicalTab: "evaluation",
      });
    }
    return;
  }

  if (type === "otro-contacto") {
    data.otrosContactos = data.otrosContactos.filter((contacto) => contacto.id !== Number(id));
  }
  if (type === "paciente-servicio") {
    const [patientId, serviceId] = String(id).split(":").map(Number);
    data.pacienteServicios = data.pacienteServicios.filter(
      (item) => item.pacienteId !== patientId || item.servicioId !== serviceId,
    );
    data.citas = data.citas.filter((cita) => cita.pacienteId !== patientId || cita.servicioId !== serviceId);
    data.sesiones = data.sesiones.filter((sesion) => sesion.pacienteId !== patientId || sesion.servicioId !== serviceId);
    data.historiasClinicas = data.historiasClinicas.filter(
      (historia) => historia.pacienteId !== patientId || historia.servicioId !== serviceId,
    );
    data.horariosFijos = data.horariosFijos.filter(
      (horario) => horario.pacienteId !== patientId || horario.servicioId !== serviceId,
    );
  }

  closeClientDetail();
  refreshAllViews();
}

function applySearch(query) {
  const normalized = normalizeSearchText(query);

  if (!normalized) {
    renderClientes();
    renderClinicas();
    renderPacientes();
    renderOtrosContactos();
    renderSesiones();
    renderFacturas();
    renderDocumentos();
    return;
  }

  const includes = (value) => normalizeSearchText(value).includes(normalized);

  renderClientes(
    data.clientes.filter((cliente) =>
      [cliente.nombre, cliente.apellidos, cliente.empresa, cliente.email, cliente.telefono, cliente.ciudad].some(includes),
    ),
  );

  renderPacientes(
    data.pacientes.filter((paciente) =>
      [paciente.nombre, paciente.apellidos, paciente.especialidad, paciente.motivo, paciente.estado].some(includes),
    ),
  );

  renderOtrosContactos(
    data.otrosContactos.filter((contacto) =>
      [contacto.nombre, contacto.apellidos, contacto.relacion, contacto.tipo, contacto.email, contacto.telefono, contacto.notas].some(includes),
    ),
  );

  renderSesiones(
    data.sesiones.filter((sesion) =>
      [sesion.fecha, sesion.especialidad, sesion.motivo, sesion.tratamiento, sesion.observaciones].some(includes),
    ),
  );

  renderFacturas(
    data.facturas.filter((factura) =>
      [factura.id, factura.fecha, factura.estado, factura.metodo, factura.total, getInvoicePatientNames(factura), getClienteNombre(getCliente(factura.clienteId))].some(includes),
    ),
  );

  renderDocumentos(
    data.documentos.filter((documento) =>
      [documento.nombre, documento.tipo, documento.fecha].some(includes),
    ),
  );
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => switchSection(item.dataset.section));
});

document.querySelectorAll(".workspace-card").forEach((item) => {
  item.addEventListener("click", () => switchSection(item.dataset.section));
});

document.querySelectorAll("[data-section-link]").forEach((item) => {
  item.addEventListener("click", () => switchSection(item.dataset.sectionLink));
});

document.querySelector("#global-search").addEventListener("input", (event) => {
  applySearch(event.target.value);
});

document.querySelector("#dashboard").addEventListener("click", (event) => {
  const pendingLink = event.target.closest("[data-pending-list]");
  if (pendingLink) {
    openPendingList(pendingLink.dataset.pendingList);
  }
});

document.querySelector("#dashboard").addEventListener("keydown", (event) => {
  const pendingLink = event.target.closest("[data-pending-list]");
  if (pendingLink && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openPendingList(pendingLink.dataset.pendingList);
  }
});

document.querySelector("#show-google-settings").addEventListener("click", () => {
  showGoogleCalendarSettingsPanel();
});

document.querySelector("#google-calendar-settings").addEventListener("submit", (event) => {
  if (!event.target.matches("#google-calendar-config-form")) return;

  event.preventDefault();
  const formData = new FormData(event.target);
  saveGoogleCalendarConfig({
    clientId: formData.get("clientId") || "",
    apiKey: formData.get("apiKey") || "",
  });
  googleCalendarState.gapiReady = false;
  googleCalendarState.gisReady = false;
  renderGoogleCalendarSettings();
  renderGoogleCalendarView();
});

document.querySelector("#google-calendar-settings").addEventListener("click", (event) => {
  const connectButton = event.target.closest("[data-google-connect]");
  if (connectButton) {
    connectGoogleCalendarForProfessional(connectButton.dataset.googleConnect);
    return;
  }

  const importButton = event.target.closest("[data-google-import]");
  if (importButton) {
    importGoogleEventsForProfessional(importButton.dataset.googleImport);
    return;
  }

  const syncButton = event.target.closest("[data-google-sync]");
  if (syncButton) {
    syncPendingGoogleEventsForProfessional(syncButton.dataset.googleSync);
  }
});

document.querySelector("#google-calendar-view").addEventListener("click", (event) => {
  const previewButton = event.target.closest("[data-google-preview]");
  if (!previewButton) return;

  googleCalendarState.previewProfessionalId = Number(previewButton.dataset.googlePreview);
  renderGoogleCalendarView();
});

document.addEventListener(
  "click",
  (event) => {
    const deleteButton = event.target.closest("[data-delete-type]");
    if (!deleteButton) return;

    event.preventDefault();
    event.stopPropagation();
    deleteRecord(deleteButton.dataset.deleteType, deleteButton.dataset.deleteId);
  },
  true,
);

document.addEventListener("click", (event) => {
  const invoicePdfButton = event.target.closest("[data-invoice-pdf]");
  if (invoicePdfButton) {
    event.preventDefault();
    event.stopPropagation();
    openInvoicePdfPreview(invoicePdfButton.dataset.invoicePdf);
    return;
  }

  const previewCloseButton = event.target.closest("[data-close-document-preview]");
  if (previewCloseButton) {
    closeDocumentPreview();
    return;
  }

  const previewButton = event.target.closest("[data-file-action][data-preview-document-id]");
  if (previewButton) {
    event.preventDefault();
    openDocumentPreview(previewButton.dataset.previewKind, previewButton.dataset.previewDocumentId);
    return;
  }

  if (event.target.closest("[data-file-action]")) return;
  if (event.target.closest("button")) return;
  if (event.target.closest("input, textarea, select, label, form")) return;

  const fileCard = event.target.closest("[data-preview-card]");
  if (!fileCard) return;

  openDocumentPreview(fileCard.dataset.previewKind, fileCard.dataset.previewDocumentId);
});

document.querySelector("#clinicas-list").addEventListener("submit", (event) => {
  if (event.target.matches("[data-clinic-form]")) {
    event.preventDefault();
    saveClinicSettings(event.target);
  }

  if (event.target.matches("[data-service-form]")) {
    event.preventDefault();
    saveNewServiceFromForm(event.target);
  }

  if (event.target.matches("[data-professional-form]")) {
    event.preventDefault();
    saveNewProfessionalFromForm(event.target);
  }

  if (event.target.matches("#new-clinic-form")) {
    event.preventDefault();
    saveNewClinicFromForm();
  }
});

document.querySelector("#show-new-clinic-form").addEventListener("click", (event) => {
  const form = document.querySelector("#new-clinic-form");
  if (!form) return;
  form.hidden = false;
  event.currentTarget.hidden = true;
  form.querySelector("#new-clinic-name")?.focus();
});

document.querySelector("#clinicas-list").addEventListener("click", (event) => {
  if (event.target.matches("#hide-new-clinic-form")) {
    const form = document.querySelector("#new-clinic-form");
    const showButton = document.querySelector("#show-new-clinic-form");
    if (!form) return;
    form.hidden = true;
    form.reset();
    if (showButton) showButton.hidden = false;
    return;
  }

  const card = event.target.closest("[data-clinic-id]");
  if (card) openClinicDetail(card.dataset.clinicId);
});

document.querySelector("#clinicas-list").addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-clinic-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openClinicDetail(card.dataset.clinicId);
  }
});

document.querySelector("#clientes-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-client-id]");
  if (card) openClientDetail(card.dataset.clientId);
});

document.querySelector("#clientes-list").addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-client-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openClientDetail(card.dataset.clientId);
  }
});

document.querySelector("#pacientes-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-patient-id]");
  if (card) openPatientDetail(card.dataset.patientId);
});

document.querySelector("#pacientes-list").addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-patient-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openPatientDetail(card.dataset.patientId);
  }
});

document.querySelector("#otros-contactos-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-contact-id]");
  if (card) openOtherContactDetail(card.dataset.contactId);
});

document.querySelector("#otros-contactos-list").addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-contact-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openOtherContactDetail(card.dataset.contactId);
  }
});

document.querySelector("#standalone-contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  saveStandaloneContactFromForm(event.target);
});

document.querySelector("#show-standalone-contact-form").addEventListener("click", (event) => {
  const form = document.querySelector("#standalone-contact-form");
  if (!form) return;
  form.hidden = false;
  event.currentTarget.hidden = true;
  form.querySelector("input[name='nombre']")?.focus();
});

document.querySelector("#hide-standalone-contact-form").addEventListener("click", () => {
  const form = document.querySelector("#standalone-contact-form");
  const showButton = document.querySelector("#show-standalone-contact-form");
  if (!form) return;
  form.hidden = true;
  form.reset();
  if (showButton) showButton.hidden = false;
});

document.addEventListener(
  "click",
  (event) => {
    const patientNavAction = event.target.closest(".patient-detail-nav .patient-nav-item");
    if (!patientNavAction) return;

    try {
      if (patientNavAction.dataset.patientLink) openPatientDetail(patientNavAction.dataset.patientLink);
      if (patientNavAction.dataset.patientSchedule) openPatientScheduleDetail(patientNavAction.dataset.patientSchedule);
      if (patientNavAction.dataset.clinicalHistory) {
        const { patientId, serviceId } = parsePatientServiceKey(patientNavAction.dataset.clinicalHistory);
        openPatientClinicalHistory(patientId, { serviceId });
      }
      if (patientNavAction.dataset.patientHistoryNav) {
        const { patientId, serviceId } = parsePatientServiceKey(patientNavAction.dataset.patientHistoryNav);
        openPatientClinicalHistory(patientId, { serviceId });
      }
      if (patientNavAction.dataset.patientReports) openPatientClinicalReports(patientNavAction.dataset.patientReports);
      if (patientNavAction.dataset.clientLink) openClientDetail(patientNavAction.dataset.clientLink);
    } catch (error) {
      console.error("No se pudo navegar desde la ficha del paciente", error);
    }
  },
  true,
);

document.querySelector("#client-detail-modal").addEventListener("click", (event) => {
  if (event.target.matches("[data-close-detail]")) {
    closeClientDetail();
    return;
  }

  const patientNavAction = event.target.closest(".patient-detail-nav .patient-nav-item");
  if (patientNavAction) {
    try {
      if (patientNavAction.dataset.patientLink) openPatientDetail(patientNavAction.dataset.patientLink);
      if (patientNavAction.dataset.patientSchedule) openPatientScheduleDetail(patientNavAction.dataset.patientSchedule);
      if (patientNavAction.dataset.clinicalHistory) {
        const { patientId, serviceId } = parsePatientServiceKey(patientNavAction.dataset.clinicalHistory);
        openPatientClinicalHistory(patientId, { serviceId });
      }
      if (patientNavAction.dataset.patientHistoryNav) {
        const { patientId, serviceId } = parsePatientServiceKey(patientNavAction.dataset.patientHistoryNav);
        openPatientClinicalHistory(patientId, { serviceId });
      }
      if (patientNavAction.dataset.patientReports) openPatientClinicalReports(patientNavAction.dataset.patientReports);
      if (patientNavAction.dataset.clientLink) openClientDetail(patientNavAction.dataset.clientLink);
    } catch (error) {
      console.error("No se pudo navegar desde la ficha del paciente", error);
    }
    return;
  }

  const patientLink = event.target.closest("[data-patient-link]");
  if (patientLink) {
    openPatientDetail(patientLink.dataset.patientLink);
    return;
  }

  const clinicalHistoryLink = event.target.closest("[data-clinical-history]");
  if (clinicalHistoryLink) {
    const { patientId, serviceId } = parsePatientServiceKey(clinicalHistoryLink.dataset.clinicalHistory);
    openPatientClinicalHistory(patientId, { serviceId });
    return;
  }

  const editClinicalTestButton = event.target.closest("[data-edit-clinical-test]");
  if (editClinicalTestButton) {
    const { patientId, serviceId } = parsePatientServiceKey(editClinicalTestButton.dataset.editClinicalTestPatient);
    openPatientClinicalHistory(patientId, {
      serviceId,
      editTestId: Number(editClinicalTestButton.dataset.editClinicalTest),
    });
    return;
  }

  const cancelClinicalTestEditButton = event.target.closest("[data-cancel-clinical-test-edit]");
  if (cancelClinicalTestEditButton) {
    const { patientId, serviceId } = parsePatientServiceKey(cancelClinicalTestEditButton.dataset.cancelClinicalTestEdit);
    openPatientClinicalHistory(patientId, { serviceId });
    return;
  }

  const showEvaluationAreaFormButton = event.target.closest("[data-show-evaluation-area-form]");
  if (showEvaluationAreaFormButton) {
    const { patientId, serviceId } = parsePatientServiceKey(showEvaluationAreaFormButton.dataset.showEvaluationAreaForm);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation", showEvaluationAreaForm: true, showEvaluationAreaSuggestions: false });
    return;
  }

  const hideEvaluationAreaFormButton = event.target.closest("[data-hide-evaluation-area-form]");
  if (hideEvaluationAreaFormButton) {
    const { patientId, serviceId } = parsePatientServiceKey(hideEvaluationAreaFormButton.dataset.hideEvaluationAreaForm);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
    return;
  }

  const suggestEvaluationAreasButton = event.target.closest("[data-suggest-evaluation-areas]");
  if (suggestEvaluationAreasButton) {
    const { patientId, serviceId } = parsePatientServiceKey(suggestEvaluationAreasButton.dataset.suggestEvaluationAreas);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation", showEvaluationAreaForm: false, showEvaluationAreaSuggestions: true });
    return;
  }

  const cancelEvaluationAreaSuggestionsButton = event.target.closest("[data-cancel-evaluation-area-suggestions]");
  if (cancelEvaluationAreaSuggestionsButton) {
    const { patientId, serviceId } = parsePatientServiceKey(cancelEvaluationAreaSuggestionsButton.dataset.cancelEvaluationAreaSuggestions);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
    return;
  }

  const editEvaluationAreaButton = event.target.closest("[data-edit-evaluation-area]");
  if (editEvaluationAreaButton) {
    const { patientId, serviceId } = parsePatientServiceKey(editEvaluationAreaButton.dataset.editEvaluationAreaPatient);
    openPatientClinicalHistory(patientId, {
      serviceId,
      activeClinicalTab: "evaluation",
      editEvaluationAreaId: Number(editEvaluationAreaButton.dataset.editEvaluationArea),
    });
    return;
  }

  const cancelEvaluationAreaEditButton = event.target.closest("[data-cancel-evaluation-area-edit]");
  if (cancelEvaluationAreaEditButton) {
    const { patientId, serviceId } = parsePatientServiceKey(cancelEvaluationAreaEditButton.dataset.cancelEvaluationAreaEdit);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
    return;
  }

  const showAiObjectivesButton = event.target.closest("[data-show-ai-objectives]");
  if (showAiObjectivesButton) {
    const { patientId, serviceId } = parsePatientServiceKey(showAiObjectivesButton.dataset.showAiObjectives);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives", showAiObjectiveProposal: true });
    return;
  }

  const showObjectiveFormButton = event.target.closest("[data-show-objective-form]");
  if (showObjectiveFormButton) {
    const { patientId, serviceId } = parsePatientServiceKey(showObjectiveFormButton.dataset.showObjectiveForm);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives", showObjectiveForm: true });
    return;
  }

  const hideObjectiveFormButton = event.target.closest("[data-hide-objective-form]");
  if (hideObjectiveFormButton) {
    const { patientId, serviceId } = parsePatientServiceKey(hideObjectiveFormButton.dataset.hideObjectiveForm);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
    return;
  }

  const showPlanningReportButton = event.target.closest("[data-show-planning-report]");
  if (showPlanningReportButton) {
    const { patientId, serviceId } = parsePatientServiceKey(showPlanningReportButton.dataset.showPlanningReport);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives", showPlanningReport: true });
    return;
  }

  const hidePlanningReportButton = event.target.closest("[data-hide-planning-report]");
  if (hidePlanningReportButton) {
    const { patientId, serviceId } = parsePatientServiceKey(hidePlanningReportButton.dataset.hidePlanningReport);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
    return;
  }

  const showEvaluationReportButton = event.target.closest("[data-show-evaluation-report]");
  if (showEvaluationReportButton) {
    const { patientId, serviceId } = parsePatientServiceKey(showEvaluationReportButton.dataset.showEvaluationReport);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation", showEvaluationReport: true });
    return;
  }

  const hideEvaluationReportButton = event.target.closest("[data-hide-evaluation-report]");
  if (hideEvaluationReportButton) {
    const { patientId, serviceId } = parsePatientServiceKey(hideEvaluationReportButton.dataset.hideEvaluationReport);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "evaluation" });
    return;
  }

  const cancelAiObjectivesButton = event.target.closest("[data-cancel-ai-objectives]");
  if (cancelAiObjectivesButton) {
    const { patientId, serviceId } = parsePatientServiceKey(cancelAiObjectivesButton.dataset.cancelAiObjectives);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
    return;
  }

  const editObjectiveButton = event.target.closest("[data-edit-objective]");
  if (editObjectiveButton) {
    const { patientId, serviceId } = parsePatientServiceKey(editObjectiveButton.dataset.editObjectivePatient);
    openPatientClinicalHistory(patientId, {
      serviceId,
      editObjectiveId: Number(editObjectiveButton.dataset.editObjective),
    });
    return;
  }

  const cancelObjectiveEditButton = event.target.closest("[data-cancel-objective-edit]");
  if (cancelObjectiveEditButton) {
    const { patientId, serviceId } = parsePatientServiceKey(cancelObjectiveEditButton.dataset.cancelObjectiveEdit);
    openPatientClinicalHistory(patientId, { serviceId, activeClinicalTab: "objectives" });
    return;
  }

  const showClinicalTestFormButton = event.target.closest("[data-show-clinical-test-form]");
  if (showClinicalTestFormButton) {
    const form = document.querySelector("#clinical-test-form");
    if (!form) return;
    form.hidden = false;
    showClinicalTestFormButton.closest(".compact-demand-actions").hidden = true;
    form.querySelector("#test-name")?.focus();
    return;
  }

  const hideClinicalTestFormButton = event.target.closest("[data-hide-clinical-test-form]");
  if (hideClinicalTestFormButton) {
    const form = document.querySelector("#clinical-test-form");
    const showButton = document.querySelector("[data-show-clinical-test-form]");
    if (!form) return;
    form.hidden = true;
    if (showButton) showButton.closest(".compact-demand-actions").hidden = false;
    form.reset();
    return;
  }

  const patientScheduleLink = event.target.closest("[data-patient-schedule]");
  if (patientScheduleLink) {
    openPatientScheduleDetail(patientScheduleLink.dataset.patientSchedule);
    return;
  }

  const clientLink = event.target.closest("[data-client-link]");
  if (clientLink) {
    openClientDetail(clientLink.dataset.clientLink);
    return;
  }

  const invoicesLink = event.target.closest("[data-invoices-link]");
  if (invoicesLink) {
    openClientInvoices(invoicesLink.dataset.invoicesLink);
    return;
  }

  const addPatientForClient = event.target.closest("[data-add-patient-for-client]");
  if (addPatientForClient) {
    openNewPatientForm(addPatientForClient.dataset.addPatientForClient);
    return;
  }

  const professionalLink = event.target.closest("[data-professional-link]");
  if (professionalLink) {
    openProfessionalDetail(professionalLink.dataset.professionalLink);
    return;
  }

  const showServiceFormButton = event.target.closest("[data-show-service-form]");
  if (showServiceFormButton) {
    const clinicId = showServiceFormButton.dataset.showServiceForm;
    const form = document.querySelector(`[data-service-form="${clinicId}"]`);
    if (!form) return;
    form.hidden = false;
    showServiceFormButton.hidden = true;
    form.querySelector("input[name='nombre']")?.focus();
    return;
  }

  const hideServiceFormButton = event.target.closest("[data-hide-service-form]");
  if (hideServiceFormButton) {
    const form = hideServiceFormButton.closest("[data-service-form]");
    if (!form) return;
    const clinicId = form.dataset.serviceForm;
    form.hidden = true;
    form.reset();
    const showButton = document.querySelector(`[data-show-service-form="${clinicId}"]`);
    if (showButton) showButton.hidden = false;
    return;
  }

  const showProfessionalFormButton = event.target.closest("[data-show-professional-form]");
  if (showProfessionalFormButton) {
    const clinicId = showProfessionalFormButton.dataset.showProfessionalForm;
    const form = document.querySelector(`[data-professional-form="${clinicId}"]`);
    if (!form) return;
    form.hidden = false;
    showProfessionalFormButton.hidden = true;
    form.querySelector("input[name='nombre']")?.focus();
    return;
  }

  const hideProfessionalFormButton = event.target.closest("[data-hide-professional-form]");
  if (hideProfessionalFormButton) {
    const form = hideProfessionalFormButton.closest("[data-professional-form]");
    if (!form) return;
    const clinicId = form.dataset.professionalForm;
    form.hidden = true;
    form.reset();
    const showButton = document.querySelector(`[data-show-professional-form="${clinicId}"]`);
    if (showButton) showButton.hidden = false;
    return;
  }

  const openGoogleSettingsButton = event.target.closest("[data-open-google-settings]");
  if (openGoogleSettingsButton) {
    closeClientDetail();
    switchSection("google-calendar");
    showGoogleCalendarSettingsPanel(true);
    return;
  }

  const editClientBillingButton = event.target.closest("[data-edit-client-billing]");
  if (editClientBillingButton) {
    const cliente = getCliente(Number(editClientBillingButton.dataset.editClientBilling));
    if (!cliente) return;
    cliente.facturacionIgualCliente = false;
    cliente.facturacion = {
      nombreFiscal: cliente.facturacion?.nombreFiscal || cliente.empresa || getClienteNombre(cliente),
      nif: cliente.facturacion?.nif || "",
      direccion: cliente.facturacion?.direccion || cliente.direccion,
      ciudad: cliente.facturacion?.ciudad || cliente.ciudad,
      provincia: cliente.facturacion?.provincia || cliente.provincia,
      codigoPostal: cliente.facturacion?.codigoPostal || cliente.codigoPostal,
      pais: cliente.facturacion?.pais || cliente.pais,
    };
    openClientDetail(cliente.id);
  }

  const editPatientContactButton = event.target.closest("[data-edit-patient-contact]");
  if (editPatientContactButton) {
    const contacto = getOtroContacto(Number(editPatientContactButton.dataset.editPatientContact));
    if (!contacto) return;
    openPatientDetail(contacto.pacienteId, { editContactId: contacto.id });
    return;
  }

  const cancelContactEditButton = event.target.closest("[data-cancel-contact-edit]");
  if (cancelContactEditButton) {
    openPatientDetail(cancelContactEditButton.dataset.cancelContactEdit);
    return;
  }

  const showPatientContactFormButton = event.target.closest("[data-show-patient-contact-form]");
  if (showPatientContactFormButton) {
    const patientId = showPatientContactFormButton.dataset.showPatientContactForm;
    const wrapper = document.querySelector(`[data-patient-contact-form-wrapper="${patientId}"]`);
    if (!wrapper) return;
    wrapper.hidden = !wrapper.hidden;
    showPatientContactFormButton.textContent = wrapper.hidden ? "Añadir contacto relacionado" : "Ocultar formulario";
    if (!wrapper.hidden) wrapper.querySelector("input[name='nombre']")?.focus();
    return;
  }

  const googleConnectButton = event.target.closest("[data-google-connect]");
  if (googleConnectButton) {
    connectGoogleCalendarForProfessional(googleConnectButton.dataset.googleConnect);
  }

  const googleImportButton = event.target.closest("[data-google-import]");
  if (googleImportButton) {
    importGoogleEventsForProfessional(googleImportButton.dataset.googleImport);
  }

  const googleSyncButton = event.target.closest("[data-google-sync]");
  if (googleSyncButton) {
    syncPendingGoogleEventsForProfessional(googleSyncButton.dataset.googleSync);
  }

  const openAgendaButton = event.target.closest("[data-open-patient-agenda]");
  if (openAgendaButton) {
    const [patientId, serviceId] = openAgendaButton.dataset.openPatientAgenda.split(":");
    openPatientAgenda(patientId, serviceId);
  }

  const agendaProfessionalButton = event.target.closest("[data-agenda-professional]");
  if (agendaProfessionalButton) {
    const [patientId, serviceId, professionalId] = agendaProfessionalButton.dataset.agendaProfessional.split(":");
    openPatientAgenda(patientId, serviceId, professionalId);
  }

  const createAppointmentButton = event.target.closest("[data-create-appointment]");
  if (createAppointmentButton) {
    const [patientId, serviceId, professionalId, date, time] = createAppointmentButton.dataset.createAppointment.split("|");
    createAppointmentFromAgenda(patientId, serviceId, professionalId, date, time);
  }

  const createFixedScheduleButton = event.target.closest("[data-create-fixed-schedule]");
  if (createFixedScheduleButton) {
    const [patientId, serviceId, professionalId, date, time] = createFixedScheduleButton.dataset.createFixedSchedule.split("|");
    createFixedScheduleFromAgenda(patientId, serviceId, professionalId, date, time);
  }

  const sectionLink = event.target.closest("[data-section-link]");
  if (sectionLink) {
    closeClientDetail();
    switchSection(sectionLink.dataset.sectionLink);
  }

  if (event.target.matches("#show-document-form")) {
    const form = document.querySelector("#attachment-form");
    form.hidden = !form.hidden;
    event.target.textContent = form.hidden ? "Adjuntar nuevo documento" : "Ocultar formulario";
  }

  if (event.target.matches("#show-professional-document-form")) {
    const form = document.querySelector("#professional-document-form");
    form.hidden = !form.hidden;
    event.target.textContent = form.hidden ? "Adjuntar nuevo documento" : "Ocultar formulario";
  }

  if (event.target.matches("#show-professional-photo-form")) {
    const form = document.querySelector("#professional-photo-form");
    form.hidden = !form.hidden;
    event.target.textContent = form.hidden ? (getProfessionalPhoto(form.dataset.professionalPhoto) ? "Cambiar foto" : "Añadir foto") : "Ocultar formulario";
  }

});

document.querySelector("#client-detail-modal").addEventListener("change", (event) => {
  if (event.target.matches("#professional-photo-file") && event.target.files?.length) {
    alert("La foto debe ser profesional, sobre fondo blanco y con el uniforme del centro.");
    return;
  }

  const clientClinicSelector = event.target.closest("[data-client-clinic]");
  if (clientClinicSelector) {
    const cliente = getCliente(Number(clientClinicSelector.dataset.clientClinic));
    if (!cliente) return;
    cliente.clinicaId = Number(clientClinicSelector.value);
    renderClientes();
    renderPacientes();
    renderClinicalDashboard();
    openClientDetail(cliente.id);
    return;
  }

  if (event.target.matches("#new-patient-client")) {
    const cliente = getCliente(Number(event.target.value));
    const clinica = getClinica(cliente?.clinicaId);
    document.querySelector("#new-patient-clinic").value = clinica?.nombre ?? "";
    return;
  }

  if (event.target.matches("#new-client-same-billing")) {
    const sameBilling = event.target.checked;
    const fiscalFields = document.querySelector("#new-client-fiscal-fields");
    if (fiscalFields) fiscalFields.hidden = sameBilling;
    return;
  }

  if (event.target.matches("#intake-same-billing")) {
    const sameBilling = event.target.checked;
    const fiscalFields = document.querySelector("#intake-fiscal-fields");
    if (fiscalFields) fiscalFields.hidden = sameBilling;
    return;
  }

  const filterWrap = event.target.closest("[data-invoice-filters]");
  if (!filterWrap) return;

  openClientInvoices(filterWrap.dataset.invoiceFilters, {
    dateFrom: document.querySelector("#invoice-date-from-filter").value,
    dateTo: document.querySelector("#invoice-date-to-filter").value,
    patientId: document.querySelector("#invoice-patient-filter").value,
    status: document.querySelector("#invoice-status-filter").value,
  });
});

document.querySelector("#client-detail-modal").addEventListener("input", (event) => {
  const clientNotesArea = event.target.closest("[data-client-notes-auto]");
  if (clientNotesArea) {
    autoSaveClientNotes(clientNotesArea);
  }

  const patientBirthdateInput = event.target.closest("[data-patient-details-form] input[name='fechaNacimiento']");
  if (patientBirthdateInput) {
    const form = patientBirthdateInput.closest("[data-patient-details-form]");
    const output = document.querySelector(`[data-patient-age-output="${form?.dataset.patientDetailsForm}"]`);
    if (output) output.textContent = formatAge(patientBirthdateInput.value);
    const warning = form?.querySelector("[data-privacy-age-warning]");
    warning?.classList.toggle(
      "hidden",
      !needsPrivacySelfSignatureWarning(patientBirthdateInput.value, form?.dataset.patientDetailsForm),
    );
  }

  const intakeBirthdateInput = event.target.closest("#intake-patient-birthdate, #new-patient-birthdate");
  if (intakeBirthdateInput) {
    const form = intakeBirthdateInput.closest("form");
    const warning = form?.querySelector("[data-privacy-age-warning]");
    warning?.classList.toggle("hidden", !needsPrivacySelfSignatureWarning(intakeBirthdateInput.value));
  }

});

document.querySelector("#client-detail-modal").addEventListener("submit", (event) => {
  if (event.target.matches("[data-client-details-form]")) {
    event.preventDefault();
    saveClientDetailsFromForm(event.target);
  }

  if (event.target.matches("[data-client-notes-form]")) {
    event.preventDefault();
    saveClientNotesFromForm(event.target);
  }

  if (event.target.matches("[data-attachment-form]")) {
    event.preventDefault();
    saveAttachmentDocumentFromForm(event.target);
  }

  if (event.target.matches("[data-clinic-form]")) {
    event.preventDefault();
    saveClinicSettings(event.target);
  }

  if (event.target.matches("[data-service-form]")) {
    event.preventDefault();
    saveNewServiceFromForm(event.target);
  }

  if (event.target.matches("[data-professional-form]")) {
    event.preventDefault();
    saveNewProfessionalFromForm(event.target);
  }

  if (event.target.matches("[data-app-user-permissions]")) {
    event.preventDefault();
    saveAppUserPermissionsFromForm(event.target);
  }

  if (event.target.matches("[data-create-app-user]")) {
    event.preventDefault();
    createAppUserForProfessionalFromForm(event.target);
  }

  if (event.target.matches("[data-transfer-management]")) {
    event.preventDefault();
    transferPrimaryManagementFromForm(event.target);
  }

  if (event.target.matches("#new-patient-form")) {
    event.preventDefault();
    saveNewPatientFromForm();
  }

  if (event.target.matches("[data-patient-details-form]")) {
    event.preventDefault();
    savePatientDetailsFromForm(event.target);
  }

  if (event.target.matches("#new-client-form")) {
    event.preventDefault();
    saveNewClientFromForm();
  }

  if (event.target.matches("[data-client-billing-form]")) {
    event.preventDefault();
    saveClientBillingFromForm(event.target);
  }

  if (event.target.matches("#unified-intake-form")) {
    event.preventDefault();
    saveUnifiedIntakeFromForm();
  }

  if (event.target.matches("#anamnesis-form")) {
    event.preventDefault();
    saveAnamnesisFromForm(event.target.dataset.patientHistory);
  }

  if (event.target.matches("[data-evaluation-area]")) {
    event.preventDefault();
    saveEvaluationAreaFromForm(event.target);
  }

  if (event.target.matches("[data-evaluation-area-edit]")) {
    event.preventDefault();
    saveEvaluationAreaEditFromForm(event.target);
  }

  if (event.target.matches("[data-evaluation-area-suggestions]")) {
    event.preventDefault();
    saveSuggestedEvaluationAreasFromForm(event.target);
  }

  if (event.target.matches("#clinical-objective-form")) {
    event.preventDefault();
    saveObjectiveFromForm(event.target.dataset.patientObjectives);
  }

  if (event.target.matches("[data-ai-objective-proposals]")) {
    event.preventDefault();
    saveAiObjectiveProposalsFromForm(event.target);
  }

  if (event.target.matches("[data-clinical-objective-edit]")) {
    event.preventDefault();
    saveObjectiveEditFromForm(event.target);
  }

  if (event.target.matches("[data-planning-report-form]")) {
    event.preventDefault();
    handlePlanningReportFormSubmit(event.target);
  }

  if (event.target.matches("[data-evaluation-report-form]")) {
    event.preventDefault();
    handleEvaluationReportFormSubmit(event.target);
  }

  if (event.target.matches("#clinical-test-form")) {
    event.preventDefault();
    saveClinicalTestFromForm(event.target.dataset.patientTest);
  }

  if (event.target.matches("[data-clinical-test-edit]")) {
    event.preventDefault();
    saveClinicalTestEditFromForm(event.target);
  }

  if (event.target.matches("#patient-service-form")) {
    event.preventDefault();
    savePatientServiceFromForm(event.target.dataset.patientService);
  }

  if (event.target.matches("[data-service-professional]")) {
    event.preventDefault();
    saveServiceProfessionalFromForm(event.target);
  }

  if (event.target.matches("[data-patient-contact]")) {
    event.preventDefault();
    savePatientContactFromForm(event.target);
  }

  if (event.target.matches("[data-patient-contact-edit]")) {
    event.preventDefault();
    savePatientContactEditFromForm(event.target);
  }

  if (event.target.matches("[data-service-schedule]")) {
    event.preventDefault();
    saveServiceScheduleFromForm(event.target);
  }

  if (event.target.matches("#professional-document-form")) {
    event.preventDefault();
    saveProfessionalDocumentFromForm(event.target.dataset.professionalDocument);
  }

  if (event.target.matches("#professional-photo-form")) {
    event.preventDefault();
    saveProfessionalPhotoFromForm(event.target.dataset.professionalPhoto);
  }

  if (event.target.matches("#clinical-session-form")) {
    event.preventDefault();
    saveClinicalSessionFromForm(event.target.dataset.patientSession);
  }

});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (document.querySelector("#document-preview-modal").classList.contains("active")) {
    closeDocumentPreview();
    return;
  }

  closeClientDetail();
});

function handlePatientNavigationHash() {
  const match = window.location.hash.match(/^#patient-(summary|agenda|history|reports)-(\d+)$/);
  if (!match) return;

  const [, section, patientId] = match;
  if (section === "summary") openPatientDetail(patientId);
  if (section === "agenda") openPatientScheduleDetail(patientId);
  if (section === "history") openPatientClinicalHistory(patientId);
  if (section === "reports") openPatientClinicalReports(patientId);
}

window.addEventListener("hashchange", handlePatientNavigationHash);

document.querySelector("#new-record-button").addEventListener("click", () => {
  openUnifiedIntakeForm();
});

document.querySelector("#add-patient-button")?.addEventListener("click", () => {
  openUnifiedIntakeForm();
});

document.querySelector("#add-client-button")?.addEventListener("click", () => {
  openUnifiedIntakeForm();
});

window.patientNavigation = {
  openSummary: openPatientDetail,
  openSchedule: openPatientScheduleDetail,
  openReports: openPatientClinicalReports,
  openHistory: (patientId) => {
    try {
      openPatientClinicalHistory(patientId);
    } catch (error) {
      console.error("No se pudo abrir la historia clínica", error);
    }
  },
  openClient: openClientDetail,
};
globalThis.patientNavigation = window.patientNavigation;

document.querySelector("#login-form")?.addEventListener("submit", handleLoginSubmit);
document.querySelector("#session-user-button")?.addEventListener("click", openCurrentUserProfile);
document.querySelector("#logout-button")?.addEventListener("click", logoutAppUser);

initAuth();
