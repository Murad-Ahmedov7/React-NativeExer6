import { Product } from "@/models/product.model";

export const allProducts: Product[] = [
  {
    id: 1,
    name: "Coca-Cola 1L",
    price: 1.8,
    description: "Cold carbonated drink in a 1-liter plastic bottle.",
    imageUrl: "null",
  },
  {
    id: 2,
    name: "Milla Milk 1L",
    price: 2.2,
    description: "Fresh whole milk processed with UHT technology.",
    imageUrl: "null",
  },
  {
    id: 3,
    name: "Factory Bread",
    price: 0.7,
    description: "Daily fresh factory-baked bread.",
    imageUrl: null,
  },
  {
    id: 4,
    name: "Azerchay 100g",
    price: 3.5,
    description: "Traditional Azerbaijani black tea in a 100g package.",
    imageUrl: "file:///data/user/0/com.myapp/files/azerchay.jpg",
  },
];
