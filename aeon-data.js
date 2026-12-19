// ============================================================
//  Contenu Aeon's End : boîtes, règles de némésis, mise en place
//  Ce fichier ne contient QUE des données : on peut le modifier
//  sans toucher à index.html.
// ============================================================

// Format des cartes : ["nom", coût en éther].
const AE_BOXES = [
  {
    id: "we", name: "Guerre Éternelle", standalone: true,
    nemeses: ["Sorcière du Portail", "Couronne Creuse", "Démon des Voiles", "Titan de l'Ombre"],
    mages: ["Dezmodia", "Garu", "Gex", "Mazahaedron", "Mist", "Quilius", "Ulgimor", "Yan Magda"],
    gems: [["Pierre de sang", 6], ["Minerai de la Brèche", 4], ["Diamant inquiétant", 3], ["Lingot erratique", 5],
           ["Magnétite congelée", 3], ["Bouquet de scories", 4], ["Verre pyroclastique", 3]],
    relics: [["Boussole de cairn", 4], ["Parchemin du conclave", 3], ["Attrapeur de démons", 3],
             ["Totem de mage", 2], ["Fétiche primordial", 4], ["Gantelet de vorticité", 6]],
    spells: [["Aurore", 5], ["Carbonisation", 4], ["Flèche céleste", 5], ["Conjuration des oubliés", 6],
             ["Champ de convection", 5], ["Crystallisation", 8], ["Equilibre", 7], ["Torrent ardent", 5],
             ["Eclair déchirant", 4], ["Mèche", 4], ["Forge Nova", 6], ["Afflux pyrotechnique", 4],
             ["Retour à la poussière", 7], ["Familier imaginaire", 3]]
  },
  {
    id: "par", name: "Les Parias", standalone: true,
    nemeses: ["Expérience 153", "Voleur de rêves", "Necrosbire", "Fontaine des Ames"],
    mages: ["Qu", "Kel", "Ylia", "Z'hana vieille", "Taqren", "Thraxir"],
    gems: [["Péridot en Fusion", 3], ["Spirale d'Ambre", 3], ["Phénixium Fossilisé", 4], ["Cyclite Oblongue", 4], ["Saphir Galvanisé", 4], 
           ["Héliolite Intense", 5], ["Sazite de Duplication", 6], ["Pyrite Instable", 2]
          ],
    relics: [["Racive Carnivore", 3], ["Circuit de Reconstitution", 3], ["Orbe des Profondeurs", 3], ["Dague de Faille", 3], 
             ["Altérateur de Destin", 4], ["Chaîne de   Restitution", 4], 
             ["Réflecteur de Transmutation", 5], ["Soleil en Bouteille", 6], ["Vortex Déséquilibré", 7]
            ],
    spells: [["Relai Arcanique", 8], ["Tornade de Lucidité", 6], ["Flèche Eclair", 5], ["Morsure Ingénieuse", 4],
             ["Combustion Enrichie", 4], ["Orage Jumelé", 3], ["Givre Renforcé", 2], ["Confluence de Radiance", 5], ["Eclair Destructeur", 4],
             ["Faille Instable", 5], ["Afflux de Volonté", 5], ["Vivacité d'Esprit", 6], ["Effusion de Flammes", 6], ["Explosion Etourdissante", 8]]
  },
  {
    id: "void", name: "Le Vide", standalone: false,
    nemeses: ["Chevalier des entraves", "Demoiselle des épines"],
    mages: ["Moineau", "Xaxos, Héraut du vide"],
    gems: [["Scarabée fossilisé", 3]],
    relics: [["Clé dimensionnelle", 8], ["Cachet de l'éternité", 3]],
    spells: [["Embrasement", 3], ["Fulminer", 5], ["Feu intérieur", 2], ["Resonance", 6], ["Flèche thermique", 4]]
  }
  // Pour ajouter une boîte : copier un bloc ci-dessus avec ses listes.
  // standalone: true = boîte de base jouable seule ; false (ou absent) = extension.
];

// Règles propres à certains némésis
const NEMESIS_RULES = {
  "Demoiselle des épines": {
    minDistinctCosts: 5,
    note: "Demoiselle des épines : le marché final doit avoir au moins 5 coûts différents. Au setup, détruire 2 cartes dans chaque pile de gemmes."
  }
};

// Deck du némésis : nombre de cartes de base par niveau (1, 2, 3) selon le nombre de joueurs.
const NEMESIS_BASE = { 1: [1, 3, 7], 2: [3, 5, 7], 3: [5, 6, 7], 4: [8, 7, 7] };
// Avec trésors : nombre de cartes de base remplacées par des « base améliorées », par niveau.
// Index = niveau de trésors atteint (0 = aucun, 1 = niv. 1, 2 = niv. 1+2, 3 = niv. 1+2+3).
const TREASURE_UPGRADES = [[0, 0, 0], [1, 3, 3], [2, 4, 5], [3, 5, 7]];
const TREASURE_LABELS = ["Normal", "Trésors 1", "Trésors 1+2", "Trésors 1+2+3"];
