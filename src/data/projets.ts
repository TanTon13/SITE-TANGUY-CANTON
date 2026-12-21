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
//   video        : (projet vidéo) extrait .mp4 joué sans son en boucle au survol
//   debutSurvol  : seconde à laquelle la vidéo de survol démarre (ex. 26 pour voir le milieu)
//   description  : texte affiché dans la fenêtre quand on clique
//   galerie      : (projet photo) toutes les photos affichées dans la fenêtre du projet
//   extraits     : courts passages vidéo .mp4 (sans son) affichés dans la fenêtre du projet
//   liens        : liens vers le projet final en ligne (Instagram, YouTube...), un bouton par lien.
//                  Ex. [{ url: 'https://...', reseau: 'Instagram' }]
//
// Photos : public/images/projets/<dossier>/01.jpg (2000 px) et .../mini/01.jpg (800 px).
// Raccourcis : mini('dossier', 3) = petite image, grandes('dossier', 3, 7) = grandes images.
// Vidéos des projets : public/videos/projets/<nom>.mp4 (720p) et <nom>.jpg (image d'attente).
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
  debutSurvol?: number;
  galerie?: string[];
  extraits?: string[];
  description?: string;
  liens?: { url: string; reseau: string }[];
};

const n2 = (n: number) => String(n).padStart(2, '0');
const mini = (dossier: string, n: number) => `/images/projets/${dossier}/mini/${n2(n)}.jpg`;
const minis = (dossier: string, ...ns: number[]) => ns.map((n) => mini(dossier, n));
const grandes = (dossier: string, ...ns: number[]) => ns.map((n) => `/images/projets/${dossier}/${n2(n)}.jpg`);
const vid = (nom: string) => `/videos/projets/${nom}.mp4`;
const insta = (url: string) => ({ url, reseau: 'Instagram' });

export const projets: Projet[] = [
  {
    titre: 'YouTube La Flasque',
    sousTitre: 'Documentaire récit de course\u00a0: Ushuaia by UTMB',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/projets/la-flasque/mini/couverture.jpg',
    video: vid('flasque-extrait-3'),
    extraits: [vid('flasque-intro'), vid('flasque-extrait-1'), vid('flasque-extrait-2'), vid('flasque-extrait-3')],
    liens: [{ url: 'https://www.youtube.com/@LaFlasque', reseau: 'YouTube' }],
  },
  {
    titre: '10K Tour Eiffel',
    sousTitre: 'Photos participants',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('10k-tour-eiffel', 8),
    photos: minis('10k-tour-eiffel', 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13),
    galerie: grandes('10k-tour-eiffel', 8, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13),
  },
  {
    titre: 'UCI MTB World Cup',
    sousTitre: 'Couverture d’événement',
    type: 'video',
    categorie: 'Événements',
    couverture: mini('coupe-du-monde-vtt-les-gets', 3),
    video: vid('les-gets'),
    debutSurvol: 26,
    extraits: [vid('les-gets')],
    galerie: grandes('coupe-du-monde-vtt-les-gets', 3, 6, 20, 13, 17, 1, 2, 5, 9, 10, 14, 15, 18, 21, 27),
    liens: [insta('https://www.instagram.com/p/Dcb6PlSDNwI/?img_index=1')],
  },
  {
    titre: 'Training à Montmartre',
    sousTitre: 'Avec Alexandre Korenfeld',
    type: 'photo',
    categorie: 'Athlètes',
    couverture: '/images/projets/alexandre-korenfeld/mini/affiche.jpg',
    photos: minis('alexandre-korenfeld/site', 17),
    galerie: ['/images/projets/alexandre-korenfeld/affiche.jpg', ...grandes('alexandre-korenfeld/site', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21)],
    liens: [insta('https://www.instagram.com/p/DcykDlcDPdt/?img_index=1')],
  },
  {
    titre: 'Overbound',
    sousTitre: 'Couverture d’événement',
    type: 'video',
    categorie: 'Événements',
    couverture: mini('overbound', 27),
    video: vid('overbound'),
    debutSurvol: 24,
    extraits: [vid('overbound')],
    galerie: grandes('overbound', 27, 26, 58, 44, 12, 19, 24, 30, 31, 38, 45, 47, 57),
    liens: [insta('https://www.instagram.com/p/Dd06aiwNCR8/')],
  },
  {
    titre: 'Tour de France',
    sousTitre: 'Couverture d’événement',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('tour-de-france', 26),
    photos: minis('tour-de-france', 22),
    galerie: grandes('tour-de-france', 26, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40),
    liens: [insta('https://www.instagram.com/p/DbiPnYnDGGo/?img_index=1')],
  },
  {
    titre: 'Shoot athlète',
    sousTitre: 'Photo & vidéo',
    type: 'video',
    categorie: 'Athlètes',
    couverture: mini('shooting-athlete', 2),
    video: vid('jean'),
    debutSurvol: 2,
    extraits: [vid('jean')],
    galerie: [...grandes('shooting-athlete', 2, 3, 7, 10, 1, 4), ...grandes('shooting-athlete-jean', 4, 3, 7, 8, 14, 15)],
    liens: [
      insta('https://www.instagram.com/p/DbvqyGZjA-J/?img_index=1'),
      insta('https://www.instagram.com/p/DeR1bIujAGZ/?img_index=1'),
    ],
  },
  {
    titre: 'Urban trail de Lyon',
    sousTitre: 'Couverture de course',
    type: 'photo',
    categorie: 'Événements',
    couverture: mini('urban-trail-lyon', 16),
    photos: minis('urban-trail-lyon', 10),
    galerie: grandes('urban-trail-lyon', 16, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15),
  },
  {
    titre: 'Shoot Crossfit',
    sousTitre: 'chez Airtime Training',
    type: 'photo',
    categorie: 'Marques',
    couverture: mini('sport-en-salle', 9),
    photos: minis('sport-en-salle', 26),
    galerie: grandes('sport-en-salle', 9, 26, 29, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27, 28),
  },
  {
    titre: 'Shooting équipement',
    sousTitre: 'Montagne · photo & vidéo',
    type: 'video',
    categorie: 'Marques',
    couverture: mini('equipement-montagne', 5),
    video: vid('montagne-1'),
    extraits: [vid('montagne-1'), vid('montagne-2'), vid('montagne-3')],
    galerie: grandes('equipement-montagne', 5, 1, 2, 3, 4, 6),
  },
  {
    titre: 'YouTube La Flasque',
    sousTitre: 'Documentaire récit de course\u00a0: Veni Vici',
    type: 'video',
    categorie: 'Marques',
    couverture: '/images/projets/veni-vici/mini/couverture.jpg',
    video: vid('veni-vici-extrait'),
    extraits: [vid('veni-vici-extrait'), vid('veni-vici-1'), vid('veni-vici-2'), vid('veni-vici-3'), vid('veni-vici-4')],
    liens: [{ url: 'https://www.youtube.com/@LaFlasque', reseau: 'YouTube' }],
  },
];

// Accueil : les 3 premiers projets VIDÉO de la liste (vidéo qui défile au survol)
export const nbProjetsAccueil = 3;
export const projetsAccueil = projets.filter((p) => p.type === 'video').slice(0, nbProjetsAccueil);
