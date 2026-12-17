
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {id: 'a1',titre: 'Atelier Expo',categorie: 'atelier',lieu: 'Non renseigne',description: 'Non renseignee',capacite: 12,inscrits: 9,},
  {id: 'a2',titre: 'Initiation Git',categorie: 'atelier',lieu: 'Non renseigne',description: 'Non renseignee',capacite: 18,inscrits: 18,},
  {id: 'a3',titre: 'Conference IA',categorie: 'conference',lieu: 'Non renseigne',description: 'Non renseignee',capacite: 60,inscrits: 45,},
  {id: 'a4',titre: 'Visite laboratoire',categorie: 'visite',lieu: 'Non renseigne',description: 'Non renseignee',capacite: 15,inscrits: 12,},
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Non renseigne',
    description: 'Non renseignee',
    capacite: 20,inscrits: 11,},
  {id: 'a6',titre: 'Forum stages',categorie: 'forum',lieu: 'Non renseigne',description: 'Non renseignee',capacite: 80,inscrits: 70,},
];
export const placesRestantes = (activite: Activite) => {
  return Math.max(0, activite.capacite - activite.inscrits);
};
export const estComplete = (activite: Activite) => {
  return placesRestantes(activite) === 0;
};
