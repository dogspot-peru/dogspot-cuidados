export const serviceHours = {
  weekdays: [1, 2, 3, 4, 5, 6],
  start: '07:00',
  end: '23:00'
};

export const serviceHoursLabel = 'Lunes a sábado · 7:00 a. m. a 11:00 p. m.';
export const serviceFollowUp = 'Cada cuidador sigue las indicaciones que dejas para tu mascota y te comparte fotos y un resumen de la visita para que sepas cómo estuvo.';

export function isServiceDay(date) {
  const day = new Date(date + 'T12:00:00Z').getUTCDay();
  return serviceHours.weekdays.includes(day);
}

export const caregivers = [
  {
    id: 'ana', name: 'Ana Torres', initials: 'AT', photo: 'ana',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '3 años de experiencia',
    bio: 'Cuando tu mascota vuelve a casa después de una atención veterinaria, te ayudo a seguir su rutina mientras estás fuera.',
    approach: 'Tengo 3 años de experiencia acompañando a mascotas en recuperación. Al llegar, reviso contigo la ficha de cuidados y las indicaciones escritas de su veterinario. Registro cuánto comió, cómo se desplazó y, si hay una toma de medicación oral indicada, si se completó o quedó pendiente. Si noto algún cambio, te aviso.',
    specialties: ['Recuperación en casa', 'Rutina indicada', 'Seguimiento de tomas'],
    trainingTopics: [
      {
        title: "Taller de cuidados posoperatorios en casa",
        practice: "Preparo el espacio de reposo según la hoja de alta y te aviso si a tu mascota le cuesta descansar o deja de comer.",
        source: "Guía de la Universidad Tufts",
        url: "https://vet.tufts.edu/luke-and-lily-lerner-clinic/appointments-client-info/aftercare"
      },
      {
        title: "Curso de primeros auxilios en perros y gatos",
        practice: "Practico cómo reconocer una urgencia y qué observaciones comunicar a la clínica al pedir ayuda.",
        source: "Curso de la Cruz Roja Americana",
        url: "https://www.redcross.org/take-a-class/first-aid/cat-dog-first-aid"
      }
    ]
  },
  {
    id: 'lucia', name: 'Lucía Ramos', initials: 'LR', photo: './lucia.png',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '2 años de experiencia',
    bio: 'Si tu mascota pasó por una mala experiencia y ahora le cuesta confiar en personas nuevas, empiezo por conocer qué la hace sentirse segura contigo.',
    approach: 'Tengo 2 años de experiencia cuidando perros y gatos que necesitan un acercamiento gradual. Antes de entrar, te pregunto qué sonidos o movimientos los asustan. Si tu gato se refugia al oír el timbre, le doy espacio, le sirvo su alimento en el lugar de siempre y dejo que él decida cuándo acercarse. Después te cuento cómo reaccionó a mi visita.',
    specialties: ['Mascotas tímidas', 'Acercamiento gradual', 'Rutinas familiares'],
    trainingTopics: [
      {
        title: "Curso de lenguaje corporal canino y felino",
        practice: "Observo la postura, las orejas y la distancia que busca tu mascota para decidir cuándo acercarme y cuándo darle espacio.",
        source: "Curso de la Universidad de Edimburgo",
        url: "https://shortcourses.ed.ac.uk/course/the-truth-about-cats-and-dogs"
      },
      {
        title: "Práctica de acercamiento a gatos tímidos",
        practice: "Ubico con la familia su escondite favorito. Si se refugia allí, dejo que salga a su ritmo y le mantengo libre el camino al agua.",
        source: "Guía de International Cat Care",
        url: "https://icatcare.org/resources/cat-carer-guide-changes-to-the-home-environment.pdf#page=7"
      }
    ]
  },
  {
    id: 'diego', name: 'Diego Mendoza', initials: 'DM', photo: './diego.png',
    introductionTitle: 'Conoce a tu cuidador',
    experienceTitle: 'Experiencia del cuidador',
    experience: '4 años de experiencia',
    bio: 'Si a tu perro le cuesta levantarse o llegar hasta su plato, lo acompaño en esos momentos del día en que más necesita ayuda.',
    approach: 'Tengo 4 años de experiencia cuidando perros adultos y mayores en casa. Antes de la visita, me enseñas cómo suele moverse tu perro y qué indicaciones dejó su veterinario. Mantengo despejado el camino entre su cama y su bebedero, lo acompaño a su ritmo y te aviso si hoy necesitó más ayuda de la habitual.',
    specialties: ['Perros mayores', 'Movilidad en casa', 'Comodidad diaria'],
    trainingTopics: [
      {
        title: "Taller de movilidad del perro mayor",
        practice: "Reviso contigo el trayecto de la cama al bebedero para identificar pisos resbalosos, escalones y obstáculos.",
        source: "Guía de la American Animal Hospital Association",
        url: "https://www.aaha.org/wp-content/uploads/2022/12/2023-aaha-senior-care-guidelines-for-dogs-and-cats.pdf#page=15"
      },
      {
        title: "Práctica de alimentación y seguimiento del peso",
        practice: "Registro cuánto comió tu perro y, si la familia lleva un control de peso, anoto la medida con la fecha para que pueda revisarla con su veterinario.",
        source: "Programa de Auxiliar de Veterinaria del Instituto SERMAS",
        url: "https://institutosermas.pe/landing/auxiliar-de-veterinaria"
      }
    ]
  },
  {
    id: 'mariana', name: 'Mariana Salazar', initials: 'MS', photo: './caregiver-mariana.jpg',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '3 años de experiencia',
    bio: '¿Vas a viajar? Cuéntame cómo es un día en casa con tu mascota. En cada visita sigo sus horarios y te cuento cómo la encontré.',
    approach: 'Tengo 3 años de experiencia cuidando mascotas en casa mientras sus familias están de viaje. Antes de la primera visita te pregunto qué te gustaría saber cuando estés lejos. Si te preocupa que coma poco cuando sales, te cuento a qué hora le serví y cuánto comió. Así puedes seguir su día, incluso a la distancia.',
    specialties: ['Visitas durante viajes', 'Horarios habituales', 'Reporte de cada visita'],
    trainingTopics: [
      {
        title: "Taller de preparación de visitas durante un viaje",
        practice: "Antes de que salgas, confirmo quién puede tomar decisiones si no estás disponible y dejo a mano el contacto de tu clínica veterinaria.",
        source: "Guía de la Asociación Americana de Medicina Veterinaria",
        url: "https://avma.org/resources/pet-owners/emergencycare/whos-charge-your-animals-care-while-youre-away"
      },
      {
        title: "Práctica de registro y comunicación con familias",
        practice: "Registro cuándo comió, qué actividad hizo y cómo la encontré. Te envío el resumen por el medio que acordamos.",
        source: "Guía profesional de Pet Sitters International",
        url: "https://www.petsit.com/standards"
      }
    ]
  },
  {
    id: 'gabriel', name: 'Gabriel Rojas', initials: 'GR', photo: './caregiver-gabriel.jpg',
    introductionTitle: 'Conoce a tu cuidador',
    experienceTitle: 'Experiencia del cuidador',
    experience: '4 años de experiencia',
    bio: 'Si tu mascota usa empapadores o necesita cambios de manta durante el día, me encargo de que tenga un lugar limpio y seco donde acomodarse mientras estás fuera.',
    approach: 'Tengo 4 años de experiencia ayudando a mascotas que necesitan apoyo con su higiene diaria. Me enseñas qué productos usas y cómo le gusta que la atiendan. Durante la visita cambio el empapador cuando hace falta, preparo su cama con una manta limpia y, si disfruta del cepillado, uso su cepillo de siempre.',
    specialties: ['Higiene diaria', 'Cambio de empapadores', 'Cepillado habitual'],
    trainingTopics: [
      {
        title: "Taller de cepillado cooperativo",
        practice: "Dejo que tu perro explore el cepillo y hago pausas si se aparta. La sesión se adapta a lo que tolera ese día.",
        source: "Guía de la Universidad Cornell",
        url: "https://riney.vet.cornell.edu/member-benefits-health-tips/grooming-cooperative-care-february-2026"
      },
      {
        title: "Práctica de higiene y confort en casa",
        practice: "Cambio las mantas húmedas y los empapadores que usa tu mascota para que vuelva a una cama limpia y seca.",
        source: "Programa de higiene de la Universidad Ana G. Méndez",
        url: "https://documento.uagm.edu/academia/secuenciales/CT_Pet_Grooming_Entrenamiento_Canino.pdf#page=1"
      }
    ]
  }
].map(caregiver => ({
  ...caregiver,
  availability: serviceHours,
  // Older app bundles display the course titles as plain strings.
  courses: caregiver.trainingTopics.map(topic => topic.title),
  training: 'Perfil ficticio de DogSpot. Los cursos y las guías enlazados son referencias para esta simulación.'
}));

