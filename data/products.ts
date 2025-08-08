import { Product } from '@/types';
import { getCategoryById } from './categories';

export const products: Product[] = [
  // Electronics - Smartphones
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    description: 'The most advanced iPhone ever with titanium design and A17 Pro chip.',
    price: 999,
    originalPrice: 1099,
    images: [
      'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('smartphones')!,
    subcategory: 'smartphones',
    brand: 'Apple',
    rating: 4.8,
    reviewCount: 1245,
    inStock: true,
    stockQuantity: 50,
    variants: [
      { id: 'color-natural', name: 'Color', value: 'Natural Titanium', inStock: true, stockQuantity: 20 },
      { id: 'color-blue', name: 'Color', value: 'Blue Titanium', inStock: true, stockQuantity: 15 },
      { id: 'color-white', name: 'Color', value: 'White Titanium', inStock: true, stockQuantity: 15 },
      { id: 'storage-128', name: 'Storage', value: '128GB', inStock: true, stockQuantity: 30 },
      { id: 'storage-256', name: 'Storage', value: '256GB', price: 100, inStock: true, stockQuantity: 20 },
    ],
    tags: ['premium', 'latest', 'bestseller'],
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '128GB - 1TB',
      'Camera': 'Pro camera system',
      'Battery': 'Up to 23 hours video',
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'samsung-galaxy-s24',
    name: 'Samsung Galaxy S24',
    description: 'Revolutionary AI smartphone with advanced camera capabilities.',
    price: 899,
    images: [
      'https://images.pexels.com/photos/1647976/pexels-photo-1647976.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('smartphones')!,
    subcategory: 'smartphones',
    brand: 'Samsung',
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    stockQuantity: 35,
    variants: [
      { id: 'color-phantom-black', name: 'Color', value: 'Phantom Black', inStock: true, stockQuantity: 15 },
      { id: 'color-cream', name: 'Color', value: 'Cream', inStock: true, stockQuantity: 10 },
      { id: 'color-violet', name: 'Color', value: 'Violet', inStock: true, stockQuantity: 10 },
    ],
    tags: ['ai', 'camera', 'android'],
    specifications: {
      'Display': '6.2" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '8GB',
      'Storage': '256GB',
      'Camera': '50MP Triple Camera',
    },
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-10T08:00:00Z',
  },

  // Electronics - Laptops
  {
    id: 'macbook-pro-16',
    name: 'MacBook Pro 16"',
    description: 'Supercharged for pros with M3 Pro and M3 Max chips.',
    price: 2499,
    images: [
      'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('laptops')!,
    subcategory: 'laptops',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 567,
    inStock: true,
    stockQuantity: 25,
    variants: [
      { id: 'chip-m3-pro', name: 'Chip', value: 'M3 Pro', inStock: true, stockQuantity: 15 },
      { id: 'chip-m3-max', name: 'Chip', value: 'M3 Max', price: 400, inStock: true, stockQuantity: 10 },
      { id: 'storage-512gb', name: 'Storage', value: '512GB SSD', inStock: true, stockQuantity: 20 },
      { id: 'storage-1tb', name: 'Storage', value: '1TB SSD', price: 200, inStock: true, stockQuantity: 5 },
    ],
    tags: ['professional', 'creative', 'performance'],
    specifications: {
      'Display': '16.2" Liquid Retina XDR',
      'Chip': 'M3 Pro or M3 Max',
      'Memory': 'Up to 128GB unified memory',
      'Storage': 'Up to 8TB SSD',
      'Battery': 'Up to 22 hours',
    },
    createdAt: '2024-01-12T12:00:00Z',
    updatedAt: '2024-01-12T12:00:00Z',
  },

  // Fashion - Men's Clothing
  {
    id: 'premium-wool-coat',
    name: 'Premium Wool Overcoat',
    description: 'Elegant wool overcoat perfect for formal occasions.',
    price: 299,
    originalPrice: 399,
    images: [
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('mens-clothing')!,
    subcategory: 'mens-clothing',
    brand: 'Elegance Co.',
    rating: 4.5,
    reviewCount: 234,
    inStock: true,
    stockQuantity: 40,
    variants: [
      { id: 'size-s', name: 'Size', value: 'Small', inStock: true, stockQuantity: 8 },
      { id: 'size-m', name: 'Size', value: 'Medium', inStock: true, stockQuantity: 12 },
      { id: 'size-l', name: 'Size', value: 'Large', inStock: true, stockQuantity: 15 },
      { id: 'size-xl', name: 'Size', value: 'X-Large', inStock: true, stockQuantity: 5 },
      { id: 'color-charcoal', name: 'Color', value: 'Charcoal', inStock: true, stockQuantity: 20 },
      { id: 'color-navy', name: 'Color', value: 'Navy', inStock: true, stockQuantity: 20 },
    ],
    tags: ['formal', 'winter', 'wool'],
    specifications: {
      'Material': '100% Pure Wool',
      'Fit': 'Tailored Fit',
      'Care': 'Dry Clean Only',
      'Origin': 'Made in Italy',
    },
    createdAt: '2024-01-08T14:00:00Z',
    updatedAt: '2024-01-08T14:00:00Z',
  },

  // Fashion - Women's Clothing
  {
    id: 'elegant-summer-dress',
    name: 'Elegant Summer Dress',
    description: 'Flowy summer dress perfect for casual and semi-formal occasions.',
    price: 89,
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('womens-clothing')!,
    subcategory: 'womens-clothing',
    brand: 'Summer Bloom',
    rating: 4.3,
    reviewCount: 456,
    inStock: true,
    stockQuantity: 60,
    variants: [
      { id: 'size-xs', name: 'Size', value: 'XS', inStock: true, stockQuantity: 10 },
      { id: 'size-s', name: 'Size', value: 'S', inStock: true, stockQuantity: 15 },
      { id: 'size-m', name: 'Size', value: 'M', inStock: true, stockQuantity: 20 },
      { id: 'size-l', name: 'Size', value: 'L', inStock: true, stockQuantity: 15 },
      { id: 'color-floral', name: 'Pattern', value: 'Floral Print', inStock: true, stockQuantity: 30 },
      { id: 'color-solid', name: 'Pattern', value: 'Solid Blue', inStock: true, stockQuantity: 30 },
    ],
    tags: ['casual', 'summer', 'comfortable'],
    specifications: {
      'Material': '95% Cotton, 5% Elastane',
      'Length': 'Midi Length',
      'Care': 'Machine Washable',
      'Fit': 'Relaxed Fit',
    },
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-05T09:00:00Z',
  },

  // Home - Furniture
  {
    id: 'modern-sofa-set',
    name: 'Modern 3-Piece Sofa Set',
    description: 'Contemporary sofa set with premium upholstery and comfort.',
    price: 1299,
    originalPrice: 1599,
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('furniture')!,
    subcategory: 'furniture',
    brand: 'Modern Living',
    rating: 4.7,
    reviewCount: 189,
    inStock: true,
    stockQuantity: 15,
    variants: [
      { id: 'color-grey', name: 'Color', value: 'Charcoal Grey', inStock: true, stockQuantity: 8 },
      { id: 'color-beige', name: 'Color', value: 'Cream Beige', inStock: true, stockQuantity: 7 },
      { id: 'material-fabric', name: 'Material', value: 'Premium Fabric', inStock: true, stockQuantity: 10 },
      { id: 'material-leather', name: 'Material', value: 'Genuine Leather', price: 300, inStock: true, stockQuantity: 5 },
    ],
    tags: ['furniture', 'living-room', 'modern'],
    specifications: {
      'Dimensions': '88" W x 38" D x 35" H',
      'Seating': 'Seats 3-4 people',
      'Frame': 'Hardwood Frame',
      'Warranty': '5 Year Limited Warranty',
    },
    createdAt: '2024-01-03T11:00:00Z',
    updatedAt: '2024-01-03T11:00:00Z',
  },

  // Sports - Fitness
  {
    id: 'professional-yoga-mat',
    name: 'Professional Yoga Mat',
    description: 'Premium non-slip yoga mat for all types of yoga practice.',
    price: 49,
    images: [
      'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('fitness')!,
    subcategory: 'fitness',
    brand: 'ZenFit',
    rating: 4.4,
    reviewCount: 678,
    inStock: true,
    stockQuantity: 100,
    variants: [
      { id: 'color-purple', name: 'Color', value: 'Purple', inStock: true, stockQuantity: 30 },
      { id: 'color-blue', name: 'Color', value: 'Ocean Blue', inStock: true, stockQuantity: 25 },
      { id: 'color-pink', name: 'Color', value: 'Rose Pink', inStock: true, stockQuantity: 25 },
      { id: 'color-black', name: 'Color', value: 'Classic Black', inStock: true, stockQuantity: 20 },
      { id: 'thickness-6mm', name: 'Thickness', value: '6mm', inStock: true, stockQuantity: 50 },
      { id: 'thickness-8mm', name: 'Thickness', value: '8mm', price: 10, inStock: true, stockQuantity: 50 },
    ],
    tags: ['yoga', 'fitness', 'wellness'],
    specifications: {
      'Material': 'TPE (Thermoplastic Elastomer)',
      'Dimensions': '72" L x 24" W',
      'Thickness': '6mm or 8mm',
      'Features': 'Non-slip, Eco-friendly',
    },
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-01T08:00:00Z',
  },

  // Beauty - Skincare
  {
    id: 'vitamin-c-serum',
    name: 'Vitamin C Brightening Serum',
    description: 'Advanced vitamin C serum for radiant and youthful skin.',
    price: 79,
    images: [
      'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('skincare')!,
    subcategory: 'skincare',
    brand: 'GlowSkin',
    rating: 4.6,
    reviewCount: 423,
    inStock: true,
    stockQuantity: 80,
    variants: [
      { id: 'size-30ml', name: 'Size', value: '30ml', inStock: true, stockQuantity: 50 },
      { id: 'size-60ml', name: 'Size', value: '60ml', price: 30, inStock: true, stockQuantity: 30 },
    ],
    tags: ['skincare', 'anti-aging', 'vitamin-c'],
    specifications: {
      'Key Ingredient': '20% Vitamin C',
      'Skin Type': 'All Skin Types',
      'Usage': 'Morning Application',
      'Size': '30ml or 60ml',
    },
    createdAt: '2023-12-28T15:00:00Z',
    updatedAt: '2023-12-28T15:00:00Z',
  },

  // Books - Fiction
  {
    id: 'bestselling-novel',
    name: 'The Midnight Library',
    description: 'A thought-provoking novel about life, regret, and infinite possibilities.',
    price: 16,
    originalPrice: 20,
    images: [
      'https://images.pexels.com/photos/3964736/pexels-photo-3964736.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: getCategoryById('fiction')!,
    subcategory: 'fiction',
    brand: 'Penguin Books',
    rating: 4.2,
    reviewCount: 1567,
    inStock: true,
    stockQuantity: 200,
    variants: [
      { id: 'format-hardcover', name: 'Format', value: 'Hardcover', inStock: true, stockQuantity: 80 },
      { id: 'format-paperback', name: 'Format', value: 'Paperback', price: -4, inStock: true, stockQuantity: 120 },
    ],
    tags: ['fiction', 'bestseller', 'philosophy'],
    specifications: {
      'Author': 'Matt Haig',
      'Pages': '288',
      'Publisher': 'Canongate Books',
      'Language': 'English',
    },
    createdAt: '2023-12-25T12:00:00Z',
    updatedAt: '2023-12-25T12:00:00Z',
  },
];

// Additional products to reach 50+ total
const additionalProducts: Omit<Product, 'category'>[] = [
  // More Electronics
  {
    id: 'wireless-headphones',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 199,
    originalPrice: 249,
    images: ['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'headphones',
    brand: 'AudioTech',
    rating: 4.5,
    reviewCount: 789,
    inStock: true,
    stockQuantity: 75,
    variants: [
      { id: 'color-black', name: 'Color', value: 'Midnight Black', inStock: true, stockQuantity: 40 },
      { id: 'color-white', name: 'Color', value: 'Pearl White', inStock: true, stockQuantity: 35 },
    ],
    tags: ['audio', 'wireless', 'noise-cancelling'],
    specifications: {
      'Battery Life': 'Up to 30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Features': 'Active Noise Cancellation',
      'Weight': '250g',
    },
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-14T10:00:00Z',
  },
  
  {
    id: 'gaming-laptop',
    name: 'Gaming Laptop RTX 4070',
    description: 'High-performance gaming laptop with RTX 4070 graphics.',
    price: 1599,
    images: ['https://images.pexels.com/photos/18107/pexels-photo-18107.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'laptops',
    brand: 'GameForce',
    rating: 4.7,
    reviewCount: 456,
    inStock: true,
    stockQuantity: 30,
    variants: [
      { id: 'ram-16gb', name: 'RAM', value: '16GB', inStock: true, stockQuantity: 20 },
      { id: 'ram-32gb', name: 'RAM', value: '32GB', price: 200, inStock: true, stockQuantity: 10 },
    ],
    tags: ['gaming', 'laptop', 'rtx'],
    specifications: {
      'GPU': 'NVIDIA RTX 4070',
      'CPU': 'Intel i7-13700H',
      'Display': '15.6" 144Hz',
      'Storage': '1TB SSD',
    },
    createdAt: '2024-01-13T09:00:00Z',
    updatedAt: '2024-01-13T09:00:00Z',
  },

  // More Fashion
  {
    id: 'leather-jacket',
    name: 'Genuine Leather Jacket',
    description: 'Classic leather jacket with modern styling.',
    price: 299,
    images: ['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'mens-clothing',
    brand: 'LeatherCraft',
    rating: 4.4,
    reviewCount: 234,
    inStock: true,
    stockQuantity: 45,
    variants: [
      { id: 'size-m', name: 'Size', value: 'Medium', inStock: true, stockQuantity: 15 },
      { id: 'size-l', name: 'Size', value: 'Large', inStock: true, stockQuantity: 20 },
      { id: 'size-xl', name: 'Size', value: 'X-Large', inStock: true, stockQuantity: 10 },
    ],
    tags: ['leather', 'jacket', 'classic'],
    specifications: {
      'Material': '100% Genuine Leather',
      'Lining': 'Satin Lining',
      'Care': 'Professional Cleaning',
      'Style': 'Biker Style',
    },
    createdAt: '2024-01-11T11:00:00Z',
    updatedAt: '2024-01-11T11:00:00Z',
  },

  {
    id: 'running-shoes',
    name: 'Professional Running Shoes',
    description: 'Lightweight running shoes with advanced cushioning.',
    price: 129,
    images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'shoes',
    brand: 'RunTech',
    rating: 4.6,
    reviewCount: 567,
    inStock: true,
    stockQuantity: 120,
    variants: [
      { id: 'size-8', name: 'Size', value: 'US 8', inStock: true, stockQuantity: 20 },
      { id: 'size-9', name: 'Size', value: 'US 9', inStock: true, stockQuantity: 25 },
      { id: 'size-10', name: 'Size', value: 'US 10', inStock: true, stockQuantity: 30 },
      { id: 'size-11', name: 'Size', value: 'US 11', inStock: true, stockQuantity: 25 },
      { id: 'size-12', name: 'Size', value: 'US 12', inStock: true, stockQuantity: 20 },
    ],
    tags: ['running', 'sports', 'comfortable'],
    specifications: {
      'Type': 'Running Shoes',
      'Cushioning': 'Advanced Foam',
      'Upper': 'Breathable Mesh',
      'Sole': 'Rubber Outsole',
    },
    createdAt: '2024-01-09T13:00:00Z',
    updatedAt: '2024-01-09T13:00:00Z',
  },

  // More Home Products
  {
    id: 'coffee-maker',
    name: 'Premium Coffee Maker',
    description: 'Professional-grade coffee maker for perfect brewing.',
    price: 199,
    images: ['https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'kitchen',
    brand: 'BrewMaster',
    rating: 4.5,
    reviewCount: 345,
    inStock: true,
    stockQuantity: 65,
    variants: [
      { id: 'size-8cup', name: 'Capacity', value: '8-Cup', inStock: true, stockQuantity: 35 },
      { id: 'size-12cup', name: 'Capacity', value: '12-Cup', price: 30, inStock: true, stockQuantity: 30 },
    ],
    tags: ['coffee', 'kitchen', 'brewing'],
    specifications: {
      'Type': 'Drip Coffee Maker',
      'Features': 'Programmable, Auto-shutoff',
      'Material': 'Stainless Steel',
      'Warranty': '2 Years',
    },
    createdAt: '2024-01-07T14:00:00Z',
    updatedAt: '2024-01-07T14:00:00Z',
  },

  {
    id: 'wall-art-set',
    name: 'Modern Wall Art Set',
    description: 'Contemporary wall art set of 3 pieces.',
    price: 89,
    images: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'decor',
    brand: 'ArtSpace',
    rating: 4.3,
    reviewCount: 178,
    inStock: true,
    stockQuantity: 85,
    variants: [
      { id: 'size-small', name: 'Size', value: '12x16 inches', inStock: true, stockQuantity: 45 },
      { id: 'size-large', name: 'Size', value: '16x20 inches', price: 20, inStock: true, stockQuantity: 40 },
    ],
    tags: ['art', 'decor', 'modern'],
    specifications: {
      'Pieces': '3-piece set',
      'Material': 'Canvas Print',
      'Frame': 'Not Included',
      'Style': 'Abstract Modern',
    },
    createdAt: '2024-01-06T16:00:00Z',
    updatedAt: '2024-01-06T16:00:00Z',
  },

  // More Sports Products
  {
    id: 'dumbbells-set',
    name: 'Adjustable Dumbbell Set',
    description: 'Space-saving adjustable dumbbells for home workouts.',
    price: 299,
    images: ['https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'fitness',
    brand: 'FitHome',
    rating: 4.7,
    reviewCount: 423,
    inStock: true,
    stockQuantity: 40,
    variants: [
      { id: 'weight-50lb', name: 'Weight', value: 'Up to 50lbs each', inStock: true, stockQuantity: 25 },
      { id: 'weight-90lb', name: 'Weight', value: 'Up to 90lbs each', price: 100, inStock: true, stockQuantity: 15 },
    ],
    tags: ['fitness', 'weights', 'adjustable'],
    specifications: {
      'Type': 'Adjustable Dumbbells',
      'Range': '5-50 lbs or 5-90 lbs',
      'Material': 'Cast Iron with Rubber Coating',
      'Space-Saving': 'Replaces 15 sets',
    },
    createdAt: '2024-01-04T10:00:00Z',
    updatedAt: '2024-01-04T10:00:00Z',
  },

  {
    id: 'camping-tent',
    name: '4-Season Camping Tent',
    description: 'Weatherproof tent for all-season camping adventures.',
    price: 249,
    images: ['https://images.pexels.com/photos/1374064/pexels-photo-1374064.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'outdoor',
    brand: 'OutdoorPro',
    rating: 4.6,
    reviewCount: 289,
    inStock: true,
    stockQuantity: 55,
    variants: [
      { id: 'capacity-2person', name: 'Capacity', value: '2-Person', inStock: true, stockQuantity: 30 },
      { id: 'capacity-4person', name: 'Capacity', value: '4-Person', price: 50, inStock: true, stockQuantity: 25 },
    ],
    tags: ['camping', 'outdoor', 'tent'],
    specifications: {
      'Season': '4-Season',
      'Material': 'Ripstop Nylon',
      'Waterproof': 'Yes, 3000mm',
      'Setup': 'Easy 10-minute setup',
    },
    createdAt: '2024-01-02T12:00:00Z',
    updatedAt: '2024-01-02T12:00:00Z',
  },

  // More Beauty Products
  {
    id: 'foundation-set',
    name: 'Complete Foundation Set',
    description: 'Professional makeup foundation with brushes.',
    price: 59,
    images: ['https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'makeup',
    brand: 'GlamPro',
    rating: 4.4,
    reviewCount: 512,
    inStock: true,
    stockQuantity: 90,
    variants: [
      { id: 'shade-light', name: 'Shade', value: 'Light', inStock: true, stockQuantity: 30 },
      { id: 'shade-medium', name: 'Shade', value: 'Medium', inStock: true, stockQuantity: 35 },
      { id: 'shade-dark', name: 'Shade', value: 'Dark', inStock: true, stockQuantity: 25 },
    ],
    tags: ['makeup', 'foundation', 'beauty'],
    specifications: {
      'Coverage': 'Full Coverage',
      'Finish': 'Matte',
      'Include': 'Foundation + Brushes',
      'Formula': 'Long-lasting 24hr',
    },
    createdAt: '2023-12-30T11:00:00Z',
    updatedAt: '2023-12-30T11:00:00Z',
  },

  {
    id: 'moisturizer-cream',
    name: 'Hydrating Night Cream',
    description: 'Intensive hydrating cream for overnight skin repair.',
    price: 45,
    images: ['https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'skincare',
    brand: 'NightGlow',
    rating: 4.5,
    reviewCount: 356,
    inStock: true,
    stockQuantity: 110,
    variants: [
      { id: 'size-50ml', name: 'Size', value: '50ml', inStock: true, stockQuantity: 70 },
      { id: 'size-100ml', name: 'Size', value: '100ml', price: 20, inStock: true, stockQuantity: 40 },
    ],
    tags: ['skincare', 'moisturizer', 'night-care'],
    specifications: {
      'Type': 'Night Cream',
      'Key Ingredients': 'Hyaluronic Acid, Retinol',
      'Skin Type': 'All Skin Types',
      'Usage': 'Apply before bedtime',
    },
    createdAt: '2023-12-29T13:00:00Z',
    updatedAt: '2023-12-29T13:00:00Z',
  },

  // More Books
  {
    id: 'self-help-book',
    name: 'Atomic Habits',
    description: 'An easy and proven way to build good habits and break bad ones.',
    price: 18,
    images: ['https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'non-fiction',
    brand: 'Random House',
    rating: 4.8,
    reviewCount: 2134,
    inStock: true,
    stockQuantity: 150,
    variants: [
      { id: 'format-hardcover', name: 'Format', value: 'Hardcover', inStock: true, stockQuantity: 70 },
      { id: 'format-paperback', name: 'Format', value: 'Paperback', price: -3, inStock: true, stockQuantity: 80 },
    ],
    tags: ['self-help', 'productivity', 'habits'],
    specifications: {
      'Author': 'James Clear',
      'Pages': '320',
      'Publisher': 'Avery',
      'ISBN': '9780735211292',
    },
    createdAt: '2023-12-27T10:00:00Z',
    updatedAt: '2023-12-27T10:00:00Z',
  },

  {
    id: 'mystery-novel',
    name: 'The Silent Patient',
    description: 'A psychological thriller that will keep you guessing.',
    price: 15,
    originalPrice: 19,
    images: ['https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=800'],
    subcategory: 'fiction',
    brand: 'Celadon Books',
    rating: 4.3,
    reviewCount: 1867,
    inStock: true,
    stockQuantity: 180,
    variants: [
      { id: 'format-paperback', name: 'Format', value: 'Paperback', inStock: true, stockQuantity: 120 },
      { id: 'format-ebook', name: 'Format', value: 'E-book', price: -5, inStock: true, stockQuantity: 60 },
    ],
    tags: ['thriller', 'mystery', 'bestseller'],
    specifications: {
      'Author': 'Alex Michaelides',
      'Pages': '336',
      'Genre': 'Psychological Thriller',
      'Publisher': 'Celadon Books',
    },
    createdAt: '2023-12-26T14:00:00Z',
    updatedAt: '2023-12-26T14:00:00Z',
  },
];

// Add category references to additional products
const completeProducts = additionalProducts.map(product => ({
  ...product,
  category: getCategoryById(
    product.subcategory === 'headphones' ? 'headphones' :
    product.subcategory === 'laptops' ? 'laptops' :
    product.subcategory === 'mens-clothing' ? 'mens-clothing' :
    product.subcategory === 'shoes' ? 'shoes' :
    product.subcategory === 'kitchen' ? 'kitchen' :
    product.subcategory === 'decor' ? 'decor' :
    product.subcategory === 'fitness' ? 'fitness' :
    product.subcategory === 'outdoor' ? 'outdoor' :
    product.subcategory === 'makeup' ? 'makeup' :
    product.subcategory === 'skincare' ? 'skincare' :
    product.subcategory === 'non-fiction' ? 'non-fiction' :
    'fiction'
  )!,
}));

export const allProducts: Product[] = [...products, ...completeProducts];

// Utility functions
export function getProductById(id: string): Product | undefined {
  return allProducts.find(product => product.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return allProducts.filter(product => 
    product.category.id === categoryId || product.category.parentId === categoryId
  );
}

export function getFeaturedProducts(): Product[] {
  return allProducts.filter(product => product.tags.includes('bestseller')).slice(0, 8);
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  
  return allProducts
    .filter(p => 
      p.id !== productId && 
      (p.category.id === product.category.id || p.brand === product.brand)
    )
    .slice(0, limit);
}

export function searchProducts(query: string, limit: number = 20): Product[] {
  const lowerQuery = query.toLowerCase();
  return allProducts
    .filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
    .slice(0, limit);
}