// ─────────────────────────────────────────────────────────────
// Infos générales du site. Modifie le texte entre les guillemets.
// ─────────────────────────────────────────────────────────────
export const site = {
  // true = site caché des moteurs de recherche (Google…). Passe à false le jour du lancement.
  cache: true,

  nom: 'Tanguy Canton',
  metier: 'photographe - vidéaste - réalisateur',
  // Titre de l'accueil : le mot entre <strong> passe en sans serif gras
  titreAccueil: 'Tanguy <strong>Canton</strong>',
  description:
    'Tanguy Canton, photographe, vidéaste et réalisateur sport & outdoor. Production photo et vidéo de marque et d’événements.',
  email: 'tanguy.canton13@gmail.com',
  instagram: 'https://www.instagram.com/tanguy.photo/',
  linkedin: 'https://www.linkedin.com/in/tanguy-canton/',

  // Vidéo de fond de l'accueil : dépose ton fichier dans public/videos/
  // puis écris son nom ici, par ex. '/videos/showreel.mp4'.
  // Laisse '' pour afficher le diaporama de photos ci-dessous.
  videoAccueil: '',
  photosAccueil: ['/images/tdf-paris.webp', '/images/vtt.webp', '/images/fete.webp', '/images/tdf-coureur.webp'],

  // Images en en-tête des pages (titre par-dessus)
  entetes: {
    about: '/images/vtt.webp',
    work: '/images/tdf-paris.webp',
    services: '/images/supporter.webp',
    contact: '/images/fete.webp',
  },

  // Photo de toi sur l'accueil (à remplacer par un portrait)
  portrait: '/images/supporter.webp',
  noteIntention: [
    'Je suis un photographe et vidéaste sport & outdoor. Ma passion pour l’image me pousse à explorer et varier mes projets, allant de la vidéo aux photos sportives, j’ai toujours voulu véhiculer un message à travers mes productions et réalisations.',
    'Chaque projet est pour moi une nouvelle aventure, une opportunité d’exprimer ma créativité et de saisir des moments uniques. Je suis à la recherche de nouvelles perspectives et de défis qui me permettent de grandir et de m’améliorer.',
  ],
};

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Projet photo / vidéo')}`;
