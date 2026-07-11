// Images : photos réelles servies via LoremFlickr (mot-clé + verrou pour rester stables).
// Remplacez simplement `image` par vos propres photos (ex: import depuis src/assets) quand
// elles seront prêtes — la structure des données ne change pas.
const img = (keyword, lock) => `https://loremflickr.com/480/360/${keyword}/all?lock=${lock}`;

export const CATEGORIES = ["Burgers", "Poulet & Grillades", "Accompagnements", "Salades", "Desserts", "Boissons"];

export const CUISSON_OPTIONS = ["Bleu", "Saignant", "À point", "Bien cuit"];

export const SUPPLEMENTS = [
  { id: "bacon", name: "Bacon", price: 1000 },
  { id: "double_fromage", name: "Double fromage", price: 1500 },
  { id: "oeuf", name: "Œuf", price: 500 },
  { id: "avocat", name: "Avocat", price: 800 },
  { id: "sauce_piquante", name: "Sauce piquante", price: 300 },
];

export const REMOVALS = [
  { id: "sans_oignons", name: "Sans oignons" },
  { id: "sans_tomate", name: "Sans tomate" },
  { id: "sans_cornichon", name: "Sans cornichon" },
  { id: "sans_sauce", name: "Sans sauce" },
];

export const MENU_ITEMS = [
  // Burgers
  { id: "b1", category: "Burgers", name: "Burger Max", price: 3500, image: img("burger", 1), desc: "Pain brioché, bœuf 150g, cheddar, sauce maison.", tags: ["pimente"], customizable: true, needsCuisson: true },
  { id: "b2", category: "Burgers", name: "Burger Cheese", price: 3200, image: img("cheeseburger", 2), desc: "Bœuf, double cheddar fondant, oignons confits.", tags: ["allergene"], customizable: true, needsCuisson: true },
  { id: "b3", category: "Burgers", name: "Burger Bacon BBQ", price: 3800, image: img("bbq,burger", 3), desc: "Bœuf, bacon grillé, sauce barbecue fumée.", tags: ["pimente"], customizable: true, needsCuisson: true },
  { id: "b4", category: "Burgers", name: "Chicken Burger", price: 3000, image: img("chicken,burger", 4), desc: "Filet de poulet croustillant, salade, mayo.", tags: [], customizable: true, needsCuisson: false },
  { id: "b5", category: "Burgers", name: "Veggie Burger", price: 2800, image: img("veggie,burger", 5), desc: "Steak de légumes, avocat, roquette.", tags: ["vegetarien"], customizable: true, needsCuisson: false },
  { id: "b6", category: "Burgers", name: "Fish Burger", price: 3300, image: img("fish,sandwich", 6), desc: "Filet de poisson pané, sauce tartare.", tags: ["allergene"], customizable: true, needsCuisson: false },

  // Poulet & Grillades
  { id: "p1", category: "Poulet & Grillades", name: "Poulet braisé", price: 3000, image: img("grilled,chicken", 7), desc: "Poulet braisé aux épices locales.", tags: ["pimente"], customizable: true, needsCuisson: false },
  { id: "p2", category: "Poulet & Grillades", name: "Brochettes de bœuf", price: 3600, image: img("beef,skewer", 8), desc: "Brochettes marinées, grillées au feu de bois.", tags: ["pimente"], customizable: true, needsCuisson: true },
  { id: "p3", category: "Poulet & Grillades", name: "Brochettes", price: 2500, image: img("beef,skewer", 9), desc: "Brochettes marinées, sauce pimentée.", tags: ["pimente"], customizable: true, needsCuisson: false },
  { id: "p4", category: "Poulet & Grillades", name: "Côtelettes grillées", price: 4200, image: img("grilled,ribs", 10), desc: "Côtelettes de porc marinées et grillées.", tags: [], customizable: true, needsCuisson: true },
  { id: "p5", category: "Poulet & Grillades", name: "Poisson grillé", price: 3900, image: img("grilled,fish", 11), desc: "Poisson entier grillé, citron et épices.", tags: ["allergene"], customizable: false, needsCuisson: false },

  // Accompagnements
  { id: "a1", category: "Accompagnements", name: "Frites maison", price: 1200, image: img("french,fries", 12), desc: "Frites croustillantes coupées main.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "a2", category: "Accompagnements", name: "Frites patate douce", price: 1400, image: img("sweet,potato,fries", 13), desc: "Frites de patate douce légèrement sucrées.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "a3", category: "Accompagnements", name: "Onion rings", price: 1500, image: img("onion,rings", 14), desc: "Anneaux d'oignons panés et croustillants.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "a4", category: "Accompagnements", name: "Riz sauté", price: 1600, image: img("fried,rice", 15), desc: "Riz sauté aux légumes et épices douces.", tags: ["vegetarien"], customizable: false, needsCuisson: false },

  // Salades
  { id: "s1", category: "Salades", name: "Salade César", price: 1800, image: img("caesar,salad", 16), desc: "Salade, poulet grillé, parmesan, croûtons.", tags: [], customizable: true, needsCuisson: false },
  { id: "s2", category: "Salades", name: "Salade fraîcheur", price: 1600, image: img("garden,salad", 17), desc: "Crudités de saison, vinaigrette maison.", tags: ["vegetarien"], customizable: true, needsCuisson: false },
  { id: "s3", category: "Salades", name: "Salade avocat & crevettes", price: 2400, image: img("shrimp,avocado", 18), desc: "Avocat, crevettes sautées, sauce citronnée.", tags: ["allergene"], customizable: true, needsCuisson: false },

  // Desserts
  { id: "d1", category: "Desserts", name: "Glace vanille", price: 1000, image: img("vanilla,icecream", 19), desc: "Glace artisanale à la vanille de Madagascar.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "d2", category: "Desserts", name: "Brownie chocolat", price: 1500, image: img("chocolate,brownie", 20), desc: "Brownie fondant, éclats de noisette.", tags: ["allergene"], customizable: false, needsCuisson: false },
  { id: "d3", category: "Desserts", name: "Tarte aux fruits", price: 1700, image: img("fruit,tart", 21), desc: "Tarte pâtissière, fruits frais de saison.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "d4", category: "Desserts", name: "Cheesecake", price: 1900, image: img("cheesecake", 22), desc: "Cheesecake crémeux, coulis de fruits rouges.", tags: ["allergene"], customizable: false, needsCuisson: false },
  { id: "d5", category: "Desserts", name: "Beignets sucrés", price: 1200, image: img("donuts", 23), desc: "Beignets moelleux saupoudrés de sucre.", tags: ["vegetarien"], customizable: false, needsCuisson: false },

  // Boissons
  { id: "bo1", category: "Boissons", name: "Soda au choix", price: 800, image: img("soda,drink", 24), desc: "Coca-Cola, Fanta ou Sprite bien frais.", tags: [], customizable: false, needsCuisson: false },
  { id: "bo2", category: "Boissons", name: "Jus de fruits pressés", price: 1000, image: img("fresh,juice", 25), desc: "Jus 100% naturel, pressé du jour.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "bo3", category: "Boissons", name: "Bissap glacé", price: 900, image: img("hibiscus,drink", 26), desc: "Boisson locale à l'hibiscus, bien fraîche.", tags: ["vegetarien"], customizable: false, needsCuisson: false },
  { id: "bo4", category: "Boissons", name: "Milkshake vanille", price: 1600, image: img("milkshake", 27), desc: "Milkshake onctueux à la vanille.", tags: ["allergene"], customizable: false, needsCuisson: false },
  { id: "bo5", category: "Boissons", name: "Café glacé", price: 1300, image: img("iced,coffee", 28), desc: "Café corsé servi glacé, lait au choix.", tags: [], customizable: false, needsCuisson: false },
  { id: "bo6", category: "Boissons", name: "Eau minérale", price: 500, image: img("water,bottle", 29), desc: "Bouteille d'eau minérale 50cl.", tags: [], customizable: false, needsCuisson: false },
];
