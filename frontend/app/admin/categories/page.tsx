'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Edit2, FolderTree, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import EmptyState from '@/components/admin/EmptyState';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import { Category, createCategory, deleteCategory, getAdminCategories, updateCategory } from '@/lib/adminApi';

interface CategoryFormState {
  name: string;
  description: string;
  image_url: string;
  is_active: boolean;
  sort_order: string;
}

const emptyForm: CategoryFormState = {
  name: '',
  description: '',
  image_url: '',
  is_active: true,
  sort_order: '0',
};

const toBoolean = (value: boolean | number) => value === true || value === 1;

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<CategoryFormState>(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCategories(await getAdminCategories());
    } catch {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (category: Category) => {
    setEditing(category);
    setForm({
      name: category.name,
      description: category.description || '',
      image_url: category.image_url || '',
      is_active: toBoolean(category.is_active),
      sort_order: String(category.sort_order ?? 0),
    });
    setShowForm(true);
  };

  const closeModal = () => {
    if (saving) return;
    setShowForm(false);
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        image_url: form.image_url.trim(),
        is_active: form.is_active,
        sort_order: Number.parseInt(form.sort_order || '0', 10),
      };

      if (editing) {
        await updateCategory(editing.id, payload);
        toast.success('Category updated');
      } else {
        await createCategory(payload);
        toast.success('Category created');
      }

      setShowForm(false);
      await load();
    } catch {
      toast.error('Unable to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (category: Category) => {
    if (!window.confirm(`Delete category "${category.name}"?`)) return;
    try {
      await deleteCategory(category.id);
      toast.success('Category deleted');
      await load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
        <button onClick={openAdd} className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
                <th className="hidden px-4 py-3 text-left font-medium text-gray-600 md:table-cell">Description</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Sort</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12">
                    <div className="flex justify-center">
                      <LoadingSpinner />
                    </div>
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <EmptyState icon={FolderTree} title="No categories yet" description="Create your first category to organize products." />
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 overflow-hidden rounded-lg bg-gray-100">
                          {category.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={category.image_url} alt={category.name} className="h-full w-full object-cover" />
                          ) : null}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{category.name}</p>
                          <p className="text-xs text-gray-400">/{category.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden max-w-xs px-4 py-3 text-gray-600 md:table-cell">{category.description || '—'}</td>
                    <td className="px-4 py-3 text-gray-600">{category.sort_order}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${toBoolean(category.is_active) ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                        {toBoolean(category.is_active) ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(category)} className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50" aria-label={`Edit ${category.name}`}>
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDelete(category)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50" aria-label={`Delete ${category.name}`}>
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showForm} title={editing ? 'Edit Category' : 'Add Category'} onClose={closeModal} maxWidthClassName="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4 p-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
            <input
              required
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Image URL</label>
              <input
                type="url"
                value={form.image_url}
                onChange={(event) => setForm((prev) => ({ ...prev, image_url: event.target.value }))}
                placeholder="https://example.com/category.jpg"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(event) => setForm((prev) => ({ ...prev, sort_order: event.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(event) => setForm((prev) => ({ ...prev, is_active: event.target.checked }))}
              className="rounded"
            />
            Active category
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={closeModal} className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-400">
              {saving ? 'Saving...' : editing ? 'Update Category' : 'Create Category'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