// Older app versions append these two profiles to their built-in list of three.
export const extraCaregivers = caregivers.filter(({id}) => id === 'mariana' || id === 'gabriel');

export function renderTrainingCards({jsx, jsxs}, caregiver) {
  return jsxs('div', {
    className: 'mt-3 space-y-3',
    children: [
      jsx('p', {className: 'text-xs text-muted-foreground', children: caregiver.training}),
      ...caregiver.trainingTopics.map(topic => jsxs('article', {
        className: 'rounded-xl bg-secondary p-3',
        children: [
          jsx('h4', {className: 'text-sm font-bold', children: topic.title}),
          jsx('p', {className: 'mt-1 text-sm', children: topic.practice}),
          jsx('a', {
            className: 'mt-2 inline-block text-xs font-semibold text-primary-ink underline',
            href: topic.url,
            target: '_blank',
            rel: 'noopener noreferrer',
            children: topic.source
          })
        ]
      }, topic.title))
    ]
  });
}

export function renderCaregiverIntroduction({jsx, jsxs}, caregiver, portrait) {
  const file = './presentacion-' + caregiver.id;
  return jsxs('figure', {
    children: [
      jsx('video', {
        'aria-label': 'Presentación de ' + caregiver.name,
        controls: true,
        playsInline: true,
        preload: 'none',
        poster: portrait,
        width: 720,
        height: 720,
        style: {display: 'block', width: '100%', height: 'auto', borderRadius: '1rem'},
        src: file + '.mp4',
        children: jsx('track', {
          kind: 'captions', srcLang: 'es', label: 'Español', src: file + '.vtt'
        })
      }),
      jsx('figcaption', {
        className: 'mt-2 text-xs text-muted-foreground',
        children: 'Presentación de ' + caregiver.name.split(' ')[0] + ' con voz y animación sintéticas.'
      })
    ]
  });
}
