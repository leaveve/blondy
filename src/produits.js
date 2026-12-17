import fondDeTeint from './assets/fond-de-teint.jpg';
import lipStick from './assets/lipStick.jpg';
import mascara from './assets/mascara.jpg';
import palette from './assets/palette.jpg';
import blush from './assets/blush.jpg';
import gloss from './assets/gloss.jpg';
import vernis from './assets/vernis.jpg';
import eyeliner from './assets/eyeliner.jpg';
const produits = [
  {
    id: 1,
    nom: "Fond de teint Velours",
    categorie: "Teint",
    prix: 29.90,
    note: 4.5,
    image: fondDeTeint,
    description: "Un fond de teint léger au fini mat, longue tenue.",
    teintes: [
      { nom: "Porcelaine", couleur: "#f3d9c6" },
      { nom: "Beige", couleur: "#e0b896" },
      { nom: "Caramel", couleur: "#b98157" },
    ],
  },
  {
    id: 2,
    nom: "Rouge à lèvres Satin",
    categorie: "Lèvres",
    prix: 18.50,
    note: 4.8,
    image: lipStick,
    description: "Une couleur intense et un fini satiné confortable.",
    teintes: [
      { nom: "Rouge passion", couleur: "#b91c1c" },
      { nom: "Rose nude", couleur: "#d8a1a4" },
      { nom: "Framboise", couleur: "#9d174d" },
    ],
  },
  {
    id: 3,
    nom: "Mascara Volume XXL",
    categorie: "Yeux",
    prix: 15.90,
    note: 4.2,
    image: mascara,
    description: "Des cils plus longs et plus volumineux dès la première couche.",
    teintes: [{ nom: "Noir intense", couleur: "#111827" }],
  },
  {
    id: 4,
    nom: "Palette Nude",
    categorie: "Yeux",
    prix: 34.00,
    note: 4.7,
    image: palette,
    description: "Douze fards à paupières aux tons chauds, mats et irisés.",
    teintes: [{ nom: "Nude", couleur: "#c8a27c" }],
  },
  {
    id: 5,
    nom: "Blush BubblePink",
    categorie: "Teint",
    prix: 16.00,
    note: 4.1,
    image: blush,
    description: "Un blush poudre pour un effet bonne mine naturel.",
    teintes: [
      { nom: "Pêche", couleur: "#f4a38c" },
      { nom: "Rose", couleur: "#ec8fa4" },
    ],
  },
  {
    id: 6,
    nom: "Gloss Cristal",
    categorie: "Lèvres",
    prix: 12.90,
    note: 3.9,
    image: gloss,
    description: "Un gloss brillant et non collant.",
    teintes: [
      { nom: "Transparent", couleur: "#fbe7ec" },
      { nom: "Rosé", couleur: "#f9a8d4" },
    ],
  },
  {
    id: 7,
    nom: "Vernis Glam",
    categorie: "Ongles",
    prix: 9.90,
    note: 4.3,
    image: vernis,
    description: "Un vernis brillant qui sèche en 60 secondes.",
    teintes: [
      { nom: "Bordeaux", couleur: "#7f1d1d" },
      { nom: "Rose poudré", couleur: "#f5c2c7" },
      { nom: "Nude", couleur: "#e7c9b1" },
    ],
  },
  {
    id: 8,
    nom: "Eyeliner Précision",
    categorie: "Yeux",
    prix: 13.50,
    note: 4.6,
    image: eyeliner,
    description: "Une pointe feutre fine pour un trait net.",
    teintes: [{ nom: "Noir", couleur: "#000000" }],
  },
];

export default produits;