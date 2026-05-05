'use client';

import { useCallback, useEffect, useState } from 'react';
import { ClipboardList, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import EmptyState from '@/components/admin/EmptyState';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import Pagination from '@/components/admin/Pagination';
import { ServiceRequest, getServiceRequests, updateServiceRequestStatus } from '@/lib/adminApi';

const statuses: ServiceRequest['status'][] = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];
const serviceTypes = ['plumber', 'electrician', 'callback', 'general'];

const formatDate = (value: string) => new Date(value).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
const prettify = (value: string | null) => (value ? value.replaceAll('_', ' ') : '—');

export default function AdminServiceRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [serviceTypeFilter, setServiceTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ServiceRequest | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getServiceRequests({
        status: statusFilter || undefined,
        service_type: serviceTypeFilter || undefined,
        page,
        limit: 20,
      });
      setRequests(response.data || []);
      setTotal(response.pagination?.total || 0);
    } catch {
      toast.error('Failed to load service requests');
    } finally {
      setLoading(false);
    }
  }, [page, serviceTypeFilter, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusChange = async (request: ServiceRequest, status: ServiceRequest['status']) => {
    try {
      const updated = await updateServiceRequestStatus(request.id, status);
      setRequests((items) => items.map((item) => (item.id === request.id ? updated : item)));
      setSelected((current) => (current?.id === request.id ? updated : current));
      toast.success('Request status updated');
    } catch {
      toast.error('Could not update status');
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Service Requests</h1>
        <div className="flex flex-col gap-3 sm:flex-row">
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
                {prettify(status)}
              </option>
            ))}
          </select>
          <select
            value={serviceTypeFilter}
            onChange={(event) => {
              setServiceTypeFilter(event.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All service types</option>
            {serviceTypes.map((type) => (
              <option key={type} value={type}>
                {prettify(type)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Customer</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 md:table-cell">Type</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 lg:table-cell">Address</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 lg:table-cell">Preferred Time</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 sm:table-cell">Date</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12">
                    <div className="flex justify-center">
                      <LoadingSpinner />
                    </div>
                  </td>
                </tr>
              ) : requests.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <EmptyState icon={ClipboardList} title="No service requests found" description="Incoming bookings and callbacks will show here." />
                  </td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 align-top">
                      <p className="font-medium text-gray-800">{request.name}</p>
                      <p className="text-xs text-gray-400">{request.phone}</p>
                    </td>
                    <td className="hidden px-4 py-3 align-top text-gray-600 md:table-cell capitalize">{prettify(request.service_type)}</td>
                    <td className="hidden max-w-xs px-4 py-3 align-top text-gray-600 lg:table-cell">{request.address || '—'}</td>
                    <td className="hidden px-4 py-3 align-top text-gray-600 lg:table-cell">{request.preferred_time || '—'}</td>
                    <td className="px-4 py-3 align-top">
                      <select
                        value={request.status}
                        onChange={(event) => handleStatusChange(request, event.target.value as ServiceRequest['status'])}
                        className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium capitalize focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {prettify(status)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="hidden px-4 py-3 align-top text-gray-600 sm:table-cell">{formatDate(request.created_at)}</td>
                    <td className="px-4 py-3 text-right align-top">
                      <button
                        type="button"
                        onClick={() => setSelected(request)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                      >
                        View <Eye className="h-3.5 w-3.5" />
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

      <Modal open={selected !== null} title="Service request details" onClose={() => setSelected(null)}>
        {selected ? (
          <div className="space-y-4 p-5 text-sm">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Customer</p>
                <p className="mt-1 text-gray-800">{selected.name}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Phone</p>
                <p className="mt-1 text-gray-800">{selected.phone}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Service Type</p>
                <p className="mt-1 text-gray-800 capitalize">{prettify(selected.service_type)}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Preferred Time</p>
                <p className="mt-1 text-gray-800">{selected.preferred_time || '—'}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Address</p>
              <div className="mt-1 rounded-xl bg-gray-50 p-4 text-gray-700">{selected.address || '—'}</div>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Message</p>
              <div className="mt-1 rounded-xl bg-gray-50 p-4 text-gray-700">{selected.message || '—'}</div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
