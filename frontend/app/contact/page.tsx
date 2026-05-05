'use client';

import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { submitEnquiry } from '@/lib/api';

const PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91-9876543210';
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitEnquiry(form);
      toast.success("Enquiry sent! We'll reply soon.");
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send. Please call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Contact Us</h1>
      <p className="mb-8 text-gray-500">Reach out to us via call, WhatsApp, or fill the form below.</p>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-6 space-y-4">
            {[
              { icon: Phone, label: 'Call Us', value: PHONE, href: `tel:${PHONE}` },
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: 'Chat on WhatsApp',
                href: `https://wa.me/${WHATSAPP}`,
              },
              { icon: MapPin, label: 'Address', value: 'Your Store Address, City', href: null },
              { icon: Clock, label: 'Hours', value: 'Mon–Sat: 9AM–7PM | Sun: 10AM–4PM', href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3 rounded-xl bg-gray-50 p-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs font-medium text-gray-500">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-blue-700 hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-gray-800">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">Send an Enquiry</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Phone *</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Subject</label>
            <input
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Message *</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-blue-400"
          >
            {loading ? 'Sending...' : 'Send Enquiry'}
          </button>
        </form>
      </div>
    </div>
  );
}
