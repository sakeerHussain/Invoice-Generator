import { useState } from 'react';
import html2pdf from 'html2pdf.js';
import { DownloadIcon, ChevronDownIcon } from '@/components/ui/icons';

const CURRENCIES = [
  'USD - US Dollar',
  'EUR - Euro',
  'GBP - British Pound',
  'INR - Indian Rupee',
  'CAD - Canadian Dollar',
  'AUD - Australian Dollar',
  'AED - UAE Dirham',
  'SAR - Saudi Riyal',
  'QAR - Qatari Riyal',
  'KWD - Kuwaiti Dinar',
  'BHD - Bahraini Dinar',
  'OMR - Omani Rial',
];

export default function InvoiceSidebar({ invoice, historyStore, invoiceMode, setInvoiceMode }) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { currency, setCurrency } = invoice;

  const handleDownload = () => {
    // 1. Save to History
    historyStore.saveInvoice({
      ...invoice,
      // We explicitly pass the logo and other non-function state from the hook via useInvoiceHistory's stripping internally.
    });

    // 2. Download the hidden print ready standard document
    const element = document.getElementById('invoice-print-template');
    if (!element) return;

    // Prepare filename using the invoice number from props
    const filename = invoice?.invoiceNumber ? `invoice-${invoice.invoiceNumber}.pdf` : 'invoice.pdf';

    const opt = {
      margin: 0.2, // 0.2 inch margin to accommodate the visual layout nicely
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  const handleSave = () => {
    historyStore.saveInvoice({ ...invoice });
    // In a production app you might toast here. For now it saves silently to localStorage database.
  };

  return (
    <aside className="w-52 shrink-0 space-y-4 sticky top-20">
      {/* ── Download ── */}
      <button
        onClick={handleDownload}
        className="w-full flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-500 text-white font-semibold py-3 rounded-lg shadow transition-colors text-sm"
      >
        <DownloadIcon />
        Download PDF
      </button>

      {/* ── Save Changes (Edit Mode Only) ── */}
      {invoiceMode === 'edit' && (
        <button
          onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg shadow transition-colors text-sm"
        >
          Save Changes
        </button>
      )}

      {/* ── Invoice Settings accordion ── */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-lg shadow-sm overflow-hidden transition-colors duration-200">
        <button
          onClick={() => setIsSettingsOpen((v) => !v)}
          aria-expanded={isSettingsOpen}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          Invoice Settings
          <span className={`transition-transform duration-200 ${isSettingsOpen ? 'rotate-180' : ''}`}>
            <ChevronDownIcon />
          </span>
        </button>

        {isSettingsOpen && (
          <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-3 transition-colors">
            {/* Currency */}
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1" htmlFor="currency">
                Currency
              </label>
              <select
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
              >
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>


          </div>
        )}
      </div>
    </aside>
  );
}
