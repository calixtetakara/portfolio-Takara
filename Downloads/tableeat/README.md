# TableEat — Frontend (React + Vite + Tailwind CSS)

Application de commande digitale pour restaurant : un site responsive côté client (commande à
table ou à emporter) et un écran cuisine (KDS) qui reçoit les commandes en temps réel.

## Installation

```bash
npm install
npm run dev
```

Ouvrez ensuite :
- `http://localhost:5173/` → site client
- `http://localhost:5173/kitchen` → écran cuisine

Un petit sélecteur en bas de page permet de basculer entre les deux vues.
Pour tester le "temps réel", ouvrez les deux URLs dans **deux onglets séparés** :
une commande envoyée depuis le site client apparaît instantanément dans l'onglet cuisine.

## Structure du projet

```
src/
├── data/menuData.js        Catalogue (catégories, produits, suppléments, retraits)
├── context/
│   ├── CartContext.jsx     Panier : ajout, quantités, calcul des totaux
│   └── OrderContext.jsx    File des commandes cuisine (synchronisée via BroadcastChannel)
├── components/
│   ├── ui/                 Button, Badge, Modal (briques réutilisables)
│   ├── SiteHeader.jsx       En-tête sticky (logo + mode de commande en cours)
│   ├── ItemCard.jsx        Fiche produit dans la grille du menu
│   ├── ProductModal.jsx    Pop-up de personnalisation (cuisson, suppléments, retraits)
│   ├── CartPanel.jsx       Contenu du panier (partagé sidebar desktop / tiroir mobile)
│   └── CartDrawer.jsx      Tiroir panier coulissant, affiché sur mobile
├── views/
│   ├── client/             Écrans du parcours client (accueil, mode, table, menu, paiement, succès)
│   └── kitchen/            Écran cuisine + ticket individuel
├── App.jsx                 Routes ("/" site client, "/kitchen" écran cuisine)
└── index.css               Thème Tailwind (couleurs, police, animations)
```

## Parcours client

1. **Accueil** — grande photo plein cadre + un seul bouton "Commander maintenant".
2. **Mode de commande** — Sur place ou à emporter.
3. **Numéro de table** (si "Sur place") — champ de saisie + suggestions rapides.
4. **Menu** — navigation par catégories, fiches produits avec badges (Pimenté, Végétarien,
   Allergènes), panier persistant (sidebar sur desktop, tiroir + barre flottante sur mobile).
5. **Personnalisation** (pop-up) — cuisson obligatoire pour les plats grillés, suppléments
   payants avec calcul du prix en direct, retrait d'ingrédients.
6. **Paiement** — carte bancaire (simulation) ou règlement au comptoir.
7. **Confirmation** — numéro de commande, puis retour automatique à l'accueil.

## Écran cuisine

Les commandes sont réparties automatiquement en trois colonnes selon leur ancienneté :
**À jour** (vert), **À surveiller** (ambre), **Urgent** (rouge). Chaque ticket affiche le mode
(sur place / à emporter), le numéro de table ou de commande, le détail des plats et leurs
personnalisations (suppléments en évidence, ingrédients retirés en rouge), et un bouton "Prêt"
qui referme le ticket.

## Points importants à connaître

- **Images** : les photos (menu, accueil, bandeau cuisine) viennent de LoremFlickr (photos
  réelles par mot-clé, gratuites, sans clé API) pour que le rendu soit tout de suite
  convaincant. Remplacez-les par vos propres visuels dès qu'ils seront prêts — importez le
  fichier dans `src/assets/` puis remplacez la constante `image`/`HERO_IMAGE`/`BANNER_IMAGE`
  concernée, aucune autre modification n'est nécessaire.
- **Synchronisation temps réel** : `OrderContext.jsx` utilise `BroadcastChannel`, une API
  native du navigateur, pour que le site client et l'écran cuisine se synchronisent sans
  backend. C'est une solution de démonstration : en production, remplacez cette couche par un
  vrai backend (API + WebSocket ou Server-Sent Events) en gardant la même interface
  (`sendOrder`, `markReady`, `tickets`).
- **Thème centralisé** : toutes les couleurs et la police (Poppins) sont définies une seule
  fois dans `src/index.css` via `@theme` (Tailwind v4) — aucune couleur ni police n'est écrite
  en dur dans les composants, donc un changement de charte graphique se fait à un seul endroit.
- **Icônes** : `lucide-react` est utilisé partout (aucune icône dessinée à la main).
- **Responsive** : le site s'adapte du mobile (colonne unique, panier en tiroir) au desktop
  (grille 3 colonnes, panier en sidebar fixe).

## Prochaines étapes suggérées

1. Brancher un vrai backend (Node/Express, Firebase, Supabase…) pour persister les commandes
   et remplacer `BroadcastChannel`.
2. Remplacer les images LoremFlickr par vos photos réelles.
3. Ajouter l'authentification/écran d'administration si votre cahier des charges l'exige.