'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { products } from '../../../lib/data';
import { Product } from '../../../types';
import { addToCart } from '../../../lib/cart';
import Link from 'next/link';

export default function ProductDetail() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === params.id);
    setProduct(foundProduct || null);
  }, [params.id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4 text-center">
        <p>Product not found</p>
        <Link href="/" className="text-blue-600 hover:underline">
          Back to store
        </Link>
      </div>
    );
  }

  const discountedPrice = product.price * (1 - product.discount);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    window.dispatchEvent(new Event('cartUpdated'));
    
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to store
      </Link>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={product.coverImage}
              alt={product.title}
              className="w-full h-96 md:h-full object-cover"
            />
          </div>
          
          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                <p className="text-xl text-gray-600 mb-4">by {product.author}</p>
              </div>
              
              {product.discount > 0 && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round(product.discount * 100)}% OFF
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="ml-1 text-gray-700">{product.rating}</span>
              </div>
              <span className="text-gray-500">•</span>
              <span className="text-gray-600">{product.genre}</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-600">{product.pages} pages</span>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Format:</span>
                <span className="font-medium">{product.format}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Language:</span>
                <span className="font-medium">{product.language}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Released:</span>
                <span className="font-medium">
                  {new Date(product.releaseDate).toLocaleDateString()}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="text-3xl font-bold text-green-600">
                  ${discountedPrice.toFixed(2)}
                </div>
                {product.discount > 0 && (
                  <div className="text-xl text-gray-500 line-through">
                    ${product.price.toFixed(2)}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label htmlFor="quantity" className="text-gray-600">Qty:</label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="border rounded px-3 py-2"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}