# Site Tanguy Canton

Site pro de Tanguy Canton, photographe - vidéaste - réalisateur.
Fait avec [Astro](https://astro.build), hébergé sur Vercel, formulaire de contact envoyé avec Resend.

Tout le site tient sur une seule page (`src/pages/index.astro`), qui assemble les sections de `src/components/` : Services, Projets, Parcours (about) et Contact.

## Modifier le contenu (sans toucher au design)

Tout le texte et les projets sont dans `src/data/` :

| Fichier | Ce qu'il contient |
| --- | --- |
| `src/data/site.ts` | Nom, métier, e-mail, Instagram, LinkedIn, vidéo/photos de l'accueil, portrait, note d'intention |
| `src/data/projets.ts` | Les projets (section Work) |
| `src/data/parcours.ts` | Les étapes du tracé de la section About |
| `src/data/services.ts` | Les services : cartes, prestations, texte sur mesure |

Les images vont dans `public/images/`, les vidéos dans `public/videos/`.
Dans les fichiers de données, on les écrit `/images/nom.webp` ou `/videos/nom.mp4`.

Conseils médias :
- Photos en `.webp` ou `.jpg`, 2000 px de large maximum, moins de 500 Ko si possible.
- Extraits vidéo de survol : 5 à 10 s, sans son, `.mp4`, moins de 5 Mo.
- Vidéo de fond de l'accueil : 15 à 30 s, sans son, `.mp4`, moins de 15 Mo.

Chaque modification envoyée sur GitHub (branche `main`, branche de production Vercel) met le site en ligne à jour tout seul en une minute environ.
Adresse : https://site-tanguy-canton.vercel.app (protégée tant que le site n’est pas lancé).

## Variables d'environnement (sur Vercel)

| Nom | Valeur |
| --- | --- |
| `RESEND_API_KEY` | La clé API Resend (commence par `re_`) |
| `CONTACT_TO` | L'adresse qui reçoit les messages du formulaire |
| `CONTACT_FROM` | L'expéditeur, ex. `Site Tanguy Canton <contact@tanguycanton.fr>` (une fois le domaine vérifié chez Resend). Sans domaine vérifié : `Site Tanguy Canton <onboarding@resend.dev>` |

Ne jamais écrire la clé dans le code.

## Lancer le site sur son ordinateur (optionnel)

```bash
npm install
npm run dev     # http://localhost:4321
```
