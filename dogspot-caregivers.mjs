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

// Keep existing training descriptions and certificates separate from the profile copy.
const trainingDisclosure = 'Información ilustrativa. No se han adjuntado certificados ni comprobado la experiencia de este perfil ficticio.';
const additionalTrainingDisclosure = 'Perfil académico. Certificados y experiencia pendientes de verificación.';

export const caregivers = [
  {
    id: 'ana', name: 'Ana Torres', initials: 'AT', photo: 'ana',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '3 años de experiencia',
    bio: 'Cuando tu mascota vuelve a casa después de una atención veterinaria, te ayudo a seguir su rutina mientras estás fuera.',
    approach: 'Tengo 3 años de experiencia acompañando a mascotas en recuperación. Al llegar, reviso contigo la ficha de cuidados y las indicaciones escritas de su veterinario. Registro cuánto comió, cómo se desplazó y, si hay una toma de medicación oral indicada, si se completó o quedó pendiente. Si noto algún cambio, te aviso.',
    specialties: ['Recuperación en casa', 'Rutina indicada', 'Seguimiento de tomas'],
    courses: ['Acompañamiento durante la recuperación', 'Registro y comunicación de cuidados'],
    training: trainingDisclosure
  },
  {
    id: 'lucia', name: 'Lucía Ramos', initials: 'LR', photo: './lucia.png',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '2 años de experiencia',
    bio: 'Si tu mascota pasó por una mala experiencia y ahora le cuesta confiar en personas nuevas, empiezo por conocer qué la hace sentirse segura contigo.',
    approach: 'Tengo 2 años de experiencia cuidando perros y gatos que necesitan un acercamiento gradual. Antes de entrar, te pregunto qué sonidos o movimientos los asustan. Si tu gato se refugia al oír el timbre, le doy espacio, le sirvo su alimento en el lugar de siempre y dejo que él decida cuándo acercarse. Después te cuento cómo reaccionó a mi visita.',
    specialties: ['Mascotas tímidas', 'Acercamiento gradual', 'Rutinas familiares'],
    courses: ['Bienestar y manejo respetuoso de mascotas', 'Acompañamiento de mascotas mayores'],
    training: trainingDisclosure
  },
  {
    id: 'diego', name: 'Diego Mendoza', initials: 'DM', photo: './diego.png',
    introductionTitle: 'Conoce a tu cuidador',
    experienceTitle: 'Experiencia del cuidador',
    experience: '4 años de experiencia',
    bio: 'Si a tu perro le cuesta levantarse o llegar hasta su plato, lo acompaño en esos momentos del día en que más necesita ayuda.',
    approach: 'Tengo 4 años de experiencia cuidando perros adultos y mayores en casa. Antes de la visita, me enseñas cómo suele moverse tu perro y qué indicaciones dejó su veterinario. Mantengo despejado el camino entre su cama y su bebedero, lo acompaño a su ritmo y te aviso si hoy necesitó más ayuda de la habitual.',
    specialties: ['Perros mayores', 'Movilidad en casa', 'Comodidad diaria'],
    courses: ['Higiene básica y bienestar animal', 'Seguimiento de indicaciones del propietario'],
    training: trainingDisclosure
  },
  {
    id: 'mariana', name: 'Mariana Salazar', initials: 'MS', photo: './caregiver-mariana.jpg',
    introductionTitle: 'Conoce a tu cuidadora',
    experienceTitle: 'Experiencia de la cuidadora',
    experience: '3 años de experiencia',
    bio: '¿Vas a viajar? Cuéntame cómo es un día en casa con tu mascota. En cada visita sigo sus horarios y te cuento cómo la encontré.',
    approach: 'Tengo 3 años de experiencia cuidando mascotas en casa mientras sus familias están de viaje. Antes de la primera visita te pregunto qué te gustaría saber cuando estés lejos. Si te preocupa que coma poco cuando sales, te cuento a qué hora le serví y cuánto comió. Así puedes seguir su día, incluso a la distancia.',
    specialties: ['Visitas durante viajes', 'Horarios habituales', 'Reporte de cada visita'],
    courses: ['Bienestar y manejo respetuoso de mascotas', 'Acompañamiento de mascotas en recuperación'],
    training: additionalTrainingDisclosure
  },
  {
    id: 'gabriel', name: 'Gabriel Rojas', initials: 'GR', photo: './caregiver-gabriel.jpg',
    introductionTitle: 'Conoce a tu cuidador',
    experienceTitle: 'Experiencia del cuidador',
    experience: '4 años de experiencia',
    bio: 'Si tu mascota usa empapadores o necesita cambios de manta durante el día, me encargo de que tenga un lugar limpio y seco donde acomodarse mientras estás fuera.',
    approach: 'Tengo 4 años de experiencia ayudando a mascotas que necesitan apoyo con su higiene diaria. Me enseñas qué productos usas y cómo le gusta que la atiendan. Durante la visita cambio el empapador cuando hace falta, preparo su cama con una manta limpia y, si disfruta del cepillado, uso su cepillo de siempre.',
    specialties: ['Higiene diaria', 'Cambio de empapadores', 'Cepillado habitual'],
    courses: ['Cuidado y acompañamiento de mascotas mayores', 'Registro y comunicación de cuidados'],
    training: additionalTrainingDisclosure
  }
].map(caregiver => ({...caregiver, availability: serviceHours}));

// Older app versions append these two profiles to their built-in list of three.
export const extraCaregivers = caregivers.filter(({id}) => id === 'mariana' || id === 'gabriel');
