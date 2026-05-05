'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Star, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import EmptyState from '@/components/admin/EmptyState';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import {
  FeaturedProduct,
  Product,
  addFeatured,
  getAdminProducts,
  getFeatured,
  removeFeatured,
} from '@/lib/adminApi';

const formatPrice = (value: number) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

export default function AdminFeaturedPage() {
  const [featured, setFeatured] = useState<FeaturedProduct[]>([]);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  const loadFeatured = useCallback(async () => {
    setLoading(true);
    try {
      setFeatured(await getFeatured());
    } catch {
      toast.error('Failed to load featured products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeatured();
  }, [loadFeatured]);

  useEffect(() => {
    let cancelled = false;
    if (!search.trim()) {
      setResults([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const response = await getAdminProducts({ search: search.trim(), limit: 8, page: 1 });
        if (!cancelled) {
          setResults(response.data || []);
        }
      } catch {
        if (!cancelled) toast.error('Search failed');
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [search]);

  const featuredIds = useMemo(() => new Set(featured.map((item) => item.product_id)), [featured]);
  const availableResults = results.filter((product) => !featuredIds.has(product.id));

  const handleAdd = async (product: Product) => {
    try {
      await addFeatured(product.id);
      toast.success(`${product.name} added to featured`);
      setSearch('');
      setResults([]);
      await loadFeatured();
    } catch {
      toast.error('Could not add featured product');
    }
  };

  const handleRemove = async (item: FeaturedProduct) => {
    if (!window.confirm(`Remove "${item.name}" from featured products?`)) return;
    try {
      await removeFeatured(item.id);
      toast.success('Removed from featured');
      await loadFeatured();
    } catch {
      toast.error('Remove failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Featured Products</h1>
        <p className="mt-1 text-sm text-gray-500">Manage products highlighted on the website.</p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <label className="mb-2 block text-sm font-medium text-gray-700">Search product to feature</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products by name, brand, or SKU..."
            className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {search.trim() ? (
          <div className="mt-4 space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
            {searching ? (
              <div className="flex justify-center py-6">
                <LoadingSpinner />
              </div>
            ) : availableResults.length === 0 ? (
              <p className="text-sm text-gray-500">No matching products available to add.</p>
            ) : (
              availableResults.map((product) => (
                <div key={product.id} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-sm">
                  <div>
                    <p className="font-medium text-gray-800">{product.name}</p>
                    <p className="text-xs text-gray-400">{product.brand || 'No brand'} • {formatPrice(product.price)}</p>
                  </div>
                  <button onClick={() => handleAdd(product)} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700">
                    Add
                  </button>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-800">Current featured list</h2>
        </div>
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : featured.length === 0 ? (
          <EmptyState icon={Star} title="No featured products" description="Search above to add products to the featured section." />
        ) : (
          <div className="divide-y divide-gray-50">
            {featured.map((item) => (
              <div key={item.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-lg bg-gray-100">
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-400">{formatPrice(item.price)}</p>
                  </div>
                </div>
                <button onClick={() => handleRemove(item)} className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
