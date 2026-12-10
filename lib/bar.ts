// Infos du bar — SEUL fichier à modifier pour mettre à jour le site vitrine.
// Un champ laissé vide ("") n'est simplement pas affiché sur le site.

export const bar = {
  // ⚠ true = prix, horaires et dates de karaoké ci-dessous sont des EXEMPLES.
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

  // ── Agenda ──
  sceneOuverte: {
    // Calculé automatiquement : chaque 3e vendredi du mois.
    heureAffichee: "20h",
  },
  karaoke: {
    quand: "Soirées karaoké régulières", // phrase affichée dans « Au programme »
    // Dates exactes du karaoké (EXEMPLES), format AAAA-MM-JJ.
    dates: [
      { date: "2026-12-05", heure: "21h" },
      { date: "2027-01-09", heure: "21h" },
      { date: "2027-02-06", heure: "21h" },
    ] as { date: string; heure: string }[],
  },

  // ── Carte des boissons (prix en CHF) — EXEMPLES ──
  carte: [
    {
      titre: "Bières",
      items: [
        { nom: "Pression 3 dl", prix: "4.00" },
        { nom: "Pression 5 dl", prix: "6.00" },
        { nom: "Bouteille", prix: "5.00" },
      ],
    },
    {
      titre: "Vins",
      items: [
        { nom: "Verre de blanc ou rouge, 1 dl", prix: "4.50" },
        { nom: "Bouteille", prix: "38.00" },
      ],
    },
    {
      titre: "Cocktails & shots",
      items: [
        { nom: "Cocktail maison", prix: "13.00" },
        { nom: "Shot", prix: "4.00" },
      ],
    },
    {
      titre: "Sans alcool & café",
      items: [
        { nom: "Softs 3 dl", prix: "3.50" },
        { nom: "Eau minérale 5 dl", prix: "3.50" },
        { nom: "Café", prix: "3.80" },
      ],
    },
  ] as { titre: string; items: { nom: string; prix: string; detail?: string }[] }[],
};
