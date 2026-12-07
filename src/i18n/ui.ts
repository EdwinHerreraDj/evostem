import type { Lang } from "@/config/routes";

/**
 * Textos compartidos (cabecera, pie, formularios, cookies, bloques comunes).
 * Los textos propios de cada página están en su vista (src/views).
 */
export const ui = {
  es: {
    "meta.defaultTitle": "Inicio",
    "meta.defaultDescription":
      "Evostem Theranostics: investigación biomédica, diagnóstico avanzado y terapias innovadoras.",
    "meta.loading": "Cargando...",

    "nav.home": "Inicio",
    "nav.about": "Quiénes somos",
    "nav.research": "Investigación",
    "nav.science": "Ciencia",
    "nav.serviceDetails": "Áreas de trabajo",
    "nav.press": "Prensa",
    "nav.team": "Equipo",
    "nav.language": "Idioma",
    "nav.contact": "Contacto",

    "footer.grantCofinanced": "Cofinanciado por la Unión Europea",
    "footer.grantMinistry": "Ministerio de Hacienda",
    "footer.grantFunds": "Fondos Europeos",
    "footer.grantJunta": "Junta de Andalucía",
    "footer.grantText1":
      "ha sido beneficiaria de una subvención cofinanciada por la Unión Europea, a través del Fondo Europeo de Desarrollo Regional (FEDER), y la Administración de la Junta de Andalucía, a través de la Consejería de Empleo, Empresa y Trabajo Autónomo, cuyo objetivo es mejorar la competitividad y la digitalización del sector comercial en Andalucía.",
    "footer.grantText2":
      "El proyecto ha impulsado el proceso de transformación digital del comercio online mediante la implantación de un software ERP, un software CRM y un software de gestión de almacenes.",
    "footer.hours": "Horario:",
    "footer.hoursValue": "Lunes - Viernes: 8.00h - 18.00h.",
    "footer.address":
      "Paseo del Emperador Carlos V, 10, local 1, 18007 Granada, España",
    "footer.links": "Enlaces de interés",
    "footer.funded": "Proyecto financiado",
    "footer.euLogo": "Logo Unión Europea",
    "footer.resilienceLogo": "Logo Resiliencia",
    "footer.latestNews": "Últimas noticias",
    "footer.news1Date": "02 Mayo 2025",
    "footer.news1": "Avances en diagnósticos personalizados",
    "footer.news2Date": "05 Mayo 2025",
    "footer.news2": "Terapias innovadoras en Oncología",
    "footer.science": "Ciencia",
    "footer.policies": "Políticas",
    "footer.cookies": "Cookies",

    "common.readMore": "Leer Más",
    "common.learnMore": "Conoce más",
    "common.howWeWork": "Cómo Trabajamos",
    "common.decorative": "Imagen decorativa",
    "common.icon": "Icono",

    "team.subtitle": "Nuestro equipo",
    "team.title1": "Conoce a Nuestros Especialistas",
    "team.title2": "en Innovación Científica",
    "team.photo": "Foto de",
    "team.role.doctor": "Médico",
    "team.role.biochemist": "Bioquímico",
    "team.role.biologist": "Biólogo",
    "team.role.pharmacistF": "Farmacéutica",
    "team.role.pharmacistM": "Farmacéutico",
    "team.role.chemist": "Químico",

    "blog.subtitle": "NUESTRO BLOG",
    "blog.title": "Últimos Artículos & Publicaciones",
    "blog.featured": "Publicación destacada",
    "blog.by": "Por: Equipo Evostem",
    "blog.comments": "Comentarios",
    "blog.post1.category": "Innovación",
    "blog.post1.date": "02 May",
    "blog.post1.title": "Avances en Diagnósticos Personalizados",
    "blog.post1.text":
      "Explora cómo los nuevos biomarcadores están transformando la detección temprana de enfermedades.",
    "blog.post2.category": "Ciencia",
    "blog.post2.date": "05 May",
    "blog.post2.title": "Terapias Innovadoras en Oncología",
    "blog.post2.text":
      "Conoce cómo estamos llevando avances científicos a tratamientos efectivos.",
    "blog.post3.category": "Colaboraciones",
    "blog.post3.date": "10 May",
    "blog.post3.title": "Impacto Global: Alianzas Estratégicas",
    "blog.post3.text":
      "Descubre cómo nuestras colaboraciones están impulsando avances en salud.",

    "form.subtitle": "CONTÁCTANOS",
    "form.title": "Solicita una Cita",
    "form.name": "Tu nombre",
    "form.email": "Tu correo electrónico",
    "form.subject": "Asunto",
    "form.phone": "Tu teléfono",
    "form.message": "Tus comentarios",
    "form.submit": "Enviar Solicitud",

    "cookies.title": "Consentimiento de Cookies",
    "cookies.text":
      "Usamos cookies para analizar el tráfico, mejorar tu experiencia y ofrecer contenido adaptado.",
    "cookies.accept": "Aceptar",
    "cookies.reject": "Rechazar",
    "cookies.configure": "Configurar",
    "cookies.modalTitle": "Panel de configuración de cookies",
    "cookies.modalIntro":
      "En este panel puedes gestionar las cookies que utilizamos en nuestra página web. Algunas son esenciales para el funcionamiento básico, mientras que otras nos permiten mejorar tu experiencia, analizar el uso del sitio o mostrar contenido relevante.",
    "cookies.examples": "Ejemplos:",
    "cookies.allow": "Permitir",
    "cookies.deny": "Rechazar",
    "cookies.personalization": "Cookies de personalización",
    "cookies.personalizationText":
      "Estas cookies permiten que el sitio recuerde tus ajustes y preferencias, como el idioma, la región o el tipo de navegador. Son útiles para adaptar la experiencia a tu forma de navegar y mantener la coherencia visual entre páginas.",
    "cookies.personalizationExamples":
      "recordar selección de idioma, preferencias de accesibilidad, mantener configuraciones de interfaz, ajustar contenido según el dispositivo.",
    "cookies.analytics": "Cookies de analítica y rendimiento",
    "cookies.analyticsText":
      "Estas cookies recopilan información anónima sobre cómo interactúas con la web, qué secciones visitas, cuánto tiempo permaneces, o si encuentras errores. Nos ayudan a mejorar la funcionalidad, optimizar el rendimiento y comprender cómo navegan los usuarios.",
    "cookies.analyticsExamples":
      "datos de Google Analytics, métricas de rendimiento, análisis de clics y navegación.",
    "cookies.ads": "Cookies de publicidad personalizada",
    "cookies.adsText":
      "Estas cookies permiten mostrar anuncios adaptados a tus intereses en nuestro sitio o en plataformas externas. Se basan en tu actividad de navegación y en tu interacción con diferentes contenidos. Si las rechazas, verás publicidad genérica sin personalización.",
    "cookies.adsExamples":
      "anuncios segmentados, seguimiento en redes sociales, campañas personalizadas.",
    "cookies.allowAll": "Permitir todas",
    "cookies.rejectAll": "Rechazar todas",
    "cookies.confirm": "Confirmar ajustes",
    "cookies.selectAll": "Debes seleccionar una opción para cada categoría.",
  },
  en: {
    "meta.defaultTitle": "Home",
    "meta.defaultDescription":
      "Evostem Theranostics: biomedical research, advanced diagnostics and innovative therapies.",
    "meta.loading": "Loading...",

    "nav.home": "Home",
    "nav.about": "About us",
    "nav.research": "Research",
    "nav.science": "Science",
    "nav.serviceDetails": "Research areas",
    "nav.press": "Press",
    "nav.team": "Team",
    "nav.language": "Language",
    "nav.contact": "Contact",

    "footer.grantCofinanced": "Co-funded by the European Union",
    "footer.grantMinistry": "Spanish Ministry of Finance",
    "footer.grantFunds": "European Funds",
    "footer.grantJunta": "Regional Government of Andalusia",
    "footer.grantText1":
      "has been awarded a grant co-funded by the European Union, through the European Regional Development Fund (ERDF), and the Regional Government of Andalusia, through the Department of Employment, Enterprise and Self-Employment, aimed at improving the competitiveness and digitalisation of the retail sector in Andalusia.",
    "footer.grantText2":
      "The project has driven the digital transformation of online commerce through the implementation of ERP software, CRM software and warehouse management software.",
    "footer.hours": "Opening hours:",
    "footer.hoursValue": "Monday - Friday: 8:00 am - 6:00 pm.",
    "footer.address":
      "Paseo del Emperador Carlos V, 10, local 1, 18007 Granada, Spain",
    "footer.links": "Useful links",
    "footer.funded": "Funded project",
    "footer.euLogo": "European Union logo",
    "footer.resilienceLogo": "Recovery and Resilience logo",
    "footer.latestNews": "Latest news",
    "footer.news1Date": "May 2, 2025",
    "footer.news1": "Advances in personalised diagnostics",
    "footer.news2Date": "May 5, 2025",
    "footer.news2": "Innovative therapies in oncology",
    "footer.science": "Science",
    "footer.policies": "Policies",
    "footer.cookies": "Cookies",

    "common.readMore": "Read More",
    "common.learnMore": "Learn more",
    "common.howWeWork": "How We Work",
    "common.decorative": "Decorative image",
    "common.icon": "Icon",

    "team.subtitle": "Our team",
    "team.title1": "Meet Our Specialists",
    "team.title2": "in Scientific Innovation",
    "team.photo": "Photo of",
    "team.role.doctor": "Physician",
    "team.role.biochemist": "Biochemist",
    "team.role.biologist": "Biologist",
    "team.role.pharmacistF": "Pharmacist",
    "team.role.pharmacistM": "Pharmacist",
    "team.role.chemist": "Chemist",

    "blog.subtitle": "OUR BLOG",
    "blog.title": "Latest Articles & Publications",
    "blog.featured": "Featured post",
    "blog.by": "By: Evostem Team",
    "blog.comments": "Comments",
    "blog.post1.category": "Innovation",
    "blog.post1.date": "02 May",
    "blog.post1.title": "Advances in Personalised Diagnostics",
    "blog.post1.text":
      "Explore how new biomarkers are transforming the early detection of disease.",
    "blog.post2.category": "Science",
    "blog.post2.date": "05 May",
    "blog.post2.title": "Innovative Therapies in Oncology",
    "blog.post2.text":
      "Find out how we are turning scientific advances into effective treatments.",
    "blog.post3.category": "Partnerships",
    "blog.post3.date": "10 May",
    "blog.post3.title": "Global Impact: Strategic Alliances",
    "blog.post3.text":
      "Discover how our partnerships are driving progress in healthcare.",

    "form.subtitle": "CONTACT US",
    "form.title": "Request an Appointment",
    "form.name": "Your name",
    "form.email": "Your email address",
    "form.subject": "Subject",
    "form.phone": "Your phone number",
    "form.message": "Your message",
    "form.submit": "Send Request",

    "cookies.title": "Cookie Consent",
    "cookies.text":
      "We use cookies to analyse traffic, improve your experience and offer tailored content.",
    "cookies.accept": "Accept",
    "cookies.reject": "Reject",
    "cookies.configure": "Settings",
    "cookies.modalTitle": "Cookie settings",
    "cookies.modalIntro":
      "In this panel you can manage the cookies used on our website. Some are essential for basic functionality, while others help us improve your experience, analyse site usage or show relevant content.",
    "cookies.examples": "Examples:",
    "cookies.allow": "Allow",
    "cookies.deny": "Reject",
    "cookies.personalization": "Personalisation cookies",
    "cookies.personalizationText":
      "These cookies allow the site to remember your settings and preferences, such as language, region or browser type. They help tailor the experience to the way you browse and keep a consistent look across pages.",
    "cookies.personalizationExamples":
      "remembering your language selection, accessibility preferences, interface settings, adapting content to your device.",
    "cookies.analytics": "Analytics and performance cookies",
    "cookies.analyticsText":
      "These cookies collect anonymous information about how you interact with the website, which sections you visit, how long you stay, or whether you encounter errors. They help us improve functionality, optimise performance and understand how users browse.",
    "cookies.analyticsExamples":
      "Google Analytics data, performance metrics, click and navigation analysis.",
    "cookies.ads": "Personalised advertising cookies",
    "cookies.adsText":
      "These cookies allow us to show ads tailored to your interests on our site or on external platforms. They are based on your browsing activity and your interaction with different content. If you reject them, you will see generic, non-personalised ads.",
    "cookies.adsExamples":
      "targeted ads, social media tracking, personalised campaigns.",
    "cookies.allowAll": "Allow all",
    "cookies.rejectAll": "Reject all",
    "cookies.confirm": "Confirm settings",
    "cookies.selectAll": "Please select an option for each category.",
  },
} as const;

export type UIKey = keyof (typeof ui)["es"];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui.es[key];
  };
}
