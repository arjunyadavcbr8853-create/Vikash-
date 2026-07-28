export type Product = {
  id: string
  name: string
  unit: string
  price: number
  mrp: number
  image: string
  category: CategorySlug
  featured?: boolean
  bestSeller?: boolean
  rating: number
}

export type CategorySlug =
  | 'staples'
  | 'beverages'
  | 'personal-care'
  | 'dairy'
  | 'snacks'

export const categories: {
  slug: CategorySlug
  name: string
  blurb: string
  image: string
}[] = [
  {
    slug: 'staples',
    name: 'Daily Staples',
    blurb: 'Rice, atta, sugar, salt & cooking oil',
    image: '/products/rice.png',
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    blurb: 'Tea, cold drinks & refreshments',
    image: '/products/tea.png',
  },
  {
    slug: 'dairy',
    name: 'Dairy & Eggs',
    blurb: 'Farm fresh milk and eggs, daily',
    image: '/products/milk.png',
  },
  {
    slug: 'snacks',
    name: 'Snacks & Biscuits',
    blurb: 'Namkeen, biscuits & munchies',
    image: '/products/biscuits.png',
  },
  {
    slug: 'personal-care',
    name: 'Personal Care',
    blurb: 'Soap, shampoo & oral care',
    image: '/products/soap.png',
  },
]

export const products: Product[] = [
  {
    id: 'rice',
    name: 'Premium Basmati Rice',
    unit: '5 kg pack',
    price: 449,
    mrp: 560,
    image: '/products/rice.png',
    category: 'staples',
    featured: true,
    bestSeller: true,
    rating: 4.8,
  },
  {
    id: 'wheat-flour',
    name: 'Chakki Fresh Wheat Flour',
    unit: '5 kg bag',
    price: 235,
    mrp: 280,
    image: '/products/wheat-flour.png',
    category: 'staples',
    featured: true,
    bestSeller: true,
    rating: 4.7,
  },
  {
    id: 'sugar',
    name: 'Refined White Sugar',
    unit: '1 kg pack',
    price: 52,
    mrp: 62,
    image: '/products/sugar.png',
    category: 'staples',
    bestSeller: true,
    rating: 4.5,
  },
  {
    id: 'salt',
    name: 'Iodised Table Salt',
    unit: '1 kg pack',
    price: 24,
    mrp: 30,
    image: '/products/salt.png',
    category: 'staples',
    rating: 4.6,
  },
  {
    id: 'cooking-oil',
    name: 'Sunflower Cooking Oil',
    unit: '1 L bottle',
    price: 139,
    mrp: 175,
    image: '/products/cooking-oil.png',
    category: 'staples',
    featured: true,
    bestSeller: true,
    rating: 4.7,
  },
  {
    id: 'tea',
    name: 'Assam Gold Tea Leaves',
    unit: '500 g pack',
    price: 245,
    mrp: 320,
    image: '/products/tea.png',
    category: 'beverages',
    featured: true,
    rating: 4.9,
  },
  {
    id: 'biscuits',
    name: 'Glucose Biscuits Family Pack',
    unit: '800 g pack',
    price: 85,
    mrp: 100,
    image: '/products/biscuits.png',
    category: 'snacks',
    bestSeller: true,
    rating: 4.4,
  },
  {
    id: 'soap',
    name: 'Herbal Bathing Soap',
    unit: 'Pack of 4',
    price: 148,
    mrp: 196,
    image: '/products/soap.png',
    category: 'personal-care',
    rating: 4.5,
  },
  {
    id: 'shampoo',
    name: 'Anti-Hairfall Shampoo',
    unit: '340 ml bottle',
    price: 279,
    mrp: 349,
    image: '/products/shampoo.png',
    category: 'personal-care',
    featured: true,
    rating: 4.6,
  },
  {
    id: 'toothpaste',
    name: 'Complete Care Toothpaste',
    unit: '200 g tube',
    price: 112,
    mrp: 140,
    image: '/products/toothpaste.png',
    category: 'personal-care',
    rating: 4.5,
  },
  {
    id: 'milk',
    name: 'Farm Fresh Toned Milk',
    unit: '1 L pouch',
    price: 58,
    mrp: 66,
    image: '/products/milk.png',
    category: 'dairy',
    bestSeller: true,
    rating: 4.8,
  },
  {
    id: 'eggs',
    name: 'Brown Farm Eggs',
    unit: 'Tray of 6',
    price: 72,
    mrp: 90,
    image: '/products/eggs.png',
    category: 'dairy',
    featured: true,
    rating: 4.7,
  },
  {
    id: 'cold-drinks',
    name: 'Chilled Cola Soft Drink',
    unit: '750 ml bottle',
    price: 42,
    mrp: 50,
    image: '/products/cold-drinks.png',
    category: 'beverages',
    rating: 4.3,
  },
  {
    id: 'snacks',
    name: 'Crunchy Namkeen Mixture',
    unit: '400 g pack',
    price: 96,
    mrp: 120,
    image: '/products/snacks.png',
    category: 'snacks',
    bestSeller: true,
    rating: 4.6,
  },
]

export function discountPercent(product: Product) {
  return Math.round(((product.mrp - product.price) / product.mrp) * 100)
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export const STORE = {
  name: 'KYRO Kirana Store',
  owner: 'Arjun Rao Sahab',
  phone: '8853612015',
  whatsapp: '918853612015',
  email: 'arjunyadavcbr9336@gmail.com',
  address: 'Main Market Road, Chhatarpur, Madhya Pradesh 471001',
  hours: 'Mon – Sun · 7:00 AM to 10:00 PM',
}
