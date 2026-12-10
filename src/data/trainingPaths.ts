/** `title` va en el texto grande; la última palabra sale en cursiva. */
export const trainingPaths = [
  {
    menu: 'HOME',
    menuNote: 'Full Body',
    title: 'Home',
    tag: 'FULL BODY · EN CASA · SIN EXCUSAS',
    description: 'Rutinas completas para entrenar desde casa, solo con tu cuerpo y lo que tengas a la mano.',
    thumb: '/assets/th1.webp?v=3',
    photo: { src: '/assets/tp1.webp?v=3', width: 486, height: 1098, alt: 'Mujer haciendo rodilla al pecho en salto, entrenamiento full body en casa' },
  },
  {
    menu: 'GYM',
    menuNote: 'Full Body',
    title: 'Gym',
    tag: 'FULL BODY · CARGA · PROGRESIÓN',
    description: 'Planes de cuerpo completo para el gimnasio, con técnica clara y progresión semana a semana.',
    thumb: '/assets/th2.webp?v=4',
    photo: { src: '/assets/tp2.webp?v=4', width: 678, height: 1261, alt: 'Mujer haciendo curl de bíceps con mancuernas' },
  },
  {
    menu: 'GLUTES & LEGS',
    title: 'Glutes & Legs',
    tag: 'FUERZA · FORMA · CONTROL',
    description: 'Enfócate en glúteo y pierna con rutinas específicas que te ayudan a ganar fuerza, forma y control.',
    thumb: '/assets/th3.webp?v=5',
    photo: { src: '/assets/tp3.webp?v=5', width: 521, height: 968, alt: 'Mujer latina haciendo sentadilla, entrenamiento de glúteos y pierna' },
  },
  {
    menu: 'SCULPTED UPPER',
    title: 'Sculpted Upper',
    tag: 'TONO · DEFINICIÓN · POSTURA',
    description: 'Trabaja espalda, hombros y brazos para un tren superior fuerte, definido y estable.',
    thumb: '/assets/th4.webp?v=5',
    photo: { src: '/assets/tp4.webp?v=5', width: 448, height: 1480, alt: 'Mujer entrenando brazos y hombros con liga de resistencia' },
  },
  {
    menu: 'POSTURE & CONTROL',
    title: 'Posture & Control',
    tag: 'MOVILIDAD · CORE · EQUILIBRIO',
    description: 'Movilidad y control del core para moverte mejor, corregir postura y prevenir molestias.',
    thumb: '/assets/th5.webp?v=3',
    photo: { src: '/assets/tp5.webp?v=3', width: 996, height: 1119, alt: 'Mujer meditando en postura de loto con la espalda recta' },
  },
];

/** Camino que aparece seleccionado al cargar. */
export const defaultPath = 2;
