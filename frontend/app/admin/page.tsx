'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AlertCircle, Clock, MessageSquare, Package, Tag, Wrench } from 'lucide-react';
import { Stats, getStats } from '@/lib/adminApi';

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    getStats().then(setStats).catch(() => undefined);
  }, []);

  const statCards = stats
    ? [
        { label: 'Active Products', value: stats.products, icon: Package, color: 'bg-blue-500', href: '/admin/products' },
        { label: 'Categories', value: stats.categories, icon: Tag, color: 'bg-purple-500', href: '/admin/categories' },
        { label: 'Total Enquiries', value: stats.enquiries, icon: MessageSquare, color: 'bg-green-500', href: '/admin/enquiries' },
        { label: 'Service Requests', value: stats.serviceRequests, icon: Wrench, color: 'bg-orange-500', href: '/admin/service-requests' },
        { label: 'New Enquiries', value: stats.newEnquiries, icon: AlertCircle, color: 'bg-red-500', href: '/admin/enquiries?status=new' },
        { label: 'Pending Requests', value: stats.pendingRequests, icon: Clock, color: 'bg-yellow-500', href: '/admin/service-requests?status=pending' },
      ]
    : [];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Dashboard</h1>
      {!stats ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-xl border border-gray-100 bg-white p-6 shadow-sm" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {statCards.map(({ label, value, icon: Icon, color, href }) => (
            <Link key={label} href={href} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className={`${color} rounded-lg p-2 text-white`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{value}</p>
                  <p className="text-xs font-medium text-gray-500">{label}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link href="/admin/products" className="rounded-xl bg-blue-600 p-4 text-center font-semibold text-white transition-colors hover:bg-blue-700">
          + Add Product
        </Link>
        <Link href="/admin/import" className="rounded-xl bg-green-600 p-4 text-center font-semibold text-white transition-colors hover:bg-green-700">
          📤 Import CSV
        </Link>
        <Link href="/admin/enquiries" className="rounded-xl bg-orange-500 p-4 text-center font-semibold text-white transition-colors hover:bg-orange-600">
          View Enquiries
        </Link>
      </div>
    </div>
  );
}
