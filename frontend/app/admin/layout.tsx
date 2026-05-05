'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Toaster } from 'react-hot-toast';
import {
  LayoutDashboard,
  Package,
  Tag,
  MessageSquare,
  Wrench,
  FileText,
  Star,
  Upload,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { AuthProvider } from '@/contexts/AuthContext';
import { useAuth } from '@/hooks/useAuth';
import LoadingSpinner from '@/components/admin/LoadingSpinner';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/products', icon: Package, label: 'Products' },
  { href: '/admin/categories', icon: Tag, label: 'Categories' },
  { href: '/admin/enquiries', icon: MessageSquare, label: 'Enquiries' },
  { href: '/admin/service-requests', icon: Wrench, label: 'Service Requests' },
  { href: '/admin/site-content', icon: FileText, label: 'Site Content' },
  { href: '/admin/featured', icon: Star, label: 'Featured' },
  { href: '/admin/import', icon: Upload, label: 'Import Products' },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === '/admin') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function AdminNav() {
  const { admin, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gray-900 text-white transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between border-b border-gray-700 p-4">
          <div>
            <p className="text-lg font-bold">Mukti Admin</p>
            <p className="text-xs text-gray-400">{admin?.username ?? 'Administrator'}</p>
          </div>
          <button type="button" className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close sidebar">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = isActiveRoute(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-gray-700 p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>
      <div className="fixed left-0 right-0 top-0 z-40 flex h-14 items-center justify-between bg-gray-900 px-4 text-white lg:hidden">
        <p className="font-bold">Mukti Admin</p>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-label="Open sidebar">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open ? <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} /> : null}
    </>
  );
}

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { admin, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !admin && pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
    if (!loading && admin && pathname === '/admin/login') {
      router.replace('/admin');
    }
  }, [admin, loading, pathname, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!admin && pathname !== '/admin/login') return null;
  if (pathname === '/admin/login') return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNav />
      <main className="pt-14 lg:pl-64 lg:pt-0">
        <div className="p-4 sm:p-6">{children}</div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <ProtectedLayout>{children}</ProtectedLayout>
    </AuthProvider>
  );
}
