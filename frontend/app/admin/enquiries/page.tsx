'use client';

import { useCallback, useEffect, useState } from 'react';
import { ChevronRight, MailWarning } from 'lucide-react';
import toast from 'react-hot-toast';
import EmptyState from '@/components/admin/EmptyState';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import Pagination from '@/components/admin/Pagination';
import { Enquiry, getEnquiries, updateEnquiryStatus } from '@/lib/adminApi';

const statuses: Enquiry['status'][] = ['new', 'read', 'replied', 'closed'];
const badgeClasses: Record<Enquiry['status'], string> = {
  new: 'bg-red-100 text-red-600',
  read: 'bg-blue-100 text-blue-700',
  replied: 'bg-green-100 text-green-700',
  closed: 'bg-gray-200 text-gray-700',
};

const formatDate = (value: string) => new Date(value).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Enquiry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getEnquiries({ status: statusFilter || undefined, page, limit: 20 });
      setEnquiries(response.data || []);
      setTotal(response.pagination?.total || 0);
    } catch {
      toast.error('Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const cycleStatus = async (enquiry: Enquiry) => {
    const currentIndex = statuses.indexOf(enquiry.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    try {
      const updated = await updateEnquiryStatus(enquiry.id, nextStatus);
      setEnquiries((items) => items.map((item) => (item.id === enquiry.id ? updated : item)));
      setSelected((current) => (current?.id === enquiry.id ? updated : current));
      toast.success(`Marked as ${nextStatus}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Enquiries</h1>
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Name</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 md:table-cell">Contact</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 lg:table-cell">Message</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 sm:table-cell">Date</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12">
                    <div className="flex justify-center">
                      <LoadingSpinner />
                    </div>
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState icon={MailWarning} title="No enquiries found" description="New customer enquiries will appear here." />
                  </td>
                </tr>
              ) : (
                enquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 align-top">
                      <p className="font-medium text-gray-800">{enquiry.name}</p>
                      <p className="text-xs text-gray-400">{enquiry.subject || 'No subject'}</p>
                    </td>
                    <td className="hidden px-4 py-3 align-top text-gray-600 md:table-cell">
                      <p>{enquiry.phone}</p>
                      <p className="text-xs text-gray-400">{enquiry.email || 'No email'}</p>
                    </td>
                    <td className="hidden max-w-sm px-4 py-3 align-top text-gray-600 lg:table-cell">
                      <p className="line-clamp-2">{enquiry.message}</p>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => cycleStatus(enquiry)}
                        className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${badgeClasses[enquiry.status]}`}
                      >
                        {enquiry.status}
                      </button>
                    </td>
                    <td className="hidden px-4 py-3 align-top text-gray-600 sm:table-cell">{formatDate(enquiry.created_at)}</td>
                    <td className="px-4 py-3 text-right align-top">
                      <button
                        type="button"
                        onClick={() => setSelected(enquiry)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                      >
                        View <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={page} total={total} onChange={setPage} />

      <Modal open={selected !== null} title="Enquiry details" onClose={() => setSelected(null)}>
        {selected ? (
          <div className="space-y-4 p-5 text-sm">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Name</p>
                <p className="mt-1 text-gray-800">{selected.name}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Phone</p>
                <p className="mt-1 text-gray-800">{selected.phone}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Email</p>
                <p className="mt-1 text-gray-800">{selected.email || '—'}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Submitted</p>
                <p className="mt-1 text-gray-800">{formatDate(selected.created_at)}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Subject</p>
              <p className="mt-1 text-gray-800">{selected.subject || '—'}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Message</p>
              <div className="mt-1 rounded-xl bg-gray-50 p-4 leading-6 text-gray-700">{selected.message}</div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
