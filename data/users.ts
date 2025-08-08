import { User, Order, Review, WishlistItem } from '@/types';
import { generateId } from '@/lib/utils';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    role: 'customer',
    addresses: [
      {
        id: 'addr-1',
        type: 'shipping',
        firstName: 'John',
        lastName: 'Doe',
        addressLine1: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true,
      },
      {
        id: 'addr-2',
        type: 'billing',
        firstName: 'John',
        lastName: 'Doe',
        company: 'Tech Corp',
        addressLine1: '456 Business Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'USA',
        isDefault: false,
      },
    ],
    preferences: {
      theme: 'light',
      currency: 'USD',
      language: 'en',
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
    },
    createdAt: '2023-06-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'admin-1',
    email: 'admin@marketpulse.com',
    name: 'Admin User',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    role: 'admin',
    addresses: [],
    preferences: {
      theme: 'dark',
      currency: 'USD',
      language: 'en',
      notifications: {
        email: true,
        sms: true,
        push: true,
      },
    },
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-15T12:00:00Z',
  },
  {
    id: 'user-2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    role: 'customer',
    addresses: [
      {
        id: 'addr-3',
        type: 'shipping',
        firstName: 'Jane',
        lastName: 'Smith',
        addressLine1: '789 Oak Street',
        addressLine2: 'Apt 4B',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA',
        isDefault: true,
      },
    ],
    preferences: {
      theme: 'dark',
      currency: 'USD',
      language: 'en',
      notifications: {
        email: true,
        sms: true,
        push: false,
      },
    },
    createdAt: '2023-08-20T14:30:00Z',
    updatedAt: '2024-01-10T16:45:00Z',
  },
];

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    userId: 'user-1',
    items: [
      {
        id: 'item-1',
        productId: 'iphone-15-pro',
        product: {
          id: 'iphone-15-pro',
          name: 'iPhone 15 Pro',
          images: ['https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=300'],
        } as any,
        quantity: 1,
        price: 999,
        selectedVariants: {
          color: 'Natural Titanium',
          storage: '256GB',
        },
      },
    ],
    status: 'delivered',
    subtotal: 999,
    tax: 79.92,
    shipping: 0,
    total: 1078.92,
    shippingAddress: mockUsers[0].addresses[0],
    billingAddress: mockUsers[0].addresses[1],
    paymentMethod: {
      id: 'pm-1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2025,
    },
    tracking: {
      carrier: 'UPS',
      trackingNumber: 'MP1234567890',
      status: 'Delivered',
      estimatedDelivery: '2024-01-10',
      updates: [
        {
          status: 'Order Placed',
          location: 'Online',
          timestamp: '2024-01-05T10:00:00Z',
          description: 'Your order has been placed and is being processed.',
        },
        {
          status: 'Shipped',
          location: 'Warehouse, CA',
          timestamp: '2024-01-06T14:00:00Z',
          description: 'Your order has been shipped and is on its way.',
        },
        {
          status: 'Out for Delivery',
          location: 'New York, NY',
          timestamp: '2024-01-10T08:00:00Z',
          description: 'Your order is out for delivery.',
        },
        {
          status: 'Delivered',
          location: 'New York, NY',
          timestamp: '2024-01-10T16:30:00Z',
          description: 'Your order has been delivered successfully.',
        },
      ],
    },
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-10T16:30:00Z',
  },
  {
    id: 'order-2',
    userId: 'user-1',
    items: [
      {
        id: 'item-2',
        productId: 'premium-wool-coat',
        product: {
          id: 'premium-wool-coat',
          name: 'Premium Wool Overcoat',
          images: ['https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'],
        } as any,
        quantity: 1,
        price: 299,
        selectedVariants: {
          size: 'Large',
          color: 'Charcoal',
        },
      },
      {
        id: 'item-3',
        productId: 'leather-jacket',
        product: {
          id: 'leather-jacket',
          name: 'Genuine Leather Jacket',
          images: ['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=300'],
        } as any,
        quantity: 1,
        price: 299,
        selectedVariants: {
          size: 'Large',
        },
      },
    ],
    status: 'shipped',
    subtotal: 598,
    tax: 47.84,
    shipping: 12.99,
    total: 658.83,
    shippingAddress: mockUsers[0].addresses[0],
    billingAddress: mockUsers[0].addresses[0],
    paymentMethod: {
      id: 'pm-2',
      type: 'card',
      last4: '1234',
      brand: 'Mastercard',
      expiryMonth: 8,
      expiryYear: 2026,
    },
    tracking: {
      carrier: 'FedEx',
      trackingNumber: 'MP0987654321',
      status: 'In Transit',
      estimatedDelivery: '2024-01-18',
      updates: [
        {
          status: 'Order Placed',
          location: 'Online',
          timestamp: '2024-01-15T11:00:00Z',
          description: 'Your order has been placed.',
        },
        {
          status: 'Shipped',
          location: 'Warehouse, TX',
          timestamp: '2024-01-16T09:00:00Z',
          description: 'Your order has been shipped.',
        },
      ],
    },
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-16T09:00:00Z',
  },
];

