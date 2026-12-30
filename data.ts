// Trendy Eats - Sample Data & Types
// This file powers the demo. Replace with Supabase queries in production.

export type MenuCategory =
  | "mains"
  | "seafood"
  | "sides"
  | "desserts"
  | "drinks"
  | "specials";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular?: boolean;
  soldOut?: boolean;
  customizations?: {
    id: string;
    name: string;
    options: { id: string; name: string; price: number }[];
    required?: boolean;
    max?: number;
  }[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedCustomizations: Record<string, string[]>;
  specialInstructions?: string;
  lineTotal: number;
}

export interface LocationSchedule {
  day: string;
  location: string;
  address: string;
  hours: string;
  notes?: string;
}

export interface TruckLocation {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  updatedAt: string;
  hours: string;
  notes?: string;
}

export const BUSINESS = {
  name: "Trendy Eats",
  tagline: "Southern Soul. Modern Taste.",
  phone: "(214) 555-0199",
  email: "hello@trendyeats.com",
  cateringEmail: "catering@trendyeats.com",
  address: "Serving the DFW Metroplex",
  social: {
    instagram: "https://instagram.com/trendyeats",
    facebook: "https://facebook.com/trendyeats",
    tiktok: "https://tiktok.com/@trendyeats",
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "fried-chicken",
    name: "Signature Fried Chicken",
    description:
      "Crispy buttermilk-brined chicken, seasoned with our house spice blend. Served with two sides.",
    price: 16.99,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop",
    popular: true,
    customizations: [
      {
        id: "pieces",
        name: "Pieces",
        required: true,
        options: [
          { id: "2pc", name: "2 Piece", price: 0 },
          { id: "3pc", name: "3 Piece (+$4)", price: 4 },
          { id: "4pc", name: "4 Piece (+$7)", price: 7 },
        ],
      },
      {
        id: "sides",
        name: "Choose 2 Sides",
        required: true,
        max: 2,
        options: [
          { id: "mac", name: "Mac & Cheese", price: 0 },
          { id: "greens", name: "Collard Greens", price: 0 },
          { id: "beans", name: "Baked Beans", price: 0 },
          { id: "slaw", name: "Coleslaw", price: 0 },
          { id: "fries", name: "Seasoned Fries", price: 0 },
          { id: "yams", name: "Candied Yams", price: 0 },
        ],
      },
    ],
  },
  {
    id: "smothered-pork",
    name: "Smothered Pork Chops",
    description:
      "Bone-in pork chops slow-cooked in rich onion gravy. Served over rice with one side.",
    price: 17.99,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "oxtail",
    name: "Braised Oxtail",
    description:
      "Fall-off-the-bone oxtail in a deep, savory gravy. Served with rice and plantains.",
    price: 22.99,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=400&fit=crop",
  },
  {
    id: "meatloaf",
    name: "Homestyle Meatloaf",
    description:
      "Classic meatloaf glazed with our sweet-and-savory sauce. Mashed potatoes and green beans.",
    price: 15.99,
    category: "mains",
    image:
      "https://images.unsplash.com/photo-1528735602781-4a4cebe11591?w=600&h=400&fit=crop",
  },
  {
    id: "catfish",
    name: "Crispy Catfish",
    description:
      "Cornmeal-crusted catfish fillets, golden and flaky. Served with hushpuppies and tartar sauce.",
    price: 18.99,
    category: "seafood",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "shrimp-n-grits",
    name: "Shrimp & Grits",
    description:
      "Gulf shrimp in a creamy Cajun sauce over stone-ground cheese grits.",
    price: 19.99,
    category: "seafood",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop",
  },
  {
    id: "fish-platter",
    name: "Seafood Platter",
    description:
      "Catfish, shrimp, and crab cakes with fries, coleslaw, and dipping sauces.",
    price: 24.99,
    category: "seafood",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop",
  },
  {
    id: "mac-cheese",
    name: "Mac & Cheese",
    description: "Creamy three-cheese macaroni baked with a golden crust.",
    price: 5.99,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=600&h=400&fit=crop",
  },
  {
    id: "collards",
    name: "Collard Greens",
    description: "Slow-simmered with smoked turkey and a touch of vinegar.",
    price: 4.99,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
  },
  {
    id: "candied-yams",
    name: "Candied Yams",
    description: "Sweet potatoes glazed with brown sugar, butter, and cinnamon.",
    price: 4.99,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=400&fit=crop",
  },
  {
    id: "cornbread",
    name: "Honey Cornbread",
    description: "Warm, slightly sweet cornbread with a honey butter glaze.",
    price: 3.99,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop",
  },
  {
    id: "fries",
    name: "Seasoned Fries",
    description: "Crispy fries tossed in our house seasoning blend.",
    price: 4.49,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
  },
  {
    id: "peach-cobbler",
    name: "Peach Cobbler",
    description:
      "Warm spiced peaches under a buttery biscuit topping. Optional ice cream.",
    price: 6.99,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&h=400&fit=crop",
    popular: true,
    customizations: [
      {
        id: "ice-cream",
        name: "Add Ice Cream",
        options: [
          { id: "none", name: "No ice cream", price: 0 },
          { id: "vanilla", name: "Vanilla ice cream (+$1.50)", price: 1.5 },
        ],
      },
    ],
  },
  {
    id: "banana-pudding",
    name: "Banana Pudding",
    description:
      "Classic layered banana pudding with vanilla wafers and whipped cream.",
    price: 5.99,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop",
  },
  {
    id: "sweet-potato-pie",
    name: "Sweet Potato Pie",
    description: "Silky sweet potato filling in a flaky crust. A Southern classic.",
    price: 5.49,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=600&h=400&fit=crop",
  },
  {
    id: "sweet-tea",
    name: "Sweet Tea",
    description: "Fresh-brewed Southern sweet tea. Large 32oz.",
    price: 2.99,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop",
  },
  {
    id: "lemonade",
    name: "Fresh Lemonade",
    description: "House-made lemonade, perfectly tart and sweet.",
    price: 3.49,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1523677011783-c91d1bbe2fdc?w=600&h=400&fit=crop",
  },
  {
    id: "soda",
    name: "Fountain Soda",
    description: "Coke, Diet Coke, Sprite, or Root Beer.",
    price: 2.49,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600&h=400&fit=crop",
  },
  {
    id: "special-ribs",
    name: "Today's Special: BBQ Ribs",
    description:
      "Half rack of fall-off-the-bone ribs with our signature BBQ sauce, two sides, and cornbread.",
    price: 19.99,
    category: "specials",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "special-gumbo",
    name: "Today's Special: Chicken & Sausage Gumbo",
    description:
      "Rich, dark-roux gumbo with chicken, andouille, and okra. Served over rice.",
    price: 14.99,
    category: "specials",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&h=400&fit=crop",
  },
];

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  mains: "Main Dishes",
  seafood: "Seafood",
  sides: "Side Dishes",
  desserts: "Desserts",
  drinks: "Drinks",
  specials: "Daily Specials",
};

