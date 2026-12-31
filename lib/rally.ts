export type RallyAccordionItem = {
  id: string;
  title: string;
  points: string[];
};

export type RallyIconName =
  | "users"
  | "sparkles"
  | "video"
  | "trophy"
  | "clipboard"
  | "lightbulb"
  | "leaf"
  | "impact"
  | "viability"
  | "presentation";

export const rallySubnav = [
  { label: "Sobre el rally", href: "#sobre" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Fechas", href: "#fechas" },
  { label: "Bases", href: "#bases" },
  { label: "Evaluación", href: "#evaluacion" },
  { label: "Preguntas", href: "#faq" },
];

export const rallyStats = [
  { value: "1–5", label: "integrantes por equipo" },
  { value: "2 min", label: "para presentar tu video pitch" },
  { value: "2", label: "categorías de premiación" },
];

export const rallyMilestones: Array<{
  date: string;
  dateEnd?: string;
  title: string;
  description: string;
  tag: string;
  icon: RallyIconName;
  active?: boolean;
}> = [
  {
    date: "18/08",
    dateEnd: "30/09",
    title: "Registro de equipos",
    description:
      "Abre la convocatoria para equipos estudiantiles. Lanzamiento oficial: 19 de agosto en UST Santiago de Chile.",
    tag: "Convocatoria abierta",
    icon: "users",
    active: true,
  },
  {
    date: "01/10",
    title: "Kickoff y desafíos",
    description:
      "Presentación oficial del Rally, publicación de los retos y elección del desafío por cada equipo.",
    tag: "Inicio",
    icon: "sparkles",
  },
  {
    date: "15/10",
    title: "Entrega del video",
    description:
      "Cada equipo sube su video pitch de hasta 2 minutos con la propuesta de solución al desafío.",
    tag: "Entrega",
    icon: "video",
  },
  {
    date: "21/10",
    title: "Resultados y premiación",
    description:
      "Anuncio de las propuestas reconocidas y cierre del Rally en el marco de la VII CIAS 2027.",
    tag: "Cierre del rally",
    icon: "trophy",
  },
];

export const rallySteps: Array<{
  number: string;
  title: string;
  description: string;
  icon: RallyIconName;
}> = [
  {
    number: "01",
    title: "Forma tu equipo",
    description:
      "Reúne de 1 a 5 estudiantes de cualquier disciplina, de una o varias universidades de América Latina.",
    icon: "users",
  },
  {
    number: "02",
    title: "Registra tu equipo",
    description:
      "Completa el formulario oficial con los datos de la persona responsable y de cada integrante: nombre, universidad y país.",
    icon: "clipboard",
  },
  {
    number: "03",
    title: "Elige tu desafío",
    description:
      "En el kickoff del 01/10 conocerás los retos de sostenibilidad disponibles y elegirás el que abordará tu equipo.",
    icon: "lightbulb",
  },
  {
    number: "04",
    title: "Entrega tu video",
    description:
      "Convierte tu idea en una propuesta clara: graba un video pitch de hasta 2 minutos y envíalo antes del 15/10.",
    icon: "video",
  },
];

export const rallyBases: RallyAccordionItem[] = [
  {
    id: "participantes",
    title: "Quiénes pueden participar",
    points: [
      "Estudiantes de educación superior de universidades o instituciones de América Latina, de cualquier disciplina.",
      "Equipos de 1 a 5 integrantes. Se recomienda una composición multidisciplinaria para abordar el desafío desde distintas miradas.",
      "Los integrantes pueden pertenecer a una o varias universidades y países. Cada equipo designa una persona responsable.",
      "La participación está dirigida a estudiantes de educación superior; cada persona registra su universidad y país.",
    ],
  },
  {
    id: "equipos",
    title: "Conformación de equipos",
    points: [
      "El equipo se registra completo en el formulario oficial con el nombre del equipo, institución, persona responsable y correo de contacto.",
      "Por cada integrante se registran nombre, universidad y país. Los datos deben coincidir con la información académica de las personas participantes.",
      "Un equipo puede integrar estudiantes de distintos niveles y áreas de formación, siempre que conserve un enfoque colaborativo.",
    ],
  },
  {
    id: "desafios",
    title: "Desafíos",
    points: [
      "Los desafíos son problemas reales de sostenibilidad propuestos por organizaciones aliadas, instituciones, empresas o actores del territorio.",
      "Los retos se centran en ámbitos como economía circular, energía, agua, territorio, comunidades y acción climática.",
      "Los desafíos se publican en el kickoff del 01/10/2027. Cada equipo selecciona un desafío y presenta una solución creativa y sustentable.",
      "Las universidades organizadoras y los equipos no pueden proponer desafíos propios para su propia participación.",
    ],
  },
  {
    id: "entregables",
    title: "Entregables",
    points: [
      "Un video pitch de hasta 2 minutos que explique el problema, la solución propuesta, las personas beneficiarias, el impacto esperado y la viabilidad de implementación.",
      "El video debe ser original, en español y publicado en YouTube. El enlace se registra según las instrucciones oficiales antes del 15/10/2027.",
      "La propuesta debe ser de autoría del equipo. Se solicita citar las fuentes utilizadas y declarar el uso de herramientas de inteligencia artificial.",
      "El material entregado podrá ser utilizado por la organización con fines académicos y de difusión, reconociendo siempre la autoría del equipo.",
    ],
  },
  {
    id: "premios",
    title: "Premios y reconocimientos",
    points: [
      "Se distinguirán las propuestas en dos categorías: Innovación e Impacto social.",
      "El jurado otorgará reconocimientos a los tres primeros lugares de cada categoría.",
      "Los resultados se anuncian el 21/10/2027 en el marco de la VII Conferencia Internacional América Sustentable.",
      "La organización podrá sumar distinciones o apoyos de sus instituciones aliadas manteniendo los mismos criterios de evaluación.",
    ],
  },
  {
    id: "mentores",
    title: "Mentores y acompañamiento",
    points: [
      "Personas con experiencia en innovación, sustentabilidad, ingeniería, diseño, gestión o comunicación podrán acompañar a los equipos como mentores.",
      "El rol del mentor es orientar y responder consultas puntuales. La decisión y la autoría de la propuesta siguen siendo del equipo.",
      "La organización informará en el kickoff los canales y horarios de acompañamiento disponibles.",
    ],
  },
  {
    id: "autoría",
    title: "Autoría, ética y difusión",
    points: [
      "Cada equipo conserva la autoría de su propuesta.",
      "Se descalificarán las propuestas que incurran en plagio o presenten materiales de terceros sin la atribución correspondiente.",
      "El uso de inteligencia artificial debe declararse y no reemplaza el trabajo, el análisis ni la autoría del equipo.",
      "La organización podrá difundir videos y materiales de las propuestas con fines académicos y de divulgación, indicando siempre el crédito correspondiente.",
    ],
  },
];

export const rallyCriteria: Array<{
  n: string;
  title: string;
  description: string;
  icon: RallyIconName;
}> = [
  {
    n: "01",
    title: "Innovación",
    description:
      "Originalidad y grado de novedad de la solución frente al problema planteado.",
    icon: "sparkles",
  },
  {
    n: "02",
    title: "Impacto social",
    description:
      "Beneficio concreto para comunidades, territorios y personas en América Latina.",
    icon: "impact",
  },
  {
    n: "03",
    title: "Sustentabilidad",
    description:
      "Prefactibilidad económica y social, con una mirada clara de sustentabilidad ambiental.",
    icon: "leaf",
  },
  {
    n: "04",
    title: "Viabilidad técnica",
    description:
      "Posibilidad real de implementar la propuesta con los recursos y capacidades disponibles.",
    icon: "viability",
  },
  {
    n: "05",
    title: "Presentación",
    description:
      "Claridad, evidencia y calidad narrativa del video pitch para comunicar la propuesta.",
    icon: "presentation",
  },
];

export const rallyFaqs: RallyAccordionItem[] = [
  {
    id: "faq-disciplina",
    title: "¿Necesito estudiar ingeniería o una carrera técnica?",
    points: [
      "No. El Rally Sustentable está abierto a estudiantes de cualquier disciplina. La diversidad de miradas es parte del valor de los equipos.",
    ],
  },
  {
    id: "faq-individual",
    title: "¿Puedo participar solo o con un equipo pequeño?",
    points: [
      "Sí. Cada equipo puede estar formado por 1 a 5 estudiantes. Si el desafío lo requiere, puedes sumar integrantes de otras universidades o países.",
    ],
  },
  {
    id: "faq-modalidad",
    title: "¿El Rally es presencial o virtual?",
    points: [
      "El Rally se desarrolla en formato híbrido, con actividades en línea y encuentros en las sedes de la red. El lanzamiento oficial es el 19 de agosto de 2027 en UST Santiago de Chile.",
    ],
  },
  {
    id: "faq-entrega",
    title: "¿Qué debo entregar para participar?",
    points: [
      "Un video pitch de hasta 2 minutos publicado en YouTube, que presente el problema, la solución, el impacto y la viabilidad de tu propuesta. El enlace se entrega antes del 15 de octubre de 2027.",
    ],
  },
  {
    id: "faq-postulacion",
    title: "¿Dónde registro a mi equipo?",
    points: [
      "En el formulario oficial de registro de equipos disponible en esta web. Completa los datos de la persona responsable y de cada integrante hasta el 30 de septiembre de 2027.",
    ],
  },
  {
    id: "faq-idioma",
    title: "¿En qué idioma se presenta la propuesta?",
    points: [
      "El video pitch debe realizarse en español. Las actividades y comunicaciones oficiales del Rally se desarrollan en español.",
    ],
  },
];
