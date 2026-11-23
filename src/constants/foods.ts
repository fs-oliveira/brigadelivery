export const foodCategories = ["Preto", "Branco", "Especiais"] as const;

export type FoodCategory = (typeof foodCategories)[number];

export type Food = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: number;
};

export const foods: Food[] = [
  {
    id: 1,
    name: "Tradicional",
    price: 1.5,
    category: "Preto",
    image: require("../../assets/images/produtos/Tradicional.webp"),
  },

  {
    id: 2,
    name: "Chocolate Branco",
    price: 1.5,
    category: "Branco",
    image: require("../../assets/images/produtos/chocobranco.webp"),
  },

  {
    id: 3,
    name: "Leite em pó",
    price: 2,
    category: "Branco",
    image: require("../../assets/images/produtos/leiteempo.webp"),
  },

  {
    id: 4,
    name: "Doce de Leite",
    price: 3,
    category: "Especiais",
    image: require("../../assets/images/produtos/docedeleite.webp"),
  },

  {
    id: 5,
    name: "Coco ralado",
    price: 3.5,
    category: "Especiais",
    image: require("../../assets/images/produtos/Coco.webp"),
  },

  {
    id: 6,
    name: "Pistache",
    price: 5,
    category: "Especiais",
    image: require("../../assets/images/produtos/pistache.webp"),
  },
];
