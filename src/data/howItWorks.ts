export const goals = [
  { label: 'Sentirme con más energía', icon: 'bolt' },
  { label: 'Tonificar mi cuerpo', icon: 'weights' },
  { label: 'Mejorar mi salud', icon: 'heart' },
  { label: 'Reducir el estrés', icon: 'sprout' },
] as const;

export const plans = [
  { tab: 'Entrenamiento', title: 'Fuerza consciente', meta: '20 min · En casa', rows: ['Calentamiento', 'Rutina principal', 'Estiramiento'] },
  { tab: 'Nutrición', title: 'Desayuno balanceado', meta: '15 min · Receta', rows: ['Hidratación', 'Plato principal', 'Snack ligero'] },
  { tab: 'Mentalidad', title: 'Respiración guiada', meta: '10 min · Mente', rows: ['Meditación', 'Diario', 'Gratitud'] },
];

export const planRowIcons = ['flame', 'weights', 'sprout'] as const;

export const periods = [
  { tab: 'Semanal', bars: [42, 58, 92, 64, 96, 38, 72], stats: ['4/5', '5/7', '4/5'] },
  { tab: 'Mensual', bars: [60, 48, 75, 88, 52, 80, 66], stats: ['16/20', '21/28', '15/20'] },
  { tab: 'Total', bars: [30, 45, 58, 66, 74, 86, 95], stats: ['64/80', '82/112', '61/80'] },
];

export const progressStats = [
  { label: 'Entrenamientos', icon: 'weights' },
  { label: 'Hábitos', icon: 'flame' },
  { label: 'Bienestar', icon: 'sprout' },
] as const;
