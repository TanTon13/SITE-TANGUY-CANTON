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
//   galerie      : (projet photo) toutes les photos affichées dans la fenêtre du projet
//   extraits     : courts passages vidéo .mp4 (sans son) affichés dans la fenêtre du projet
//   lien         : lien vers le projet final en ligne (YouTube, Instagram, LinkedIn...).
//                  Affiché comme bouton dans la fenêtre. Ex. { url: 'https://...', reseau: 'YouTube' }
//
// Photos : public/images/projets/<dossier>/01.jpg (2000 px) et .../mini/01.jpg (800 px).
// Raccourcis : mini('dossier', 3) = petite image, serie('dossier', 40) = les 40 grandes images.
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
  galerie?: string[];
  extraits?: string[];
  description?: string;
  lien?: { url: string; reseau: string };
};

const n2 = (n: number) => String(n).padStart(2, '0');
const mini = (dossier: string, n: number) => `/images/projets/${dossier}/mini/${n2(n)}.jpg`;
const minis = (dossier: string, ...ns: number[]) => ns.map((n) => mini(dossier, n));
const serie = (dossier: string, total: number) =>
  Array.from({ length: total }, (_, i) => `/images/projets/${dossier}/${n2(i + 1)}.jpg`);

const aCompleter = 'Description du projet : contexte, ce que tu as réalisé, pour qui.';

export const projets: Projet[] = [
  {
    titre: 'Tour de France',
    sousTitre: 'Reportage photo · Paris',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('tour-de-france', 21),
    photos: minis('tour-de-france', 19, 37, 5),
    galerie: serie('tour-de-france', 40),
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
    titre: 'Coupe du monde VTT',
    sousTitre: 'UCI World Cup MTB · Les Gets',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('coupe-du-monde-vtt-les-gets', 3),
    photos: minis('coupe-du-monde-vtt-les-gets', 6, 20, 13),
    galerie: serie('coupe-du-monde-vtt-les-gets', 27),
    description: aCompleter,
  },
  {
    titre: 'After movie',
    sousTitre: 'Overbound',
    type: 'video',
    categorie: 'Événements',
    couverture: mini('overbound', 18),
    lien: { url: 'https://www.instagram.com/p/Dd06aiwNCR8/', reseau: 'Instagram' },
  },
  {
    titre: 'Les coureurs',
    sousTitre: 'Overbound · reportage photo',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('overbound', 27),
    photos: minis('overbound', 26, 12, 58),
    galerie: serie('overbound', 60),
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
    titre: '10K de la Tour Eiffel',
    sousTitre: 'SportPXL',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('10k-tour-eiffel', 8),
    photos: minis('10k-tour-eiffel', 3, 6, 12),
    galerie: serie('10k-tour-eiffel', 13),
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
    titre: 'Shooting athlète',
    sousTitre: 'Trail · golden hour',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: mini('shooting-athlete', 3),
    photos: minis('shooting-athlete', 7, 10, 1),
    galerie: serie('shooting-athlete', 13),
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
    titre: 'Urban Trail de Lyon',
    sousTitre: 'Photos participants',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('urban-trail-lyon', 3),
    photos: minis('urban-trail-lyon', 5, 10, 6),
    galerie: serie('urban-trail-lyon', 16),
    description: aCompleter,
  },
  {
    titre: 'Jean',
    sousTitre: 'Shooting athlète',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: mini('shooting-athlete-jean', 4),
    photos: minis('shooting-athlete-jean', 14, 7, 13),
    galerie: serie('shooting-athlete-jean', 15),
    description: aCompleter,
  },
  {
    titre: 'Sport en salle',
    sousTitre: 'Reportage photo',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: mini('sport-en-salle', 2),
    photos: minis('sport-en-salle', 7, 1, 5),
    galerie: serie('sport-en-salle', 9),
    description: aCompleter,
  },
  {
    titre: 'Équipement en montagne',
    sousTitre: 'Shooting produit',
    type: 'photo',
    categorie: 'Marques',
    couverture: mini('equipement-montagne', 4),
    photos: minis('equipement-montagne', 2, 11, 6),
    galerie: serie('equipement-montagne', 11),
    description: aCompleter,
  },
];

// Accueil : les 3 premiers projets VIDÉO de la liste (vidéo qui défile au survol)
export const nbProjetsAccueil = 3;
export const projetsAccueil = projets.filter((p) => p.type === 'video').slice(0, nbProjetsAccueil);
