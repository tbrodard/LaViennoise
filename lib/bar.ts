// Infos du bar — SEUL fichier à modifier pour mettre à jour le site vitrine.
// Un champ laissé vide ("") n'est simplement pas affiché sur le site.

export const bar = {
  nom: "La Viennoise",
  ville: "Bulle",
  region: "Gruyère · Fribourg",
  url: "https://laviennoise.ch", // à adapter au vrai domaine
  adresse: "", // ex. "Rue de Vevey 12, 1630 Bulle"
  telephone: "", // ex. "+41 26 000 00 00"
  email: "",
  instagram: "", // ex. "https://instagram.com/laviennoise"
  facebook: "", // ex. "https://facebook.com/laviennoise"
  googleMaps: "", // lien Google Maps (bouton « Itinéraire »)
  horaires: [
    // { jours: "Mardi – Jeudi", heures: "17h – 00h" },
  ] as { jours: string; heures: string }[],

  karaoke: {
    quand: "Soirées karaoké régulières", // ex. "Tous les jeudis dès 21h"
  },
  sceneOuverte: {
    heure: "20:00", // heure de début
    heureAffichee: "20h",
  },
};
