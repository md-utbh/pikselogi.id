// Project Data Types and Template Data
// =====================================

export interface Project {
  id: number;
  title: string;
  category: 'F&B' | 'Retail' | 'Fashion' | 'Tech' | 'Corporate';
  service: string;
  image: string;
}

export const categories = ['All', 'F&B', 'Retail', 'Fashion', 'Tech', 'Corporate'] as const;
export type Category = (typeof categories)[number];

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Kopi Senja',
    category: 'F&B',
    service: 'Rebranding & Packaging',
    image: '/projects/kopi-senja.jpg',
  },
  {
    id: 2,
    title: 'Batik Tara',
    category: 'Fashion',
    service: 'E-Commerce Website',
    image: '/projects/batik-tara.jpg',
  },
  {
    id: 3,
    title: 'Sambal Bu Dewi',
    category: 'F&B',
    service: 'Social Media Management',
    image: '/projects/sambal-bu-dewi.jpg',
  },
  {
    id: 4,
    title: 'Urban Living',
    category: 'Retail',
    service: 'Brand Identity',
    image: '/projects/urban-living.jpg',
  },
  {
    id: 5,
    title: 'TechFlow App',
    category: 'Tech',
    service: 'UI/UX Design',
    image: '/projects/techflow-app.jpg',
  },
  {
    id: 6,
    title: 'Hijab Cantik',
    category: 'Fashion',
    service: 'Campaign Creative',
    image: '/projects/hijab-cantik.jpg',
  },
  {
    id: 7,
    title: 'Mitra Sejahtera',
    category: 'Corporate',
    service: 'Company Profile Web',
    image: '/projects/mitra-sejahtera.jpg',
  },
];
