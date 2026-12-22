// ─────────────────────────────────────────────────────────────
// Infos générales du site. Modifie le texte entre les guillemets.
// ─────────────────────────────────────────────────────────────
export const site = {
  // true = site caché des moteurs de recherche (Google…). Passe à false le jour du lancement.
  cache: false,

  nom: 'Tanguy Canton',
  metier: 'photographe - vidéaste - réalisateur',
  ville: 'Paris',
  // Titre de l'accueil dans Google
  titreGoogle: 'Photographe et vidéaste sport à Paris',
  titreAccueil: 'Tanguy <strong>Canton</strong>',
  description:
    'Tanguy Canton, photographe et vidéaste sport à Paris. After movie, film de sport, photo sport et image de marque pour événements, marques et athlètes.',
  email: 'canton.tanguy@gmail.com',
  telephone: '+33 7 70 00 40 17',
  instagram: 'https://www.instagram.com/tanguy.canton/',
  linkedin: 'https://www.linkedin.com/in/tanguy-canton/',

  // Vidéo de fond de l'accueil (sans son), dans public/videos/.
  // videoAccueilMobile : version plus légère chargée sur les petits écrans.
  // posterAccueil : image affichée pendant le chargement de la vidéo.
  // Laisse videoAccueil à '' pour afficher le diaporama de photos ci-dessous.
  videoAccueil: '/videos/fond-accueil-v6-1080.mp4',
  videoAccueilMobile: '/videos/fond-accueil-v6-720.mp4',
  posterAccueil: '/videos/fond-accueil-v6-poster.jpg',
  photosAccueil: [
    '/images/projets/tour-de-france/25.jpg',
    '/images/projets/coupe-du-monde-vtt-les-gets/19.jpg',
    '/images/projets/overbound/20.jpg',
    '/images/projets/equipement-montagne/05.jpg',
  ],

  // Grandes images des sections (titre par-dessus)
  entetes: {
    about: '/images/entetes/about.jpg',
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

// Liens directs, calculés à partir du numéro ci-dessus
export const tel = `tel:${site.telephone.replace(/\s/g, '')}`;
export const whatsapp = `https://wa.me/${site.telephone.replace(/\D/g, '')}?text=${encodeURIComponent('Bonjour Tanguy, je vous écris depuis votre site pour un projet photo / vidéo.')}`;
export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Projet photo / vidéo')}`;
