import { CMSContent } from '@/types/content';

export const cmsContent: CMSContent = {
  siteInfo: {
    name: 'Tordoya',
    description:
      'Servicios especializados en ecografía médica y diagnóstico por ultrasonido.',
    keywords: [
      'ecografía',
      'servicios médicos',
      'ultrasonido',
      'diagnóstico por imágenes',
      'diagnóstico por ultrasonido',
      'ecografía abdominal',
      'ecografía obstétrica',
      'ecocardiografía',
    ],
    author: 'Tordoya',
  },

  hero: {
    title: 'Lidera en Diagnóstico por Imágenes',
    subtitle:
      'Formación especializada en ecografía médica. Domina las técnicas más avanzadas con instructores certificados y metodología práctica.',
    ctaButton: {
      text: 'Ver Servicios',
      link: '/#servicios',
    },
    backgroundImage: '/images/hero-bg.jpg',
  },

  courses: [
    {
      id: 'eco-abdominal-basico',
      title: 'Ecografía Abdominal Básico',
      description:
        'Curso completo para principiantes en ecografía abdominal. Aprende anatomía, protocolos básicos e identificación de patologías.',
      category: 'abdominal',
      duration: '8 semanas',
      level: 'beginner',
      price: 299,
      image: '/images/eco-abdominal.jpg',
      features: [
        '20 horas de teoría',
        '30 horas práctica',
        'Certificado oficial',
        'Acceso online 24/7',
      ],
      isFeatured: true,
    },
    {
      id: 'eco-abdominal-avanzado',
      title: 'Ecografía Abdominal Avanzado',
      description:
        'Técnicas avanzadas para ecografía abdominal. Doppler, contrastes y casos clínicos complejos.',
      category: 'abdominal',
      duration: '12 semanas',
      level: 'advanced',
      price: 499,
      image: '/images/eco-abdominal-avanzado.jpg',
      features: [
        '35 horas de teoría',
        '45 horas práctica',
        'Estudios de Doppler',
        'Casos clínicos reales',
      ],
      isFeatured: false,
    },
    {
      id: 'eco-obstetrica-primer-trimestre',
      title: 'Ecografía Obstétrica - Primer Trimestre',
      description:
        'Especialízate en ecografía obstétrica del primer trimestre. Screening y diagnóstico precoz.',
      category: 'obstetric',
      duration: '6 semanas',
      level: 'intermediate',
      price: 399,
      image: '/images/eco-obstetrica.jpg',
      features: [
        '15 horas de teoría',
        '25 horas práctica',
        'Protocolo de screening',
        'Certificado internacional',
      ],
      isFeatured: true,
    },
    {
      id: 'ecocardiografia-basica',
      title: 'Ecocardiografía Básica',
      description:
        'Fundamentos de ecocardiografía. Anatomía cardíaca, vistas estándar y evaluación funcional.',
      category: 'cardiac',
      duration: '10 semanas',
      level: 'beginner',
      price: 349,
      image: '/images/eco-cardiaca.jpg',
      features: [
        '25 horas de teoría',
        '35 horas práctica',
        'Vistas estándar',
        'Evaluación funcional',
      ],
      isFeatured: false,
    },
    {
      id: 'eco-vascular-arterial',
      title: 'Ecografía Vascular Arterial',
      description:
        'Técnicas de ecografía vascular arterial. Doppler, índices de presión y diagnóstico de patologías.',
      category: 'vascular',
      duration: '8 semanas',
      level: 'intermediate',
      price: 429,
      image: '/images/eco-vascular.jpg',
      features: [
        '20 horas de teoría',
        '30 horas práctica',
        'Protocolo Doppler',
        'Índices de presión',
      ],
      isFeatured: false,
    },
    {
      id: 'eco-musculoesqueletica',
      title: 'Ecografía Musculoesquelética',
      description:
        'Ecografía de músculo-esquelético para diagnóstico de lesiones deportivas y patologías.',
      category: 'musculoskeletal',
      duration: '7 semanas',
      level: 'intermediate',
      price: 389,
      image: '/images/eco-musculo.jpg',
      features: [
        '18 horas de teoría',
        '28 horas práctica',
        'Lesiones deportivas',
        'Guía de inyecciones',
      ],
      isFeatured: false,
    },
  ],

  servicesSection: {
    title: 'Especialidades y Servicios',
    subtitle:
      'Contamos con 9 especialidades de diagnóstico por ultrasonido, cada una con servicios específicos para una atención precisa.',
    specialties: [
      {
        id: 'abdominal',
        name: 'Abdominal',
        services: [
          'Ecografía abdominal completa',
          'Ecografía hepática y vías biliares',
          'Ecografía de vesícula y vías biliares',
          'Ecografía de páncreas',
          'Ecografía de bazo',
          'Ecografía abdominopélvica',
        ],
      },
      {
        id: 'ginecologica',
        name: 'Ginecológica',
        services: [
          'Ecografía pélvica o ginecológica',
          'Ecografía transvaginal',
          'Monitoreo o seguimiento folicular',
        ],
      },
      {
        id: 'obstetrica',
        name: 'Obstétrica',
        services: [
          'Obstétrico biometría fetal (tradicional)',
          'Obstétrica cromosómica o estructural (I trimestre)',
          'Obstétrica estructural (2do y 3er trimestre)',
          'Obstétrico gemelar',
          'Obstétrica 3D y 4D',
          'Perfil biofísico fetal',
          'Doppler obstétrico',
        ],
      },
      {
        id: 'urologica',
        name: 'Urológica',
        services: [
          'Ecografía renal bilateral',
          'Ecografía vesical y vías urinarias transabdominal',
          'Ecografía prostática suprapúbica',
          'Ecografía prostática transrectal',
          'Ecografía testicular',
        ],
      },
      {
        id: 'partes-blandas',
        name: 'Partes Blandas',
        services: [
          'Ecografía de tiroides',
          'Ecografía mamaria',
          'Ecografía de partes blandas localizada',
          'Ecografía de pared abdominal e inguinal (hernias de pared)',
          'Ecografía ganglionar',
        ],
      },
      {
        id: 'doppler',
        name: 'Doppler',
        services: [
          'Doppler carotídeo y/o vertebrales',
          'Doppler arterial miembros inferiores',
          'Doppler venoso miembros inferiores',
          'Doppler arterial miembros superiores',
          'Doppler venoso miembros superiores',
          'Doppler testicular',
          'Doppler hepatoportal',
          'Doppler tiroideo',
          'Doppler pélvico ginecológico',
          'Doppler renal',
        ],
      },
      {
        id: 'musculoesqueletica',
        name: 'Musculoesquelética',
        services: [
          'Ecografía MSK hombro',
          'Ecografía MSK rodilla',
          'Ecografía MSK codo',
          'Ecografía MSK tobillo',
          'Ecografía MSK muñeca',
        ],
      },
      {
        id: 'emergencias',
        name: 'Emergencias',
        services: [
          'Abdomen agudo (apendicitis, colecistitis, pancreatitis aguda, peritonitis, etc.)',
        ],
      },
      {
        id: 'otros',
        name: 'Otros',
        services: [
          'Colposcopia',
          'Citología cérvico-vaginal (Papanicolaou, PAP)',
        ],
      },
    ],
  },

  courseFeatures: {
    title: '¿Por Qué Elegir Nuestros Servicios?',
    subtitle:
      'Formación de excelencia con metodología práctica y resultados comprobados',
    features: [
      {
        id: 'instructores-certificados',
        title: 'Instructores Certificados',
        description: 'Docentes con años de experiencia clínica y académica',
        icon: '🎓',
      },
      {
        id: 'practica-hands-on',
        title: 'Práctica Hands-on',
        description: 'Entrenamiento práctico con equipos de última generación',
        icon: '🔬',
      },
      {
        id: 'certificados-internacionales',
        title: 'Certificados Internacionales',
        description: 'Diplomas reconocidos a nivel nacional e internacional',
        icon: '🏆',
      },
      {
        id: 'modalidad-flexible',
        title: 'Modalidad Flexible',
        description: 'Cursos online y presenciales para tu comodidad',
        icon: '📱',
      },
      {
        id: 'actualizacion-continua',
        title: 'Actualización Continua',
        description: 'Acceso a material actualizado y webinars',
        icon: '🔄',
      },
      {
        id: 'soporte-permanente',
        title: 'Soporte Permanente',
        description: 'Asesoría durante y después del curso',
        icon: '💬',
      },
    ],
  },

  benefits: {
    title: 'Beneficios de Formarte con Tordoya',
    subtitle: 'Impulsa tu carrera profesional con formación de calidad',
    benefits: [
      {
        id: 'mejora-tu-carrera',
        title: 'Mejora tu Carrera',
        description:
          'Incrementa tus oportunidades laborales con especialización certificada.',
        image: '/images/career.jpg',
      },
      {
        id: 'domina-tecnologia',
        title: 'Domina la Tecnología',
        description:
          'Aprende con equipos de última generación y técnicas avanzadas.',
        image: '/images/technology.jpg',
      },
      {
        id: 'red-contactos',
        title: 'Red de Contactos',
        description:
          'Conecta con profesionales y expertos en el campo de la ecografía.',
        image: '/images/networking.jpg',
      },
    ],
  },

  testimonials: {
    title: 'Lo Que Dicen Nuestros Estudiantes',
    subtitle:
      'Más de 500 profesionales formados con resultados excepcionales',
    testimonials: [
      {
        id: 'testimonio-1',
        name: 'Dra. María Gonzales',
        profession: 'Médico General - Clínica Santa Cruz',
        text:
          'El curso de ecografía abdominal me dio las bases sólidas que necesitaba. Los instructores son excelentes y la metodología práctica es insuperable.',
        image: '/images/testimonial-1.jpg',
        rating: 5,
      },
      {
        id: 'testimonio-2',
        name: 'Dr. Carlos Méndez',
        profession: 'Cardiólogo - Hospital Universitario',
        text:
          'La especialización en ecocardiografía transformó mi práctica clínica. Los casos reales y la práctica hands-on fueron fundamentales.',
        image: '/images/testimonial-2.jpg',
        rating: 5,
      },
      {
        id: 'testimonio-3',
        name: 'Dra. Ana Rojas',
        profession: 'Ginecóloga - Centro Médico La Paz',
        text:
          'Los cursos de obstetricia son los mejores del país. La certificación me abrió puertas en el extranjero.',
        image: '/images/testimonial-3.jpg',
        rating: 5,
      },
    ],
  },

  pricing: {
    title: 'Planes de Aprendizaje',
    subtitle: 'Elige el plan que mejor se adapte a tus necesidades',
    plans: [
      {
        id: 'plan-basico',
        name: 'Plan Básico',
        price: 299,
        duration: 'course',
        features: [
          'Acceso al curso elegido',
          'Material digital',
          'Foro de estudiantes',
          'Certificado de finalización',
          'Soporte por email',
        ],
        featured: false,
      },
      {
        id: 'plan-premium',
        name: 'Plan Premium',
        price: 499,
        duration: 'course',
        features: [
          'Todo lo del Plan Básico',
          'Sesiones prácticas extra',
          'Acceso a webinars exclusivos',
          'Consultoría personalizada',
          'Soporte prioritario 24/7',
          'Certificado con mérito académico',
          'Acceso a red de egresados',
        ],
        featured: true,
      },
      {
        id: 'plan-corporativo',
        name: 'Plan Corporativo',
        price: 1999,
        duration: 'course',
        features: [
          'Hasta 5 usuarios',
          'Todos los cursos del catálogo',
          'Reportes de progreso',
          'Capacitación personalizada',
          'Soporte dedicado',
          'Certificados corporativos',
        ],
        featured: false,
      },
    ],
  },

  contact: {
    phone: '+591 76543210',
    email: 'info@tordoya.com',
    address: 'Av. Principal 123, Cochabamba, Bolivia',
    hours: 'Lun-Vie: 8:00-18:00',
  },
};

export default cmsContent;
