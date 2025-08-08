'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    clearCart,
    getSubtotal 
  } = useCartStore();

  const subtotal = getSubtotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        
        <Link
          href="/products"
          className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 border rounded-lg p-6">
              <div className="flex items-start space-x-4">
                {/* Product Image */}
                <Link href={`/products/${item.product.id}`}>
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity"
                  />
                </Link>
                
                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <Link 
                    href={`/products/${item.product.id}`}
                    className="font-medium text-lg hover:text-blue-600 transition-colors line-clamp-2"
                  >
                    {item.product.name}
                  </Link>
                  
                  <p className="text-sm text-gray-500 mt-1">
                    {item.product.brand} • {item.product.category.name}
                  </p>
                  
                  {/* Variants */}
                  {Object.entries(item.selectedVariants).length > 0 && (
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      {Object.entries(item.selectedVariants).map(([key, value]) => (
                        <span key={key} className="mr-4">
                          {key}: <span className="font-medium">{value}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* Price */}
                  <div className="mt-3">
                    <span className="text-xl font-semibold">
                      {formatPrice(item.price)}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">each</span>
                  </div>
                </div>
                
                {/* Quantity and Actions */}
                <div className="flex flex-col items-end space-y-4">
                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    
                    <span className="font-medium text-lg w-12 text-center">
                      {item.quantity}
                    </span>
                    
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm">Remove</span>
                  </button>
                  
                  {/* Total Price */}
                  <div className="text-right">
                    <div className="text-xl font-semibold">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Clear Cart */}
          <div className="flex justify-end pt-4">
            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 text-sm transition-colors"
            >
              Clear entire cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 border rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Subtotal ({items.length} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
            
            {/* Free Shipping Notice */}
            {subtotal < 50 && (
              <div className="bg-blue-50 dark:bg-blue-900 p-3 rounded-lg mb-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Add {formatPrice(50 - subtotal)} more for free shipping!
                </p>
              </div>
            )}
            
            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="block w-full bg-blue-600 text-white text-center py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium mb-3"
            >
              Proceed to Checkout
            </Link>
            
            {/* Security Badge */}
            <div className="text-center text-xs text-gray-500 flex items-center justify-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 1L5 4v6c0 5.55 3.84 10 5 10s5-4.45 5-10V4l-5-3z" clipRule="evenodd" />
              </svg>
              <span>Secure checkout powered by SSL encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}