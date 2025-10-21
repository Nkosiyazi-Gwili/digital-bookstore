import ProductGrid from '../components/ProductGrid';
import { products } from '../lib/data';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Digital Books</h1>
        <p className="text-gray-600">Discover your next favorite read</p>
      </div>
      
      <ProductGrid products={products} />
    </div>
  );
}