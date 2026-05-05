'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Menu, X, Wrench } from 'lucide-react';

const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91-9876543210';
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand-700">
            <Wrench className="h-6 w-6 text-orange-500" />
            <span>
              Mukti <span className="text-orange-500">Enterprises</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-brand-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="hidden items-center gap-1 rounded-lg bg-green-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green-600 sm:flex"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden lg:inline">{PHONE}</span>
              <span className="lg:hidden">Call</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-lg bg-green-400 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green-500"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="space-y-1 border-t py-3 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-blue-50 hover:text-brand-700"
              >
                {link.label}
              </Link>
            ))}
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 px-3 py-2 font-medium text-green-700">
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
