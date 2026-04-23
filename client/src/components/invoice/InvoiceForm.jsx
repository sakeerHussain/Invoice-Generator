import { PlusIcon, TrashIcon, RefreshIcon } from '@/components/ui/icons';
import { formatCurrency, getCurrencySymbol } from '@/utils/invoiceHelpers';

const DATE_FIELDS = [
  { label: 'Date',          key: 'date',          type: 'date' },
  { label: 'Payment Terms', key: 'paymentTerms',  type: 'text' },
  { label: 'Due Date',      key: 'dueDate',       type: 'date' },
  { label: 'PO Number',     key: 'poNumber',      type: 'text' },
];

export default function InvoiceForm({ invoice }) {
  const {
    // Header
    logo, handleLogoUpload, from, setFrom, invoiceNumber, setInvoiceNumber,
    date, setDate, paymentTerms, setPaymentTerms, dueDate, setDueDate, poNumber, setPoNumber,
    // Billing Row
    billTo, setBillTo, shipTo, setShipTo,
    // Line Items
    lineItems, addLineItem, removeLineItem, updateLineItem,
    // Footer Section
    notes, setNotes, terms, setTerms, taxRate, setTaxRate, discount, setDiscount,
    shipping, setShipping, amountPaid, setAmountPaid, subtotal, total, balanceDue,
    // Options
    currency,
  } = invoice;

  const sym = getCurrencySymbol(currency);
  const formatVal = (val) => formatCurrency(val, currency);

  const setterMap = { date: setDate, paymentTerms: setPaymentTerms, dueDate: setDueDate, poNumber: setPoNumber };
  const valueMap  = { date, paymentTerms, dueDate, poNumber };

  return (
    <div id="invoice-capture" className="flex-1 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-white/10 p-8 transition-colors duration-200">
      {/* ── Invoice Header ── */}
      <div className="flex items-start justify-between mb-8">
        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          {logo ? (
            <img src={logo} alt="Company Logo" className="w-44 h-36 object-contain border border-gray-200 dark:border-white/10 rounded-md" />
          ) : (
            <div className="w-44 h-36 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md flex flex-col items-center justify-center gap-1 text-gray-400 dark:text-gray-500 hover:border-gray-400 dark:hover:border-gray-400 transition-colors bg-gray-50 dark:bg-gray-800">
              <PlusIcon />
              <span className="text-sm">Add Your Logo</span>
            </div>
          )}
        </label>
        <div className="text-right">
          <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">INVOICE</h1>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-400 dark:text-gray-500 text-sm">#</span>
            <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-36 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-white rounded-md px-3 py-1.5 text-right text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-colors" />
          </div>
        </div>
      </div>
      <div className="flex gap-8 mb-6">
        <div className="flex-1">
          <textarea value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Who is this from?" rows={3} className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-colors" />
        </div>
        <div className="w-72 space-y-2">
          {DATE_FIELDS.map(({ label, key, type }) => (
            <div key={key} className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400 w-32 shrink-0">{label}</span>
              <input type={type} value={valueMap[key]} onChange={(e) => setterMap[key](e.target.value)} className="flex-1 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* ── Invoice Billing Row ── */}
      <div className="flex gap-6 mb-8">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bill To</label>
          <textarea value={billTo} onChange={(e) => setBillTo(e.target.value)} placeholder="Who is this to?" rows={3} className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-colors" />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ship To</label>
          <textarea value={shipTo} onChange={(e) => setShipTo(e.target.value)} placeholder="(optional)" rows={3} className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-colors" />
        </div>
      </div>

      {/* ── Invoice Line Items ── */}
      <div className="mb-6">
        <div className="grid grid-cols-12 gap-2 bg-gray-900 dark:bg-gray-800 text-white text-sm font-semibold rounded-t-md px-4 py-3">
          <div className="col-span-6">Item</div>
          <div className="col-span-2 text-right">Quantity</div>
          <div className="col-span-2 text-right">Rate</div>
          <div className="col-span-2 text-right">Amount</div>
        </div>
        <div className="border border-t-0 border-gray-200 dark:border-gray-800 rounded-b-md divide-y divide-gray-100 dark:divide-gray-800">
          {lineItems.map((item) => (
            <LineItemRow
              key={item.id}
              item={item}
              showDelete={lineItems.length > 1}
              onUpdate={updateLineItem}
              onRemove={removeLineItem}
              formatVal={formatVal}
              sym={sym}
            />
          ))}
        </div>
        <div className="mt-3">
          <button onClick={addLineItem} className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 border border-emerald-500 dark:border-emerald-500/50 rounded-md px-4 py-2 text-sm font-medium hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors">
            <PlusIcon />
            Line Item
          </button>
        </div>
      </div>

      {/* ── Invoice Footer Section ── */}
      <div className="flex gap-8">
        <div className="flex-1 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes - any relevant information not already covered" rows={4} className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Terms</label>
            <textarea value={terms} onChange={(e) => setTerms(e.target.value)} placeholder="Terms and conditions - late fees, payment methods, delivery schedule" rows={4} className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none transition-colors" />
          </div>
        </div>

        <div className="w-72 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
            <span className="text-gray-900 dark:text-white">{formatVal(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">Tax</span>
            <div className="flex items-center gap-1">
              <input type="number" value={taxRate} onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)} min="0" max="100" className="w-14 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1 text-right text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors" />
              <span className="text-gray-500 dark:text-gray-400 text-xs">%</span>
              <button onClick={() => setTaxRate(0)} aria-label="Reset tax rate" className="text-gray-400 hover:text-gray-600 ml-1 transition-colors">
                <RefreshIcon />
              </button>
            </div>
          </div>

          {discount !== null && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 dark:text-gray-400">Discount</span>
              <div className="flex items-center gap-1">
                <span className="text-gray-500 dark:text-gray-400 text-xs">{sym}</span>
                <input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} min="0" className="w-20 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1 text-right text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors" />
              </div>
            </div>
          )}

          {shipping !== null && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 dark:text-gray-400">Shipping</span>
              <div className="flex items-center gap-1">
                <span className="text-gray-500 dark:text-gray-400 text-xs">{sym}</span>
                <input type="number" value={shipping} onChange={(e) => setShipping(e.target.value)} min="0" className="w-20 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1 text-right text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors" />
              </div>
            </div>
          )}

          <div className="flex gap-3">
            {discount === null && (
              <button onClick={() => setDiscount(0)} className="flex items-center gap-1 text-emerald-600 text-sm font-medium hover:text-emerald-700 transition-colors">
                <PlusIcon /> Discount
              </button>
            )}
            {shipping === null && (
              <button onClick={() => setShipping(0)} className="flex items-center gap-1 text-emerald-600 text-sm font-medium hover:text-emerald-700 transition-colors">
                <PlusIcon /> Shipping
              </button>
            )}
          </div>

          <hr className="border-gray-200 dark:border-gray-800" />
          <div className="flex justify-between text-base font-bold text-gray-900 dark:text-white">
            <span>Total</span>
            <span>{formatVal(total)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">Amount Paid</span>
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-emerald-400 transition-colors">
              <span className="px-2 py-1.5 text-gray-400 dark:text-gray-500 text-sm bg-gray-50 dark:bg-gray-800 border-r border-gray-300 dark:border-gray-700 select-none transition-colors">{sym}</span>
              <input type="number" value={amountPaid} onChange={(e) => setAmountPaid(e.target.value)} min="0" className="w-24 px-2 py-1.5 text-sm text-right bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none transition-colors" />
            </div>
          </div>
          <hr className="border-gray-200 dark:border-gray-800" />
          <div className="flex justify-between text-base font-black text-gray-900 dark:text-white">
            <span>Balance Due</span>
            <span>{formatVal(balanceDue)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LineItemRow({ item, showDelete, onUpdate, onRemove, formatVal, sym }) {
  const amount = item.quantity * item.rate;

  return (
    <div className="grid grid-cols-12 gap-2 px-4 py-3 items-center group transition-colors">
      <div className="col-span-6">
        <input type="text" value={item.description} onChange={(e) => onUpdate(item.id, 'description', e.target.value)} placeholder="Description of item/service..." className="w-full text-sm border-b border-transparent bg-transparent dark:text-white hover:border-gray-300 dark:hover:border-gray-700 focus:border-emerald-400 dark:focus:border-emerald-400 focus:outline-none py-1 placeholder-gray-400 transition-colors" />
      </div>
      <div className="col-span-2">
        <input type="number" value={item.quantity} onChange={(e) => onUpdate(item.id, 'quantity', parseFloat(e.target.value) || 0)} min="0" className="w-full text-sm border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-2 py-1.5 text-right focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-colors" />
      </div>
      <div className="col-span-2">
        <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-emerald-400 focus-within:border-transparent transition-colors">
          <span className="px-2 text-gray-400 dark:text-gray-500 text-sm bg-gray-50 dark:bg-gray-800 border-r border-gray-300 dark:border-gray-700 select-none transition-colors">{sym}</span>
          <input type="number" value={item.rate} onChange={(e) => onUpdate(item.id, 'rate', parseFloat(e.target.value) || 0)} min="0" step="0.01" className="flex-1 text-sm px-2 py-1.5 text-right bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none w-0 transition-colors" />
        </div>
      </div>
      <div className="col-span-1 text-right text-sm text-gray-700 dark:text-gray-300 font-medium">
        {formatVal(amount)}
      </div>
      <div className="col-span-1 flex justify-end">
        {showDelete && (
          <button onClick={() => onRemove(item.id)} aria-label="Remove line item" className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all p-1">
            <TrashIcon />
          </button>
        )}
      </div>
    </div>
  );
}
