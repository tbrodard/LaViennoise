// Infos du bar — SEUL fichier à modifier pour mettre à jour le site vitrine.
// Un champ laissé vide ("") n'est simplement pas affiché sur le site.

export const bar = {
  // ⚠ true = les horaires d'ouverture ci-dessous sont des EXEMPLES.
  // Un bandeau « version de démonstration » s'affiche tant que c'est true.
  // Remplace les valeurs par les vraies, puis passe à false.
  exemple: true,

  nom: "La Viennoise",
  ville: "Bulle",
  region: "Gruyère · Fribourg",
  url: "https://laviennoise.ch", // à adapter au vrai domaine

  // ── Contact ──
  adresse: "Rue de Gruyères 90, 1630 Bulle", // repris de helvix-gastro.vercel.app, à confirmer
  telephone: "+41 79 766 64 00",
  contactNom: "Maxime Lafranchi", // gérant, affiché dans Contact (laisser vide pour ne pas l'afficher)
  email: "", // à renseigner
  instagram: "", // ex. "https://instagram.com/laviennoise"
  facebook: "", // ex. "https://facebook.com/laviennoise"
  googleMaps: "", // si vide, un lien Google Maps est généré depuis l'adresse
  horaires: [
    // EXEMPLE
    { jours: "Mardi – Jeudi", heures: "17h – 00h" },
    { jours: "Vendredi – Samedi", heures: "17h – 02h" },
    { jours: "Dimanche – Lundi", heures: "Fermé" },
  ] as { jours: string; heures: string }[],

  // ── Agenda (karaoké : 2e vendredi, scène ouverte : 3e vendredi, calculés tout seuls) ──
  sceneOuverte: {
    // Calculé automatiquement : chaque 3e vendredi du mois.
    heureAffichee: "20h", // à confirmer
  },
  karaoke: {
    // Calculé automatiquement : chaque 2e vendredi du mois.
    quand: "Chaque 2ᵉ vendredi du mois",
    heureAffichee: "", // heure de début, ex. "21h" (vide = non affichée)
  },

  // ── Carte des boissons (prix en CHF) ──
  // Relevée sur la liste de prix papier (photos). Prix marqués « À VÉRIFIER » : mal lisibles sur la photo.
  carte: [
    {
      titre: "Bières",
      items: [
        { nom: "Bière 2 dl", prix: "3.90" },
        { nom: "Bière 2,5 dl", prix: "4.20" },
        { nom: "Bière 5 dl", prix: "6.20" }, // À VÉRIFIER (reflet)
        { nom: "Heineken", prix: "5.00" },
        { nom: "Bière sans alcool", prix: "4.80" }, // À VÉRIFIER (reflet)
        { nom: "Bière artisanale Grimbergen", prix: "7.00" }, // À VÉRIFIER (reflet)
        // Saisonnier (écrit en rouge sur la liste) : à retirer après Noël
        { nom: "Bière blanche de Noël 2 dl", prix: "4.20" }, // À VÉRIFIER (reflet)
        { nom: "Bière blanche de Noël 2,5 dl", prix: "4.40" }, // À VÉRIFIER (reflet)
        { nom: "Bière blanche de Noël 5 dl", prix: "6.50" }, // À VÉRIFIER (reflet)
      ],
    },
    {
      titre: "Vins",
      items: [
        { nom: "Vully", prix: "4.30" },
        { nom: "Fendant", prix: "4.20" },
        { nom: "Œil de perdrix", prix: "4.80" },
        { nom: "Pinot noir", prix: "4.80" },
        { nom: "Johannisberg", prix: "4.80" },
        { nom: "Primitivo – Merlot", prix: "4.80" },
        { nom: "Yvorne", prix: "5.20" },
        { nom: "Blanc cassis", prix: "6.00" },
      ],
    },
    {
      titre: "Spiritueux",
      // Colonnes 2 cl / 4 cl de la liste papier : À VÉRIFIER
      items: [
        { nom: "Pomme, 2 cl", prix: "3.40" },
        { nom: "Ricard, pastis, pacifique, 2 cl", prix: "4.30" },
        { nom: "Abricotine, williamine, grappa, vieille prune, 2 cl", prix: "6.00" },
        { nom: "Baileys, limoncello, tequila, 2 cl", prix: "7.00" },
        { nom: "J&B, CC, calvados, 2 cl", prix: "9.00" },
        { nom: "Suze, campari, cynar, apéritif, 4 cl", prix: "5.00" },
        { nom: "Vodka, Bacardi, gin, Malibu, Captain Morgan, Passoa, 4 cl", prix: "9.00" },
      ],
    },
    {
      titre: "Minérales & softs",
      items: [
        { nom: "Minérale bouteille, jus de fruit, bitter rouge", prix: "4.80" },
        { nom: "Sportif 5 dl", prix: "4.90" },
        { nom: "Sportif 3 dl", prix: "3.90" },
        { nom: "Sportif 2 dl", prix: "3.60" },
        { nom: "Red Bull", prix: "5.50" },
      ],
    },
    {
      titre: "Café",
      items: [
        { nom: "Café du matin (jusqu'à 10h)", prix: "3.40" },
        { nom: "Café, thé", prix: "3.90" },
        { nom: "Choco, ovo, renversé", prix: "4.40" },
        { nom: "Thé rhum", prix: "6.00" },
      ],
    },
    {
      titre: "Croissanterie",
      items: [
        { nom: "Croissant", prix: "1.70" },
        { nom: "Croissant jambon", prix: "3.80" }, // À VÉRIFIER (écrit à la main)
        { nom: "Sandwich", prix: "4.70" },
      ],
    },
  ] as { titre: string; items: { nom: string; prix: string }[] }[],
};
