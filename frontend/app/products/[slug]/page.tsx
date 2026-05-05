import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShoppingBag, Tag, Package, ArrowLeft } from 'lucide-react';
import { fetchProduct } from '@/lib/api';

export default async function ProductPage({ params }: { params: { slug: string } }) {
  let product;

  try {
    product = await fetchProduct(params.slug);
  } catch {
    notFound();
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Link href="/products" className="mb-6 inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </Link>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
          {product.image_url ? (
            <Image src={product.image_url} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <ShoppingBag className="h-24 w-24 text-gray-200" />
            </div>
          )}
        </div>
        <div>
          {product.category_name ? (
            <Link href={`/products?category=${product.category_slug}`} className="text-sm font-medium text-blue-600 hover:underline">
              {product.category_name}
            </Link>
          ) : null}
          <h1 className="mb-3 mt-1 text-2xl font-bold text-gray-800">{product.name}</h1>
          <p className="mb-4 text-3xl font-bold text-blue-700">
            ₹{product.price.toLocaleString('en-IN')}{' '}
            <span className="text-base font-normal text-gray-400">/{product.unit}</span>
          </p>
          <div className="mb-4 flex flex-wrap gap-3 text-sm">
            {product.brand ? (
              <span className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1">
                <Tag className="h-3 w-3" />
                {product.brand}
              </span>
            ) : null}
            {product.sku ? (
              <span className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1">
                <Package className="h-3 w-3" />
                SKU: {product.sku}
              </span>
            ) : null}
            <span
              className={`rounded-full px-3 py-1 font-medium ${
                product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
              }`}
            >
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>
          {product.description ? (
            <p className="mb-6 text-sm leading-relaxed text-gray-600">{product.description}</p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-xl bg-green-500 px-6 py-3 text-center font-bold text-white transition-colors hover:bg-green-600"
            >
              Enquire on WhatsApp
            </a>
            <Link
              href="/contact"
              className="flex-1 rounded-xl bg-blue-600 px-6 py-3 text-center font-bold text-white transition-colors hover:bg-blue-700"
            >
              Send Enquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
