export const categoriesFilter = [
  { id: 'all', label: 'Our Past Work', count: '06' },
  { id: 'corporate', label: 'Corporate', count: '02', categoryKey: 'CORPORATE EVENT' },
  { id: 'social', label: 'Social', count: '02', categoryKey: 'SOCIAL CELEBRATION' },
  { id: 'destination', label: 'Destination', count: '00', categoryKey: 'DESTINATION EXPERIENCE' },
  { id: 'brand', label: 'Brand Reveal', count: '02', categoryKey: 'BRAND EXPERIENCE' },
]

export const projects = [
  {
    id: 'dp-world-1',
    number: '01',
    category: 'CORPORATE EVENT',
    filterId: 'corporate',
    title: 'DP World',
    location: 'Dubai, UAE',
    detail: 'Corporate showcase',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/selected2',
    alt: 'DP World corporate event',
    link: '#project-01',
    layoutType: 'landscape-hero',
    caption: 'FIG. 01 — DP WORLD',
    scope: 'Event Production · Scenography',
    year: '2024',
    description: 'A comprehensive corporate event production for DP World featuring bespoke spatial design and engaging delegate experiences.',
    coordinates: '25.2048° N, 55.2708° E',
    stats: [
      { label: 'CLIENT', value: 'DP World' },
      { label: 'FORMAT', value: 'Corporate Showcase' }
    ]
  },
  {
    id: 'dp-world-2',
    number: '02',
    category: 'CORPORATE EVENT',
    filterId: 'corporate',
    title: 'DP World',
    location: 'Dubai, UAE',
    detail: 'Executive Summit',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/selected1',
    alt: 'DP World executive summit',
    link: '#project-02',
    layoutType: 'tall-portrait',
    caption: 'FIG. 02 — DP WORLD SUMMIT',
    scope: 'Spatial Scenography · Delegate Experience',
    year: '2024',
    description: 'An executive gathering for DP World, tailored with precision staging and high-end event hospitality.',
    coordinates: '24.4539° N, 54.3773° E',
    stats: [
      { label: 'CLIENT', value: 'DP World' },
      { label: 'FORMAT', value: 'Executive Summit' }
    ]
  },
  {
    id: 'entertainment-1',
    number: '03',
    category: 'SOCIAL CELEBRATION',
    filterId: 'social',
    title: 'Entertainment',
    location: 'UAE',
    detail: 'Live Performance',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/Gemini_Generated_Image_ddcbb04eb3602abd',
    alt: 'Entertainment live performance',
    link: '#project-03',
    layoutType: 'medium-horizontal',
    caption: 'FIG. 03 — ENTERTAINMENT',
    scope: 'Live Production · Stage Design',
    year: '2024',
    description: 'A spectacular live entertainment event with dynamic lighting, custom stage architecture, and immersive audience engagement.',
    coordinates: '25.1972° N, 55.2744° E',
    stats: [
      { label: 'TYPE', value: 'Live Entertainment' },
      { label: 'EXPERIENCE', value: 'Immersive' }
    ]
  },
  {
    id: 'entertainment-2',
    number: '04',
    category: 'SOCIAL CELEBRATION',
    filterId: 'social',
    title: 'Entertainment',
    location: 'UAE',
    detail: 'Gala Evening',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/selected4',
    alt: 'Entertainment gala evening',
    link: '#project-04',
    layoutType: 'narrow-vertical',
    caption: 'FIG. 04 — ENTERTAINMENT GALA',
    scope: 'Scenography · Lighting Design',
    year: '2024',
    description: 'An unforgettable evening of entertainment featuring meticulously planned audiovisual integration and spatial flow.',
    coordinates: '25.1972° N, 55.2744° E',
    stats: [
      { label: 'TYPE', value: 'Gala Evening' },
      { label: 'ATMOSPHERE', value: 'Dynamic' }
    ]
  },
  {
    id: 'merex-team-building-1',
    number: '05',
    category: 'BRAND EXPERIENCE',
    filterId: 'brand',
    title: 'Merex Team Building',
    location: 'Dubai, UAE',
    detail: 'Team Building',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/Gemini_Generated_Image_4e6fdb10a3a323d0',
    alt: 'Merex Team Building event',
    link: '#project-05',
    layoutType: 'landscape-hero',
    caption: 'FIG. 05 — MEREX TEAM BUILDING',
    scope: 'Team Building · Employee Engagement',
    year: '2024',
    description: 'A high-energy team building experience for Merex, delivering an engaging outdoor environment and vibrant team collaboration.',
    coordinates: '25.2048° N, 55.2708° E',
    stats: [
      { label: 'CLIENT', value: 'Merex' },
      { label: 'FORMAT', value: 'Team Building' }
    ]
  },
  {
    id: 'merex-team-building-2',
    number: '06',
    category: 'BRAND EXPERIENCE',
    filterId: 'brand',
    title: 'Merex Team Building',
    location: 'Dubai, UAE',
    detail: 'Group Activity',
    image: 'https://res.cloudinary.com/zwxrzn1r/image/upload/f_auto,q_auto/Gemini_Generated_Image_dac6de12a8f31ce4',
    alt: 'Merex Team Building group celebration',
    link: '#project-06',
    layoutType: 'tall-portrait',
    caption: 'FIG. 06 — MEREX TEAM BUILDING',
    scope: 'Team Activities · Event Coordination',
    year: '2024',
    description: 'A dynamic outdoor team building gathering constructed for Merex with interactive challenges and strong team connection.',
    coordinates: '25.2048° N, 55.2708° E',
    stats: [
      { label: 'CLIENT', value: 'Merex' },
      { label: 'FORMAT', value: 'Team Building' }
    ]
  }
]