export const CURRENT_LOCATION: TruckLocation = {
  name: "Legacy West Plaza",
  address: "5700 Legacy Dr",
  city: "Plano",
  state: "TX",
  zip: "75024",
  lat: 33.0786,
  lng: -96.8236,
  updatedAt: "2026-12-28T10:00:00-06:00",
  hours: "11:00 AM – 8:00 PM",
  notes: "Parked near the main fountain entrance. Look for the black & gold truck!",
};

export const WEEKLY_SCHEDULE: LocationSchedule[] = [
  {
    day: "Monday",
    location: "Legacy West Plaza",
    address: "5700 Legacy Dr, Plano, TX 75024",
    hours: "11 AM – 8 PM",
  },
  {
    day: "Tuesday",
    location: "Downtown Plano",
    address: "1000 E 15th St, Plano, TX 75074",
    hours: "11 AM – 7 PM",
  },
  {
    day: "Wednesday",
    location: "Frisco Square",
    address: "8899 Main St, Frisco, TX 75034",
    hours: "11 AM – 8 PM",
  },
  {
    day: "Thursday",
    location: "The Star (Cowboys)",
    address: "1 Cowboys Way, Frisco, TX 75034",
    hours: "11 AM – 9 PM",
  },
  {
    day: "Friday",
    location: "Legacy West Plaza",
    address: "5700 Legacy Dr, Plano, TX 75024",
    hours: "11 AM – 9 PM",
  },
  {
    day: "Saturday",
    location: "Farmers Market – Downtown",
    address: "1000 E 15th St, Plano, TX 75074",
    hours: "10 AM – 6 PM",
    notes: "Special weekend menu available",
  },
  {
    day: "Sunday",
    location: "Closed / Private Events",
    address: "—",
    hours: "Closed",
    notes: "Available for private catering",
  },
];

export const TESTIMONIALS = [
  {
    id: "1",
    name: "Marcus J.",
    text: "Best fried chicken I've had in Dallas. The seasoning is perfect and the sides are authentic.",
    rating: 5,
  },
  {
    id: "2",
    name: "Keisha R.",
    text: "We ordered for a family gathering and everything arrived hot and delicious. Highly recommend the catering!",
    rating: 5,
  },
  {
    id: "3",
    name: "David L.",
    text: "Found the truck at Legacy West. Peach cobbler was unreal. Already planning my next visit.",
    rating: 5,
  },
];

export const TAX_RATE = 0.0825;

export function calculateLineTotal(
  item: MenuItem,
  quantity: number,
  selectedCustomizations: Record<string, string[]>
): number {
  let unit = item.price;
  if (item.customizations) {
    for (const cust of item.customizations) {
      const selected = selectedCustomizations[cust.id] || [];
      for (const optId of selected) {
        const opt = cust.options.find((o) => o.id === optId);
        if (opt) unit += opt.price;
      }
    }
  }
  return Math.round(unit * quantity * 100) / 100;
}
