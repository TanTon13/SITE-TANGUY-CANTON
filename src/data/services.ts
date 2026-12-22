// ─────────────────────────────────────────────────────────────
// SERVICES
// Les cartes de la section « Ce que je propose ».
//
//   nom          : titre de la carte
//   motCle       : phrase sous le titre, avec les mots recherchés sur Google
//   vignette     : image de la carte ; vignetteAlt la décrit
//   texte        : une ou deux phrases
//   prestations  : la liste
// ─────────────────────────────────────────────────────────────
export const titreServices = 'Production photo et vidéo de marque et d’événements';

export const services = [
  {
    nom: 'Événements',
    motCle: 'After movie, film d’événement et reportage photo.',
    vignette: '/images/projets/overbound/mini/26.jpg',
    vignetteAlt: 'Participants d’une course à obstacles Overbound',
    texte: 'Je couvre vos courses, compétitions et événements au plus près de l’action, en photo, en vidéo ou les deux.',
    prestations: [
      'After movie et film récapitulatif',
      'Reportage photo',
      'Couverture photo & vidéo',
      'Contenus courts pour les réseaux sociaux',
      'Prises de vues aériennes',
      'Création de contenus en direct',
    ],
  },
  {
    nom: 'Image de marque',
    motCle: 'Film de marque, campagne produit et contenus réguliers.',
    vignette: '/images/projets/equipement-montagne/mini/02.jpg',
    vignetteAlt: 'Chaussure de randonnée photographiée en montagne',
    texte: 'Je filme et photographie vos produits, vos équipes et vos histoires en conditions réelles, sur le terrain.',
    prestations: [
      'Film de marque',
      'Campagne produit',
      'Production de contenus réguliers',
      'Contenus pour les réseaux sociaux',
      'Portraits & histoires',
    ],
  },
  {
    nom: 'Athlètes',
    motCle: 'Shooting, portrait sportif et vidéo d’entraînement.',
    vignette: '/images/projets/shooting-athlete/mini/03.jpg',
    vignetteAlt: 'Athlète en course dans un champ au soleil couchant',
    texte: 'Je vous suis à l’entraînement ou en extérieur pour montrer l’effort, le geste et la personne derrière la performance.',
    prestations: [
      'Shooting photo & vidéo',
      'Portraits & histoires',
      'Contenus pour les réseaux sociaux',
      'Production de contenus réguliers',
    ],
  },
];

// Bouton « guide des prestations » : ouvre la fenêtre de demande (le PDF est dans src/guide/guide-prestations.pdf)
export const guidePrix = 'Recevoir le guide des prestations';

export const surMesure = {
  accroche: 'Votre projet est <strong>unique</strong>.',
  texte:
    'Les besoins, les formats et les contraintes varient selon votre activité et vos objectifs. Je construis chaque prestation sur mesure, en fonction des visuels dont vous avez réellement besoin.',
};
