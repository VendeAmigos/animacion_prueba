export const storageKey = 'animacion-prueba-modules';

export const defaultModules = [
  {
    id: 'challenge',
    order: 1,
    align: 'left',
    label: 'EL DESAFÍO / PROBLEMAS_DEL_MUNDO_REAL.EXE',
    title: '¿Tu Visión está atrapada?',
    body: 'Cada segundo de latencia destruye tus conversiones.',
    primaryAction: 'Sí...',
    secondaryAction: 'LATENCIA FATAL',
    banner: '⚡ NekoCloud: VELOCIDAD INSTANTÁNEA - OPERATIVIDAD GLOBAL 99.9% - ZERO TRUST SECURITY - DALE UN DESCANSO A TU NEGOCIO ⚡',
    icon: '',
    progressLabel: '',
    progressValue: 0,
    accent: '#ffffff',
    background: '#000000',
    textColor: '#ffffff'
  },
  {
    id: 'process',
    order: 2,
    align: 'right',
    label: 'EL PROCESO / SEGURIDAD.DLL',
    title: 'Velocidad Instantánea',
    body: 'Seguridad de grado militar sin comprometer el rendimiento.',
    primaryAction: '',
    secondaryAction: '',
    banner: '',
    icon: '🔒',
    progressLabel: '',
    progressValue: 0,
    accent: '#ffffff',
    background: '#000000',
    textColor: '#ffffff'
  },
  {
    id: 'result',
    order: 3,
    align: 'center',
    label: 'EL RESULTADO / LA_REALIZACIÓN',
    title: 'Donde tu visión encuentra su lugar.',
    body: '> Infrastructure as a Concierge Service.\n> Diseño Neo-Brutalista, seguridad Zero Trust y velocidad instantánea.',
    primaryAction: '',
    secondaryAction: '',
    banner: '',
    icon: '',
    progressLabel: 'Operatividad Global: 99.9%',
    progressValue: 99,
    accent: '#ffffff',
    background: '#000000',
    textColor: '#ffffff'
  }
];

export function cloneModules(list = defaultModules) {
  return list.map(module => ({ ...module }));
}

export function sortModules(list) {
  return [...list].sort((left, right) => Number(left.order ?? 0) - Number(right.order ?? 0));
}