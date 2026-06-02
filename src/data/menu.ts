export type MenuCategoryId =
  | "all"
  | "starters"
  | "cheesesteaks"
  | "mains"
  | "sides"
  | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategoryId, "all">;
  popular?: boolean;
  tags?: ("V" | "GF" | "Spicy")[];
};

export const menuCategories: { id: MenuCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cheesesteaks", label: "Cheesesteaks" },
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

export const menuItems: MenuItem[] = [
  {
    id: "wings",
    name: "Buffalo Wings",
    description: "Classic Philly-style wings with blue cheese dip.",
    price: 9.5,
    category: "starters",
    popular: true,
    tags: ["Spicy"],
  },
  {
    id: "mozz",
    name: "Mozzarella Sticks",
    description: "Golden fried, marinara on the side.",
    price: 7.5,
    category: "starters",
    tags: ["V"],
  },
  {
    id: "nachos",
    name: "Loaded Nachos",
    description: "Cheese, jalapeños, salsa, sour cream.",
    price: 8.95,
    category: "starters",
  },
  {
    id: "classic-steak",
    name: "The Classic Cheesesteak",
    description: "Thin-cut ribeye, Cooper sharp, onions on a hoagie roll.",
    price: 14.95,
    category: "cheesesteaks",
    popular: true,
  },
  {
    id: "mushroom-steak",
    name: "Mushroom Cheesesteak",
    description: "Sautéed mushrooms, provolone, wit or witout onions.",
    price: 14.5,
    category: "cheesesteaks",
  },
  {
    id: "chicken-steak",
    name: "Chicken Cheesesteak",
    description: "Marinated chicken, melted cheese, house seasoning.",
    price: 13.95,
    category: "cheesesteaks",
  },
  {
    id: "hoagie",
    name: "Italian Hoagie",
    description: "Salami, capicola, provolone, lettuce, oil & vinegar.",
    price: 12.5,
    category: "mains",
  },
  {
    id: "burger",
    name: "Dive Bar Burger",
    description: "Double patty, American cheese, pickles, special sauce.",
    price: 15.5,
    category: "mains",
    popular: true,
  },
  {
    id: "mac",
    name: "Mac & Cheese Bowl",
    description: "Creamy three-cheese blend, breadcrumb top.",
    price: 11.0,
    category: "mains",
    tags: ["V"],
  },
  {
    id: "fries",
    name: "Boardwalk Fries",
    description: "Crispy seasoned fries, ketchup & mayo.",
    price: 4.5,
    category: "sides",
    tags: ["V", "GF"],
  },
  {
    id: "rings",
    name: "Onion Rings",
    description: "Beer-battered, chipotle aioli.",
    price: 5.5,
    category: "sides",
    tags: ["V"],
  },
  {
    id: "citywide",
    name: "Citywide Special",
    description: "Shot of whiskey + can of beer — Philly tradition.",
    price: 8.0,
    category: "drinks",
    popular: true,
  },
  {
    id: "pabst",
    name: "Pabst Blue Ribbon",
    description: "Cold can, dive-bar classic.",
    price: 5.5,
    category: "drinks",
  },
  {
    id: "bud",
    name: "Budweiser",
    description: "Draft or bottle.",
    price: 6.0,
    category: "drinks",
  },
  {
    id: "lemonade",
    name: "House Lemonade",
    description: "Fresh, not too sweet.",
    price: 3.5,
    category: "drinks",
    tags: ["V", "GF"],
  },
];
