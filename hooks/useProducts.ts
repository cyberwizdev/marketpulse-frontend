'use client';

import { useQuery } from '@tanstack/react-query';
import { Product, SearchFilters, SearchResponse } from '@/types';
import { allProducts, searchProducts, getProductById, getFeaturedProducts, getRelatedProducts } from '@/data/products';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
const fetchProducts = async (filters: SearchFilters = {}): Promise<SearchResponse> => {
  await delay(500);
  
  let filteredProducts = [...allProducts];
  
  // Apply search query
  if (filters.query) {
    const searchResults = searchProducts(filters.query);
    filteredProducts = searchResults;
  }
  
  // Apply category filter
  if (filters.categories && filters.categories.length > 0) {
    filteredProducts = filteredProducts.filter(product =>
      filters.categories!.some(categoryId =>
        product.category.id === categoryId || product.category.parentId === categoryId
      )
    );
  }
  
  // Apply brand filter
  if (filters.brands && filters.brands.length > 0) {
    filteredProducts = filteredProducts.filter(product =>
      filters.brands!.includes(product.brand)
    );
  }
  
  // Apply price range filter
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    filteredProducts = filteredProducts.filter(product =>
      product.price >= min && product.price <= max
    );
  }
  
  // Apply rating filter
  if (filters.rating) {
    filteredProducts = filteredProducts.filter(product =>
      product.rating >= filters.rating!
    );
  }
  
  // Apply in stock filter
  if (filters.inStock) {
    filteredProducts = filteredProducts.filter(product => product.inStock);
  }
  
  // Apply sorting
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price_asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filteredProducts.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      default:
        // relevance - keep original order for search, or featured first
        if (!filters.query) {
          filteredProducts.sort((a, b) => b.rating - a.rating);
        }
        break;
    }
  }
  
  // Generate filter options
  const categories = Array.from(
    new Set(allProducts.map(p => ({ id: p.category.id, name: p.category.name })))
  ).map(cat => ({
    ...cat,
    count: allProducts.filter(p => 
      p.category.id === cat.id || p.category.parentId === cat.id
    ).length,
  }));
  
  const brands = Array.from(
    new Set(allProducts.map(p => p.brand))
  ).map(brand => ({
    name: brand,
    count: allProducts.filter(p => p.brand === brand).length,
  }));
  
  const prices = allProducts.map(p => p.price);
  const priceRange: [number, number] = [Math.min(...prices), Math.max(...prices)];
  
  const page = 1;
  const limit = 20;
  const total = filteredProducts.length;
  const totalPages = Math.ceil(total / limit);
  const paginatedProducts = filteredProducts.slice((page - 1) * limit, page * limit);
  
  return {
    products: paginatedProducts,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
    filters: {
      categories,
      brands,
      priceRange,
    },
  };
};

const fetchProductById = async (id: string): Promise<Product | null> => {
  await delay(300);
  return getProductById(id) || null;
};

const fetchFeaturedProducts = async (): Promise<Product[]> => {
  await delay(400);
  return getFeaturedProducts();
};

const fetchRelatedProducts = async (productId: string): Promise<Product[]> => {
  await delay(350);
  return getRelatedProducts(productId);
};

// Hooks
export const useProducts = (filters: SearchFilters = {}) => {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });
};

export const useFeaturedProducts = () => {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: fetchFeaturedProducts,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useRelatedProducts = (productId: string) => {
  return useQuery({
    queryKey: ['products', 'related', productId],
    queryFn: () => fetchRelatedProducts(productId),
    enabled: !!productId,
  });
};