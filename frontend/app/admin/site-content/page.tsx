'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import { getSiteContent, updateSiteContent } from '@/lib/adminApi';

const contentFields = [
  { key: 'hero_title', label: 'Hero Title', type: 'text' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'textarea' },
  { key: 'hero_cta', label: 'Hero CTA Label', type: 'text' },
  { key: 'about_text', label: 'About Text', type: 'textarea' },
  { key: 'whatsapp_number', label: 'WhatsApp Number', type: 'text' },
  { key: 'contact_phone', label: 'Contact Phone', type: 'text' },
  { key: 'contact_address', label: 'Contact Address', type: 'textarea' },
  { key: 'business_hours', label: 'Business Hours', type: 'textarea' },
] as const;

type ContentKey = (typeof contentFields)[number]['key'];
type ContentState = Record<ContentKey, string>;

const emptyState = contentFields.reduce((acc, field) => ({ ...acc, [field.key]: '' }), {} as ContentState);

export default function AdminSiteContentPage() {
  const [form, setForm] = useState<ContentState>(emptyState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSiteContent()
      .then((data) => {
        const nextState = { ...emptyState };
        contentFields.forEach((field) => {
          const value = data[field.key];
          nextState[field.key] = typeof value === 'string' ? value : '';
        });
        setForm(nextState);
      })
      .catch(() => toast.error('Failed to load site content'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key: ContentKey) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      await updateSiteContent(form);
      toast.success('Site content updated');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Site Content</h1>
        <p className="mt-1 text-sm text-gray-500">Manage editable homepage and contact content from the admin dashboard.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {contentFields.map((field) => (
            <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
              <label className="mb-1 block text-sm font-medium text-gray-700">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  rows={4}
                  value={form[field.key]}
                  onChange={handleChange(field.key)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <input
                  value={form[field.key]}
                  onChange={handleChange(field.key)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-400">
            {saving ? 'Saving...' : 'Save All'}
          </button>
        </div>
      </form>
    </div>
  );
}
