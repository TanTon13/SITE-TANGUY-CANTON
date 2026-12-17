// ─────────────────────────────────────────────────────────────
// TES PROJETS (page Work + 3 premiers sur l'accueil)
//
// L'ordre ici = l'ordre sur le site. Mets les plus récents en haut.
// Les images vont dans public/images/, les vidéos dans public/videos/.
//
// Pour chaque projet :
//   titre        : nom du projet
//   sousTitre    : client ou type (ex. 'SNCF Voyageurs', 'Reportage photo')
//   type         : 'photo' ou 'video'
//   categorie    : 'Événements', 'Marques' ou 'Athlètes' (filtres de la page Work)
//   couverture   : image affichée dans la mosaïque
//   photos       : (projet photo) autres images qui défilent au survol
//   video        : (projet vidéo) court extrait .mp4 sans son, joué en boucle au survol
//   description  : texte affiché dans la fenêtre quand on clique
//   lien         : si rempli, le clic ouvre ce lien (Instagram, LinkedIn, YouTube...)
//                  au lieu de la fenêtre. Ex. { url: 'https://...', reseau: 'Instagram' }
// ─────────────────────────────────────────────────────────────

// Les catégories = les sommets de la ligne de crête sur la page Work
export const categories = ['Événements', 'Marques', 'Athlètes'] as const;
export type Categorie = (typeof categories)[number];

export type Projet = {
  titre: string;
  sousTitre: string;
  type: 'photo' | 'video';
  categorie: Categorie;
  couverture: string;
  photos?: string[];
  video?: string;
  description?: string;
  lien?: { url: string; reseau: string };
};

const aCompleter = 'Description du projet : contexte, ce que tu as réalisé, pour qui.';

export const projets: Projet[] = [
  {
    titre: 'Tour de France',
    sousTitre: 'Reportage photo',
    type: 'photo',
    categorie: 'Événements',
    couverture: '/images/tdf-paris.webp',
    photos: ['/images/tdf-coureur.webp', '/images/file.webp'],
    description: aCompleter,
  },
  {
    titre: 'Technicentre Est Européen',
    sousTitre: 'SNCF Voyageurs',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/atelier.webp',
    lien: {
      url: 'https://www.linkedin.com/posts/technicentre-est-europ%C3%A9en_tee-technicentre-maintenance-activity-7370925487604387840-sHZ-',
      reseau: 'LinkedIn',
    },
  },
  {
    titre: 'VTT de descente',
    sousTitre: 'Couverture photo',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: '/images/vtt.webp',
    photos: ['/images/fete.webp', '/images/supporter.webp'],
    description: aCompleter,
  },
  {
    titre: 'After movie',
    sousTitre: 'Overbound',
    type: 'video',
    categorie: 'Événements',
    couverture: '/images/fete.webp',
    lien: { url: 'https://www.instagram.com/p/Dd06aiwNCR8/', reseau: 'Instagram' },
  },
  {
    titre: 'Ambiance course',
    sousTitre: 'Contenus réseaux sociaux',
    type: 'photo',
    categorie: 'Événements',
    couverture: '/images/fete.webp',
    photos: ['/images/supporter.webp', '/images/tdf-paris.webp'],
    description: aCompleter,
  },
  {
    titre: 'Amor',
    sousTitre: 'Casa Mano · clip',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/file.webp',
    lien: { url: 'https://www.youtube.com/watch?v=Uqkzg2FofzM', reseau: 'YouTube' },
  },
  {
    titre: 'Paddock',
    sousTitre: 'Image de marque',
    type: 'photo',
    categorie: 'Marques',
    couverture: '/images/atelier.webp',
    photos: ['/images/vtt.webp', '/images/fete.webp'],
    description: aCompleter,
  },
  {
    titre: 'Prévention',
    sousTitre: 'SNCF Voyageurs',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/atelier.webp',
    description: 'Film de prévention réalisé pour le Technicentre Est Européen.',
  },
  {
    titre: 'Vitesse',
    sousTitre: 'Série photo',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: '/images/file.webp',
    photos: ['/images/tdf-coureur.webp', '/images/tdf-paris.webp'],
    description: aCompleter,
  },
  {
    titre: 'Make It Shine',
    sousTitre: 'Clip rock',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/supporter.webp',
    description: aCompleter,
  },
  {
    titre: 'Les supporters',
    sousTitre: 'Reportage photo',
    type: 'photo',
    categorie: 'Événements',
    couverture: '/images/supporter.webp',
    photos: ['/images/fete.webp', '/images/vtt.webp'],
    description: aCompleter,
  },
  {
    titre: 'Les coureurs',
    sousTitre: 'Reportage photo',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: '/images/tdf-coureur.webp',
    photos: ['/images/file.webp', '/images/tdf-paris.webp'],
    description: aCompleter,
  },
];

// Accueil : les 3 premiers projets VIDÉO de la liste (vidéo qui défile au survol)
export const nbProjetsAccueil = 3;
export const projetsAccueil = projets.filter((p) => p.type === 'video').slice(0, nbProjetsAccueil);
