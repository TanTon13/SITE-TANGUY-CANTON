// ─────────────────────────────────────────────────────────────
// Infos générales du site. Modifie le texte entre les guillemets.
// ─────────────────────────────────────────────────────────────
export const site = {
  // true = site caché des moteurs de recherche (Google…). Passe à false le jour du lancement.
  cache: false,

  nom: 'Tanguy Canton',
  metier: 'photographe - vidéaste - réalisateur',
  titreAccueil: 'Tanguy <strong>Canton</strong>',
  description:
    'Tanguy Canton, photographe, vidéaste et réalisateur sport & outdoor. Production photo et vidéo de marque et d’événements.',
  email: 'canton.tanguy@gmail.com',
  telephone: '+33 7 70 00 40 17',
  instagram: 'https://www.instagram.com/tanguy.canton/',
  linkedin: 'https://www.linkedin.com/in/tanguy-canton/',

  // Vidéo de fond de l'accueil (sans son), dans public/videos/.
  // videoAccueilMobile : version plus légère chargée sur les petits écrans.
  // posterAccueil : image affichée pendant le chargement de la vidéo.
  // Laisse videoAccueil à '' pour afficher le diaporama de photos ci-dessous.
  videoAccueil: '/videos/fond-accueil-v5-1080.mp4',
  videoAccueilMobile: '/videos/fond-accueil-v5-720.mp4',
  posterAccueil: '/videos/fond-accueil-v5-poster.jpg',
  photosAccueil: [
    '/images/projets/tour-de-france/25.jpg',
    '/images/projets/coupe-du-monde-vtt-les-gets/19.jpg',
    '/images/projets/overbound/20.jpg',
    '/images/projets/equipement-montagne/05.jpg',
  ],

  // Images en en-tête des pages (titre par-dessus)
  entetes: {
    about: '/images/entetes/about.jpg',
    work: '/images/entetes/work.jpg',
    services: '/images/entetes/services.jpg',
    contact: '/images/projets/equipement-montagne/05.jpg',
  },

  // Photo de toi sur l'accueil (la même que la 3e étape de la page About)
  portrait: '/images/about/etape-3.jpg',
  noteIntention: [
    'Je suis photographe et vidéaste sport & outdoor. Ma passion pour l’image me pousse à explorer et à varier mes projets, de la vidéo à la photo sportive.',
    'À travers mes réalisations, je raconte les histoires que les événements, les marques et les personnes ont à transmettre. Chaque production visuelle a un message à véhiculer. Je le mets en lumière à travers mon travail.',
    'Créons ensemble des contenus authentiques adaptés à vos besoins pour votre communication.',
  ],
};

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Projet photo / vidéo')}`;
