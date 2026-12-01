export interface MenuItem {
  id: string;
  name: string;
  course: "Small Plates" | "Wood-Fired Mains" | "Tasting Menu" | "Desserts" | "Cellar Pairings";
  price: number;
  description: string;
  tags: ("Signature" | "GF" | "Vegetarian")[];
  image?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Hearth-Seared Diver Scallops",
    course: "Small Plates",
    price: 28,
    description: "Saffron fumet, charred baby fennel, crispy sage leaves, and Meyer lemon oil.",
    tags: ["Signature", "GF"],
    image: "/images/dish-scallops.jpg",
  },
  {
    id: "m2",
    name: "Coal-Roasted Heirloom Beets",
    course: "Small Plates",
    price: 21,
    description: "Whipped goat curd, toasted Piedmont hazelnuts, aged sherry reduction, wild sorrel.",
    tags: ["GF", "Vegetarian"],
  },
  {
    id: "m3",
    name: "Smoked Bone Marrow & Brioche",
    course: "Small Plates",
    price: 26,
    description: "White-oak roasted marrow, caramelized shallot marmalade, parsley caper gremolata.",
    tags: ["Signature"],
  },
  {
    id: "m4",
    name: "45-Day Dry-Aged Prime Ribeye",
    course: "Wood-Fired Mains",
    price: 74,
    description: "Seared over live white oak embers, smoked sage butter, charred shallots, black garlic jus.",
    tags: ["Signature", "GF"],
    image: "/images/dish-ribeye.jpg",
  },
  {
    id: "m5",
    name: "Cedar-Planked Wild Halibut",
    course: "Wood-Fired Mains",
    price: 54,
    description: "Fennel pollen crust, roasted chanterelles, crushed fingerlings, champagne beurre blanc.",
    tags: ["GF"],
  },
  {
    id: "m6",
    name: "Ember-Glazed Maitake Steak",
    course: "Wood-Fired Mains",
    price: 42,
    description: "Pressed wild maitake cluster, smoked celeriac purée, pickled spruce tips, truffle tare.",
    tags: ["GF", "Vegetarian"],
  },
  {
    id: "m7",
    name: "Seven-Course Hearth Tasting",
    course: "Tasting Menu",
    price: 165,
    description: "Executive Chef Julien Morel's seasonal progression celebrating live fire, coastal shellfish, and dry-aged cuts.",
    tags: ["Signature"],
  },
  {
    id: "m8",
    name: "Botanical Fire Tasting",
    course: "Tasting Menu",
    price: 145,
    description: "Seven-course plant-forward menu highlighting wood-roasted roots, wild fungi, and heritage grains.",
    tags: ["Vegetarian", "GF"],
  },
  {
    id: "m9",
    name: "Burnt Honey & Sage Tart",
    course: "Desserts",
    price: 19,
    description: "Smoked crème fraîche gelato, flaky sea salt, toasted buckwheat crumble.",
    tags: ["Signature", "Vegetarian"],
  },
  {
    id: "m10",
    name: "70% Valrhona Ash Soufflé",
    course: "Desserts",
    price: 22,
    description: "Warm dark chocolate soufflé, espresso anglaise, candied blood orange peel.",
    tags: ["Vegetarian"],
  },
  {
    id: "m11",
    name: "Sommelier Grand Cru Pairing",
    course: "Cellar Pairings",
    price: 95,
    description: "Five curated old-world pours from Burgundy, Barolo, and Northern Rhône selected to match each course.",
    tags: ["Signature", "GF"],
    image: "/images/wine-cellar.jpg",
  },
  {
    id: "m12",
    name: "Zero-Proof Botanical Pairing",
    course: "Cellar Pairings",
    price: 58,
    description: "House-smoked teas, verjus infusions, and barrel-aged orchard shrubs.",
    tags: ["GF", "Vegetarian"],
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "The Main Hearth Dining Room",
    category: "Atmosphere",
    image: "/images/hero-hearth.jpg",
  },
  {
    id: "g2",
    title: "45-Day Dry-Aged Oak Ribeye",
    category: "Cuisine",
    image: "/images/dish-ribeye.jpg",
  },
  {
    id: "g3",
    title: "Diver Scallops & Saffron Fumet",
    category: "Cuisine",
    image: "/images/dish-scallops.jpg",
  },
  {
    id: "g4",
    title: "Evening Burgundy Service",
    category: "Cellar",
    image: "/images/wine-cellar.jpg",
  },
];
