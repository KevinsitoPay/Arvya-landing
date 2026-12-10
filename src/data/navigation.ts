export const mainMenu = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Programas', href: '#programas' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Blog', href: '#blog' },
];

/** Secciones que mantienen "Programas" marcado en el menú. */
export const programSections = ['app', 'como-funciona', 'experiencia', 'training-paths', 'dentro', 'reto'];

export const footerColumns = [
  {
    title: 'Navegación',
    links: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Programas', href: '#programas' },
      { label: 'Sobre Sofía', href: '#sobre-mi' },
      { label: 'Testimonios', href: '#testimonios' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Programas',
    links: [
      { label: 'Grow Lower', href: '#reto' },
      { label: 'Sculpt Upper', href: '#reto' },
      { label: 'Build The Habit', href: '#reto' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Blog', href: '#blog' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Ayuda', href: '#ayuda' },
    ],
  },
];

export const socialLinks = [
  { label: 'Instagram', href: '#instagram', icon: 'instagramAlt' },
  { label: 'YouTube', href: '#youtube', icon: 'youtube' },
  { label: 'TikTok', href: '#tiktok', icon: 'tiktok' },
] as const;