export const mockReviews: Review[] = [
  {
    id: 'review-1',
    productId: 'iphone-15-pro',
    userId: 'user-1',
    user: {
      id: 'user-1',
      name: 'John Doe',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    rating: 5,
    title: 'Excellent phone with amazing camera',
    content: 'The iPhone 15 Pro exceeded my expectations. The camera quality is outstanding, especially in low light conditions. The titanium build feels premium and the battery life is impressive.',
    verified: true,
    helpful: 23,
    createdAt: '2024-01-12T14:30:00Z',
    updatedAt: '2024-01-12T14:30:00Z',
  },
  {
    id: 'review-2',
    productId: 'iphone-15-pro',
    userId: 'user-2',
    user: {
      id: 'user-2',
      name: 'Jane Smith',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    rating: 4,
    title: 'Great phone but expensive',
    content: 'Love the new features and the build quality is top-notch. However, the price point is quite high. Overall satisfied with the purchase.',
    verified: false,
    helpful: 12,
    createdAt: '2024-01-08T16:45:00Z',
    updatedAt: '2024-01-08T16:45:00Z',
  },
  {
    id: 'review-3',
    productId: 'premium-wool-coat',
    userId: 'user-1',
    user: {
      id: 'user-1',
      name: 'John Doe',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    rating: 5,
    title: 'Perfect winter coat',
    content: 'This coat is exactly what I was looking for. The wool quality is excellent and it keeps me warm during cold New York winters. Highly recommend!',
    verified: true,
    helpful: 18,
    createdAt: '2024-01-14T10:20:00Z',
    updatedAt: '2024-01-14T10:20:00Z',
  },
];

export const mockWishlist: WishlistItem[] = [
  {
    id: 'wish-1',
    productId: 'macbook-pro-16',
    product: {
      id: 'macbook-pro-16',
      name: 'MacBook Pro 16"',
      price: 2499,
      images: ['https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=300'],
    } as any,
    addedAt: '2024-01-10T12:00:00Z',
  },
  {
    id: 'wish-2',
    productId: 'modern-sofa-set',
    product: {
      id: 'modern-sofa-set',
      name: 'Modern 3-Piece Sofa Set',
      price: 1299,
      images: ['https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=300'],
    } as any,
    addedAt: '2024-01-08T15:30:00Z',
  },
];

export function getUserById(id: string): User | undefined {
  return mockUsers.find(user => user.id === id);
}

export function getOrdersByUserId(userId: string): Order[] {
  return mockOrders.filter(order => order.userId === userId);
}

export function getReviewsByProductId(productId: string): Review[] {
  return mockReviews.filter(review => review.productId === productId);
}

export function getWishlistByUserId(userId: string): WishlistItem[] {
  // In a real app, this would filter by userId
  return mockWishlist;
}