'use client';

import { useRef, useState } from 'react';
import { AlertTriangle, Download, Upload } from 'lucide-react';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { ImportResult, importProducts } from '@/lib/adminApi';

const TEMPLATE_HEADERS = 'name,category,price,stock,description,brand,sku,image_url,unit,is_featured,is_active\n';
const TEMPLATE_EXAMPLE = 'Sample PVC Pipe 1 inch,Pipes & Fittings,125.00,50,High quality PVC pipe,Supreme,PVC-001,,piece,false,true\n';

const getErrorMessage = (error: unknown) =>
  error instanceof AxiosError ? error.response?.data?.message || error.message : error instanceof Error ? error.message : 'Import failed';

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const downloadTemplate = () => {
    const blob = new Blob([TEMPLATE_HEADERS + TEMPLATE_EXAMPLE], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'mukti_products_template.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const response = await importProducts(file);
      setResult(response);
      if (response.failed === 0) toast.success(`Imported ${response.success} products!`);
      else toast.success(`${response.success} imported, ${response.failed} failed`);
    } catch (error) {
      toast.error(`Import failed: ${getErrorMessage(error)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Import Products</h1>
      <p className="mb-6 text-gray-500">Upload a CSV file to bulk import products.</p>

      <div className="mb-6 rounded-xl bg-blue-50 p-4">
        <h2 className="mb-2 font-semibold text-gray-800">Step 1: Download Template</h2>
        <p className="mb-3 text-sm text-gray-600">Download the CSV template and fill in your product data. Required columns are name, category, and price.</p>
        <p className="mb-3 rounded bg-white p-2 font-mono text-xs text-gray-500">
          name, category, price, stock, description, brand, sku, image_url, unit, is_featured, is_active
        </p>
        <button onClick={downloadTemplate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Download className="h-4 w-4" /> Download Template
        </button>
      </div>

      <div className="mb-4 rounded-xl border-2 border-dashed border-gray-200 bg-white p-6 text-center">
        <h2 className="mb-2 font-semibold text-gray-800">Step 2: Upload CSV</h2>
        <Upload className="mx-auto mb-3 h-10 w-10 text-gray-300" />
        <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        <button onClick={() => inputRef.current?.click()} className="mb-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200">
          Choose CSV File
        </button>
        {file ? <p className="mt-2 text-sm text-gray-600">✓ {file.name} ({(file.size / 1024).toFixed(1)} KB)</p> : null}
      </div>

      <button
        onClick={handleImport}
        disabled={!file || loading}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-700 disabled:bg-gray-300"
      >
        <Upload className="h-5 w-5" /> {loading ? 'Importing...' : 'Import Products'}
      </button>

      {result ? (
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <h3 className="mb-3 font-bold text-gray-800">Import Results</h3>
          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-800">{result.total}</p>
              <p className="text-xs text-gray-500">Total Rows</p>
            </div>
            <div className="rounded-lg bg-green-50 p-3 text-center">
              <p className="text-2xl font-bold text-green-600">{result.success}</p>
              <p className="text-xs text-gray-500">Imported</p>
            </div>
            <div className="rounded-lg bg-red-50 p-3 text-center">
              <p className="text-2xl font-bold text-red-500">{result.failed}</p>
              <p className="text-xs text-gray-500">Failed</p>
            </div>
          </div>
          {result.errors && result.errors.length > 0 ? (
            <div>
              <p className="mb-2 flex items-center gap-1 text-sm font-semibold text-red-600">
                <AlertTriangle className="h-4 w-4" /> Row Errors
              </p>
              <div className="max-h-48 space-y-1 overflow-y-auto">
                {result.errors.map((error, index) => (
                  <div key={`${error.row}-${index}`} className="rounded bg-red-50 p-2 text-xs text-red-700">
                    Row {error.row}: {error.error}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
