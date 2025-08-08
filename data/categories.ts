import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Latest gadgets and electronic devices',
    subcategories: [
      {
        id: 'smartphones',
        name: 'Smartphones',
        slug: 'smartphones',
        image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Latest smartphones and accessories',
        parentId: 'electronics',
      },
      {
        id: 'laptops',
        name: 'Laptops',
        slug: 'laptops',
        image: 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Professional and gaming laptops',
        parentId: 'electronics',
      },
      {
        id: 'headphones',
        name: 'Audio',
        slug: 'audio',
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Headphones, speakers, and audio equipment',
        parentId: 'electronics',
      },
    ],
  },
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Trendy clothing and accessories',
    subcategories: [
      {
        id: 'mens-clothing',
        name: "Men's Clothing",
        slug: 'mens-clothing',
        image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Stylish clothing for men',
        parentId: 'fashion',
      },
      {
        id: 'womens-clothing',
        name: "Women's Clothing",
        slug: 'womens-clothing',
        image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Fashionable clothing for women',
        parentId: 'fashion',
      },
      {
        id: 'shoes',
        name: 'Shoes',
        slug: 'shoes',
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Footwear for every occasion',
        parentId: 'fashion',
      },
    ],
  },
  {
    id: 'home',
    name: 'Home & Garden',
    slug: 'home-garden',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Everything for your home and garden',
    subcategories: [
      {
        id: 'furniture',
        name: 'Furniture',
        slug: 'furniture',
        image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Stylish furniture for every room',
        parentId: 'home',
      },
      {
        id: 'kitchen',
        name: 'Kitchen',
        slug: 'kitchen',
        image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Kitchen appliances and accessories',
        parentId: 'home',
      },
      {
        id: 'decor',
        name: 'Home Decor',
        slug: 'decor',
        image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Decorative items and accessories',
        parentId: 'home',
      },
    ],
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Sports equipment and outdoor gear',
    subcategories: [
      {
        id: 'fitness',
        name: 'Fitness',
        slug: 'fitness',
        image: 'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Fitness equipment and accessories',
        parentId: 'sports',
      },
      {
        id: 'outdoor',
        name: 'Outdoor',
        slug: 'outdoor',
        image: 'https://images.pexels.com/photos/1374064/pexels-photo-1374064.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Camping and outdoor activities',
        parentId: 'sports',
      },
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Beauty products and personal care items',
    subcategories: [
      {
        id: 'skincare',
        name: 'Skincare',
        slug: 'skincare',
        image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Skincare products and treatments',
        parentId: 'beauty',
      },
      {
        id: 'makeup',
        name: 'Makeup',
        slug: 'makeup',
        image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Cosmetics and makeup products',
        parentId: 'beauty',
      },
    ],
  },
  {
    id: 'books',
    name: 'Books',
    slug: 'books',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Books across all genres',
    subcategories: [
      {
        id: 'fiction',
        name: 'Fiction',
        slug: 'fiction',
        image: 'https://images.pexels.com/photos/3964736/pexels-photo-3964736.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Fiction books and novels',
        parentId: 'books',
      },
      {
        id: 'non-fiction',
        name: 'Non-Fiction',
        slug: 'non-fiction',
        image: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Educational and informative books',
        parentId: 'books',
      },
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  for (const category of categories) {
    if (category.id === id) return category;
    if (category.subcategories) {
      const subcategory = category.subcategories.find(sub => sub.id === id);
      if (subcategory) return subcategory;
    }
  }
  return undefined;
}

export function getAllCategories(): Category[] {
  const allCategories: Category[] = [];
  
  for (const category of categories) {
    allCategories.push(category);
    if (category.subcategories) {
      allCategories.push(...category.subcategories);
    }
  }
  
  return allCategories;
}