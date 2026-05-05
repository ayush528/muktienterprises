import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="group relative aspect-square overflow-hidden bg-gray-50">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-gray-300" />
          </div>
        )}
        {product.is_featured ? (
          <span className="absolute left-2 top-2 rounded-full bg-orange-500 px-2 py-0.5 text-xs font-medium text-white">
            Featured
          </span>
        ) : null}
      </div>
      <div className="p-3">
        {product.category_name ? (
          <p className="mb-1 text-xs font-medium text-blue-600">{product.category_name}</p>
        ) : null}
        <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-gray-800">{product.name}</h3>
        {product.brand ? <p className="mb-1 text-xs text-gray-500">{product.brand}</p> : null}
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-base font-bold text-brand-700">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-gray-400">/{product.unit}</span>
        </div>
        {product.stock === 0 ? <p className="mt-1 text-xs text-red-500">Out of stock</p> : null}
      </div>
    </Link>
  );
}
