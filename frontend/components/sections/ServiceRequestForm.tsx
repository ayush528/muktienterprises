'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { submitServiceRequest } from '@/lib/api';

type ServiceType = 'plumber' | 'electrician' | 'callback' | 'general';

interface Props {
  defaultType?: ServiceType;
}

const emptyForm = (serviceType: ServiceType) => ({
  name: '',
  phone: '',
  service_type: serviceType,
  address: '',
  message: '',
  preferred_time: '',
});

export default function ServiceRequestForm({ defaultType = 'general' }: Props) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm(defaultType));

  useEffect(() => {
    setForm((prev) => ({ ...prev, service_type: defaultType }));
  }, [defaultType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await submitServiceRequest(form);
      toast.success('Service request submitted! We will contact you soon.');
      setForm(emptyForm(defaultType));
    } catch {
      toast.error('Failed to submit. Please try again or call us.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Your Name *</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Full name"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Phone Number *</label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Service Type *</label>
        <select
          value={form.service_type}
          onChange={(e) => setForm((p) => ({ ...p, service_type: e.target.value as ServiceType }))}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="plumber">🔧 Contact Plumber</option>
          <option value="electrician">⚡ Contact Electrician</option>
          <option value="callback">📞 Request Callback</option>
          <option value="general">💬 General Enquiry</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Address / Location</label>
        <input
          value={form.address}
          onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your address or area"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Preferred Time</label>
        <input
          value={form.preferred_time}
          onChange={(e) => setForm((p) => ({ ...p, preferred_time: e.target.value }))}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Tomorrow morning, After 5 PM"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Describe your issue or requirement..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
      >
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
}
