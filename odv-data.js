// ============================================================
//  Contenu OdV DBT : jeu de base + extensions
//  Ce fichier ne contient QUE des données : on peut le modifier
//  sans toucher à index.html.
// ============================================================

const BASE = {
  heroes: [
    "Chamane", "Barbare", "Pyromancien", "Chevalier", "Assassin",
    "Aventurier", "Bardesse", "Brigand", "Briseur de hordes",
    "Champion des illuminés", "Erudit", "Guérisseur", "Luminastra",
    "Magicien", "Scelleur"
  ],
  bosses: [
    "L'Eclat des abysses", "Le roi Uraïs", "La Grande Prêtresse",
    "L'Âme du chasseur calciné", "Talman, l'apprenti de l'Ordre"
  ]
};

// Pour ajouter une extension : copier un bloc { ... } ci-dessous, changer id, name et les listes.
const EXTENSIONS = [
  {
    id: "ext1",
    name: "1 : Les membres de l'Ordre",
    heroes: ["Forgeur", "Chasseur de l'Ordre", "Prodige de l'Ordre", "Illusionniste", "Paladin", "Eclaireur"],
    bosses: ["Le héro d'Ementys", "La réponse des dieux"]
  },
  {
    id: "ext2",
    name: "2 : Les arts interdits",
    heroes: ["Guerrière Sylvom", "Imprégnée d'Ilhus", "Mage du sang", "Elu divin", "Roublarde", "Usurpatrice"],
    bosses: ["La grande Envoûteuse", "L'Assimilé"]
  },
  {
    id: "ext3",
    name: "3 : Les Corrompus",
    heroes: ["L'Exilée", "Mage renégat"],
    bosses: ["Varok le corrompu"]
  },
  {
    id: "ext4",
    name: "4 : Divine corruption",
    heroes: ["Boln l'Oculus", "Kelmain, l'ours de la Fierté", "Nève, l'ange noir", "Theily"],
    bosses: ["Thiamel, le faucheur de cité", "Thola, le fratricide", "Zeliah, la séduisante faucheuse"]
  },
  {
    id: "ext6",
    name: "6 : L'Arsenal",
    heroes: ["Artificière", "L'Etranger"],
    bosses: ["Le Profané"]
  },
  {
    id: "ext8",
    name: "8 : Conscription I",
    heroes: ["Mage du temps", "Maîtresse des éléments", "Jumeaux imprégnés d'Ilhus"],
    bosses: ["Moïra, Fileuse des augures"]
  },
  {
    id: "ex9",
    name: "9 : Liens sauvages",
    heroes: ["La Dompteuse"],
    bosses: [],
    familiars: ["Meute", "Caustrel", "Grisard", "Grizzly", "Mandragore", "Squelette", "Scalel", "Pelagor", "Nibble"]
  }
  // , { id: "ext3", name: "Extension 3 : Les corrompus", heroes: [], bosses: [] }
  // , { id: "ext4", name: "Extension 4 : Divine corruption", heroes: [], bosses: [] }
];
