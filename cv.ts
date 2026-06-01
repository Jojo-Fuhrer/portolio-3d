/**
 * Données portfolio — Abdoulaye Serge DIALLO
 * Source : projets Desktop + AfriTalent README (CV Finale.pdf introuvable au moment du build)
 * → Mettre à jour contact/experiences si le PDF diffère.
 */

export const profile = {
  firstName: 'Abdoulaye',
  lastName: 'Serge DIALLO',
  fullName: 'Abdoulaye Serge DIALLO',
  title: 'Étudiant L1 Cybersécurité',
  subtitle: 'Développeur Web · Sécurité des réseaux · UX/UI premium',
  tagline:
    'Je conçois des expériences numériques élégantes et sécurisées — du code au design, avec une vision africaine du tech.',
  location: 'Dakar, Sénégal',
  photo: '/assets/profile.png',
  availability: 'Disponible pour stages & projets',
}

export const contact = {
  email: 'abdoulaye.serge.diallo@isi.sn',
  phone: '+221 77 XXX XX XX',
  linkedin: 'https://linkedin.com/in/abdoulaye-serge-diallo',
  github: 'https://github.com/Jojo-Führer',
  githubDisplay: 'Jojo-Führer',
}

export const stats = [
  { value: '3+', label: 'Projets web livrés' },
  { value: 'L1', label: 'Cybersécurité — Groupe ISI' },
  { value: '100%', label: 'Engagement & rigueur' },
  { value: 'FR/EN', label: 'Langues de travail' },
]

export const about = {
  paragraphs: [
    "Étudiant en première année de Licence Cybersécurité au Groupe ISI, je combine rigueur technique et sens du design pour créer des interfaces mémorables et des applications web robustes.",
    "Mon parcours couvre la programmation en C, les fondamentaux des réseaux, les systèmes de gestion de bases de données (MySQL), le développement web full-stack (HTML, CSS, JavaScript, Flask) ainsi que les bonnes pratiques en cybersécurité et administration Linux.",
    "Je m'investis dans des projets concrets — plateformes, e-commerce, solutions civic-tech — avec une attention particulière à l'expérience utilisateur et à l'impact local au Sénégal.",
  ],
  highlights: [
    'Développement web & interfaces premium',
    'Cybersécurité & réseaux',
    'Bases de données & SQL',
    'Programmation C & algorithmique',
    'IA générative & outils numériques',
  ],
}

export const experience = [
  {
    period: '2024 — Présent',
    role: 'Étudiant L1 Cybersécurité',
    company: 'Groupe ISI',
    description:
      'Formation en sécurité informatique, réseaux, programmation et développement web. Projets académiques et personnels (AfriTalent, Signature Chic, SafeKid).',
    tags: ['Cybersécurité', 'Réseaux', 'Web', 'MySQL'],
  },
  {
    period: 'Projet S2 — 2025',
    role: 'Développeur Web — Projet AfriTalent',
    company: 'Groupe ISI · Projet académique',
    description:
      'Conception et développement d\'une plateforme vitrine de mise en relation freelances tech africains / entreprises : 5 pages, dark mode, filtrage dynamique, validation formulaires, déploiement GitHub Pages.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript ES6', 'Git'],
  },
  {
    period: 'Projet personnel',
    role: 'Full-stack — Signature Chic & Saveurs',
    company: 'E-commerce premium · Dakar',
    description:
      'Plateforme e-commerce (douceurs & épices) avec backend Flask, API REST, SQLite, panier LocalStorage, intégration WhatsApp et design system premium.',
    tags: ['Flask', 'Python', 'SQLite', 'REST API', 'UX'],
  },
  {
    period: 'Projet concept',
    role: 'UI/UX — SafeKid Sénégal',
    company: 'Protection numérique des enfants',
    description:
      'Interface civic-tech « African Futurism » pour sensibiliser à la protection des mineurs en ligne — design niveau exposition, palette verte & or.',
    tags: ['UI Design', 'HTML/CSS', 'Civic Tech'],
  },
]

export const education = [
  {
    period: '2024 — En cours',
    degree: 'Licence 1 — Cybersécurité (L1 CS)',
    school: 'Groupe ISI',
    details: 'Programmation C, développement web, SGBD MySQL, fondamentaux des réseaux, TP cybersécurité, outils numériques & IA générative.',
  },
]

export const skills = [
  { name: 'HTML / CSS / JavaScript', level: 88, category: 'Web' },
  { name: 'React & TypeScript', level: 75, category: 'Web' },
  { name: 'Flask & Python', level: 72, category: 'Backend' },
  { name: 'MySQL & SGBD', level: 78, category: 'Data' },
  { name: 'Programmation C', level: 80, category: 'Langages' },
  { name: 'Réseaux & Linux', level: 74, category: 'Infra' },
  { name: 'Cybersécurité', level: 70, category: 'Sécurité' },
  { name: 'Git & GitHub', level: 82, category: 'Outils' },
  { name: 'UI/UX & Design Systems', level: 85, category: 'Design' },
]

export const projects = [
  {
    title: 'AfriTalent',
    subtitle: 'Plateforme freelances tech africains',
    description:
      'Site vitrine complet : hero, stats animées, bento grid, catalogue avec filtrage, tarifs, FAQ, contact validé. Dark/light mode, GitHub Pages.',
    tech: ['HTML5', 'CSS Grid', 'Bootstrap 5', 'JavaScript', 'GitHub Pages'],
    link: 'https://Jojo-Führer.github.io/DIALLO-Abdoulaye-Serge-AfriTalent',
    github: 'https://github.com/Jojo-Führer/DIALLO-Abdoulaye-Serge-AfriTalent',
    featured: true,
  },
  {
    title: 'Signature Chic & Saveurs',
    subtitle: 'E-commerce premium — Dakar',
    description:
      'Landing, catalogues douceurs/épices, panier, commandes FCFA, zones de livraison Dakar, API REST Flask & notifications WhatsApp.',
    tech: ['Flask', 'SQLite', 'Jinja2', 'CSS', 'JavaScript'],
    link: '#',
    github: '#',
    featured: true,
  },
  {
    title: 'SafeKid Sénégal',
    subtitle: 'Civic-tech — protection des enfants en ligne',
    description:
      'Prototype UI haut de gamme pour sensibilisation parentale et signalement — esthétique African Futurism, navigation fluide.',
    tech: ['HTML', 'CSS', 'Syne', 'DM Sans'],
    link: '#',
    github: '#',
    featured: false,
  },
]

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Professionnel — cours & documentation tech' },
  { name: 'Wolof', level: 'Courant' },
]

export const courses = [
  'Programmation C',
  'Développement Web',
  'Systèmes de gestion de bases de données (MySQL)',
  'Fondamentaux des réseaux',
  'TP Cybersécurité & Linux',
  'Outils numériques & IA générative',
]

export const testimonial = {
  quote:
    "Abdoulaye allie créativité visuelle et discipline technique. Ses interfaces dépassent le niveau attendu en L1 — un profil à suivre pour tout projet web ambitieux.",
  author: 'Encadrant académique',
  role: 'Groupe ISI — Développement Web',
  placeholder: true,
}
