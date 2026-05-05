import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Wrench } from 'lucide-react';
import { fetchSiteContent } from '@/lib/api';

const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91-9876543210';
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
const FALLBACK_ADDRESS = 'Your Address, City, State - PIN';
const FALLBACK_HOURS = 'Mon–Sat: 9AM–7PM\nSunday: 10AM–4PM';

export default async function Footer() {
  let content: { contact_address?: string; business_hours?: string } = {};

  try {
    content = await fetchSiteContent();
  } catch {
    content = {};
  }

  return (
    <footer className="mt-16 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
            <Wrench className="h-5 w-5 text-orange-400" />
            Mukti <span className="text-orange-400">Enterprises</span>
          </div>
          <p className="mb-4 text-sm text-gray-400">
            Your trusted partner for quality plumbing items and hardware solutions.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm text-white transition-colors hover:bg-green-600"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              ['/', 'Home'],
              ['/products', 'Products'],
              ['/services', 'Services'],
              ['/about', 'About Us'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <a href={`tel:${PHONE}`} className="hover:text-white">
                {PHONE}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <span>{content.contact_address || FALLBACK_ADDRESS}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <span className="whitespace-pre-line">{content.business_hours || FALLBACK_HOURS}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services?type=plumber" className="hover:text-white">
                Contact Plumber
              </Link>
            </li>
            <li>
              <Link href="/services?type=electrician" className="hover:text-white">
                Contact Electrician
              </Link>
            </li>
            <li>
              <Link href="/services?type=callback" className="hover:text-white">
                Request Callback
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                General Enquiry
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Mukti Enterprises. All rights reserved.
      </div>
    </footer>
  );
}
