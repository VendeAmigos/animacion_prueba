export const productStorageKey = 'animacion-prueba-products';

export const productCategoryList = [
  { value: 'cloud', label: 'Nube' },
  { value: 'hardware', label: 'Hardware' },
  { value: 'security', label: 'Seguridad' },
  { value: 'software', label: 'Software' },
  { value: 'ai', label: 'IA' }
];

export const defaultProducts = [
  {
    id: 'cloud-nexus',
    order: 1,
    category: 'cloud',
    name: 'Cloud Nexus Station',
    description: 'Un centro visual para despliegues rápidos, observabilidad y control de infraestructura.',
    price: '$2,400',
    badge: 'Nuevo',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Servidores modernos con luces azules',
    accent: '#7ee7ff',
    background: '#07111a',
    textColor: '#ffffff'
  },
  {
    id: 'quantum-workstation',
    order: 2,
    category: 'hardware',
    name: 'Quantum Workstation',
    description: 'Estación de trabajo para edición, IA y desarrollo con potencia de escritorio premium.',
    price: '$3,100',
    badge: 'Pro',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop con código y luces de oficina',
    accent: '#ffd27e',
    background: '#17110b',
    textColor: '#ffffff'
  },
  {
    id: 'zero-trust-shield',
    order: 3,
    category: 'security',
    name: 'Zero Trust Shield',
    description: 'Panel de seguridad visual para monitoreo de accesos, identidades y alertas.',
    price: '$1,200',
    badge: 'Secure',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Tecnología con paneles de seguridad y luces rojas',
    accent: '#ff7e9a',
    background: '#1a0c12',
    textColor: '#ffffff'
  },
  {
    id: 'ai-core-console',
    order: 4,
    category: 'ai',
    name: 'AI Core Console',
    description: 'Diseñada para mostrar automatizaciones, modelos y flujos inteligentes en un solo tablero.',
    price: '$5,600',
    badge: 'AI',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Placa de circuito con componentes de tecnología',
    accent: '#8bffbe',
    background: '#0c1a12',
    textColor: '#ffffff'
  },
  {
    id: 'dev-stack-hub',
    order: 5,
    category: 'software',
    name: 'Dev Stack Hub',
    description: 'Paquete visual para herramientas, interfaces y productos digitales con estética premium.',
    price: '$1,800',
    badge: 'Stack',
    image: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Pantalla con interfaces y diseño digital',
    accent: '#c9a6ff',
    background: '#140f1d',
    textColor: '#ffffff'
  },
  {
    id: 'edge-router',
    order: 6,
    category: 'hardware',
    name: 'Edge Router Grid',
    description: 'Equipo pensado para redes rápidas, edge computing y despliegues distribuídos.',
    price: '$2,050',
    badge: 'Edge',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Circuitos de hardware con iluminación técnica',
    accent: '#7cd1ff',
    background: '#0b1620',
    textColor: '#ffffff'
  }
];

export function cloneProducts(list = defaultProducts) {
  return list.map(product => ({ ...product }));
}

export function sortProducts(list) {
  return [...list].sort((left, right) => Number(left.order ?? 0) - Number(right.order ?? 0));
}

export function getProductCategoryLabel(category) {
  const found = productCategoryList.find(item => item.value === category);
  return found ? found.label : category;
}

export function getProductCategories(list = defaultProducts) {
  const categories = [];

  list.forEach(product => {
    if (!product.category || categories.includes(product.category)) return;
    categories.push(product.category);
  });

  return categories;
}