'use client';

import { useSearchParams } from 'next/navigation';
import { Wrench, Zap, Phone, MessageCircle } from 'lucide-react';
import ServiceRequestForm from '@/components/sections/ServiceRequestForm';

const services = [
  {
    type: 'plumber' as const,
    icon: Wrench,
    title: 'Contact Plumber',
    desc: 'Leak repairs, pipe fitting, tap installation, drainage issues.',
  },
  {
    type: 'electrician' as const,
    icon: Zap,
    title: 'Contact Electrician',
    desc: 'Wiring, switches, MCB, fan installation, power issues.',
  },
  {
    type: 'callback' as const,
    icon: Phone,
    title: 'Request Callback',
    desc: "Leave your number, we'll call you back.",
  },
  {
    type: 'general' as const,
    icon: MessageCircle,
    title: 'General Enquiry',
    desc: 'Any other query or product enquiry.',
  },
];

export default function ServicesPage() {
  const searchParams = useSearchParams();
  const defaultType = (searchParams.get('type') as typeof services[number]['type']) || 'general';

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Our Services</h1>
      <p className="mb-8 text-gray-500">Book a service or request a callback. We&apos;ll get back to you quickly.</p>
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {services.map((service) => (
          <div key={service.type} className="rounded-xl bg-blue-50 p-4 text-center">
            <service.icon className="mx-auto mb-2 h-8 w-8 text-blue-600" />
            <p className="text-sm font-semibold text-gray-800">{service.title}</p>
            <p className="mt-1 text-xs text-gray-500">{service.desc}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-4 text-xl font-bold text-gray-800">Book a Service</h2>
      <ServiceRequestForm defaultType={defaultType} />
    </div>
  );
}
