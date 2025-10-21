'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cart as CartType } from '../../types';
import { getCart, updateQuantity, removeFromCart, clearCart } from '../../lib/cart';

export default function CartPage() {
  const [cart, setCart] = useState<CartType>({ items: [], total: 0 });

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const updatedCart = updateQuantity(productId, newQuantity);
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleRemove = (productId: string) => {
    const updatedCart = removeFromCart(productId);
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleClearCart = () => {
    const updatedCart = clearCart();
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>

      {cart.items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl mb-4">Your cart is empty</p>
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="space-y-6">
              {cart.items.map((item) => {
                const itemPrice = item.product.price * (1 - item.product.discount);
                
                return (
                  <div key={item.product.id} className="flex items-center space-x-4 border-b pb-6">
                    <img
                      src={item.product.coverImage}
                      alt={item.product.title}
                      className="w-20 h-28 object-cover rounded"
                    />
                    
                    <div className="flex-1">
                      <Link 
                        href={`/product/${item.product.id}`}
                        className="font-semibold text-lg hover:text-blue-600 transition-colors"
                      >
                        {item.product.title}
                      </Link>
                      <p className="text-gray-600">by {item.product.author}</p>
                      <p className="text-green-600 font-semibold mt-1">
                        ${itemPrice.toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-12 text-center text-lg font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="text-right min-w-[100px]">
                      <p className="font-semibold text-lg">
                        ${(itemPrice * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleRemove(item.product.id)}
                        className="text-red-500 hover:text-red-700 text-sm mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold">Total:</span>
                <span className="text-2xl font-bold text-green-600">
                  ${cart.total.toFixed(2)}
                </span>
              </div>
              
              <div className="flex space-x-4">
                <button
                  onClick={handleClearCart}
                  className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Clear Cart
                </button>
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}