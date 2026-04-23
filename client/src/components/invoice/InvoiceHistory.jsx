import { useState, useMemo, useEffect } from 'react';
import { formatCurrency } from '@/utils/invoiceHelpers';
import { TrashIcon, DownloadIcon, PlusIcon, SearchIcon } from '@/components/ui/icons';
import html2pdf from 'html2pdf.js';
import InvoiceTemplate from '@/components/invoice/InvoiceTemplate';

export default function InvoiceHistory({ historyStore, invoice, setCurrentPage, setInvoiceMode }) {
  const { history, deleteInvoice, deleteAll } = historyStore;
  const [searchTerm, setSearchTerm] = useState('');

  // State dedicated specifically for direct-history-downloads
  const [downloadTarget, setDownloadTarget] = useState(null);

  const filteredHistory = useMemo(() => {
    if (!searchTerm) return history;
    const lower = searchTerm.toLowerCase();
    return history.filter((inv) => {
      const targetStr = `${inv.invoiceNumber} ${inv.billTo} ${inv.total}`.toLowerCase();
      return targetStr.includes(lower);
    });
  }, [history, searchTerm]);

  const handleCreateNew = () => {
    // Reset the active global invoice state
    invoice.resetInvoice();
    setInvoiceMode('create');
    setCurrentPage('form');
  };

  const handleEdit = (savedInvoice) => {
    invoice.loadInvoice(savedInvoice);
    setInvoiceMode('edit');
    setCurrentPage('form');
  };

  const handleDownloadInline = (savedInvoice) => {
    setDownloadTarget(savedInvoice);
  };

  // When a user hits download, we place it in the state target, let React render the hidden template block, then trigger the capture process!
  useEffect(() => {
    if (downloadTarget) {
      const element = document.getElementById('history-print-template');
      if (!element) {
        setDownloadTarget(null);
        return;
      }

      const filename = downloadTarget?.invoiceNumber ? `invoice-${downloadTarget.invoiceNumber}.pdf` : 'invoice.pdf';
      const opt = {
        margin: 0.2,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(element).save().then(() => {
        // Clear the target when done
        setDownloadTarget(null);
      });
    }
  }, [downloadTarget]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* ── Page Header & Controls ── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 transition-colors">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Invoice History</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">We automatically save invoices that you created recently to your device. This is useful when you need to quickly make an edit to an invoice.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search invoices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
            />
          </div>
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors whitespace-nowrap shadow-sm"
          >
            <PlusIcon />
            New Invoice
          </button>
        </div>
      </div>

      {/* ── History Table ── */}
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden transition-colors">
        {filteredHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold tracking-wider transition-colors">
                  <th className="px-6 py-4">Invoice No.</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Bill To</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
                {filteredHistory.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#{inv.invoiceNumber || '-'}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{inv.date || '-'}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 max-w-[200px] truncate">{inv.billTo || 'Unknown Client'}</td>
                    <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                      {formatCurrency(inv.total || 0, inv.currency || 'USD - US Dollar')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleEdit(inv)}
                          className="text-emerald-600 hover:text-emerald-700 font-medium hover:underline transition-all"
                        >
                          Edit
                        </button>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={() => handleDownloadInline(inv)}
                          title="Download PDF"
                          className="text-gray-400 hover:text-gray-700 transition-colors"
                        >
                          <DownloadIcon />
                        </button>
                        <button
                          onClick={() => deleteInvoice(inv.id)}
                          title="Delete"
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="text-gray-300 dark:text-gray-600 mb-4 h-16 w-16 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center border-2 border-gray-100 dark:border-gray-800 transition-colors">
              <SearchIcon />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No invoices found</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-1 max-w-sm mb-6">
              {searchTerm
                ? "We couldn't find any invoices matching your search term."
                : "Your invoice history is empty. Generate and download invoices to start filling up this space."}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        {/* Footer actions */}
        {history.length > 0 && !searchTerm && (
          <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-end transition-colors">
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete all stored history? This cannot be undone.')) {
                  deleteAll();
                }
              }}
              className="text-red-500 hover:text-red-600 text-sm font-medium flex items-center gap-2 transition-colors"
            >
              <TrashIcon />
              Delete All History
            </button>
          </div>
        )}
      </div>

      {/* ── Hidden Print Target For Offline Downloads ── */}
      {
        downloadTarget && (
          <div style={{ position: 'absolute', top: 0, left: '-9999px' }}>
            <div id="history-print-template">
              <InvoiceTemplate invoice={downloadTarget} />
            </div>
          </div>
        )
      }
    </div >
  );
}
