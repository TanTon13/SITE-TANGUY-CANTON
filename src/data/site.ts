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
  instagram: 'https://www.instagram.com/tanguy.photo/',
  linkedin: 'https://www.linkedin.com/in/tanguy-canton/',

  // Vidéo de fond de l'accueil (sans son), dans public/videos/.
  // videoAccueilMobile : version plus légère chargée sur les petits écrans.
  // posterAccueil : image affichée pendant le chargement de la vidéo.
  // Laisse videoAccueil à '' pour afficher le diaporama de photos ci-dessous.
  videoAccueil: '/videos/fond-accueil-v4-1080.mp4',
  videoAccueilMobile: '/videos/fond-accueil-v4-720.mp4',
  posterAccueil: '/videos/fond-accueil-v4-poster.jpg',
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
    'Je suis photographe et vidéaste sport & outdoor. Ma passion pour l’image me pousse à explorer et à varier mes projets, de la vidéo à la photo sportive. J’ai toujours voulu véhiculer un message à travers mes productions et mes réalisations.',
    'Chaque projet est pour moi une nouvelle aventure, une opportunité d’exprimer ma créativité et de saisir des moments uniques. Je suis à la recherche de nouvelles perspectives et de défis qui me permettent de grandir et de m’améliorer.',
  ],
};

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Projet photo / vidéo')}`;
