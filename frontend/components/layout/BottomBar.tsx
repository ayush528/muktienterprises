'use client';

import Link from 'next/link';
import { Phone, MessageCircle, CalendarClock } from 'lucide-react';

const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91-9876543210';
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

export default function BottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white shadow-lg md:hidden">
      <div className="grid grid-cols-3 divide-x divide-gray-200">
        <a href={`tel:${PHONE}`} className="flex flex-col items-center gap-1 py-2 text-xs font-medium text-green-600">
          <Phone className="h-5 w-5" /> Call Now
        </a>
        <a
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2 text-xs font-medium text-green-500"
        >
          <MessageCircle className="h-5 w-5" /> WhatsApp
        </a>
        <Link href="/services" className="flex flex-col items-center gap-1 py-2 text-xs font-medium text-blue-600">
          <CalendarClock className="h-5 w-5" /> Book Service
        </Link>
      </div>
    </div>
  );
}
