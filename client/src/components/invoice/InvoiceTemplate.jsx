import { formatCurrency, getCurrencySymbol } from '@/utils/invoiceHelpers';

export default function InvoiceTemplate({ invoice }) {
  const {
    logo, from, invoiceNumber, date, paymentTerms, dueDate, poNumber,
    billTo, shipTo, lineItems, notes, terms, taxRate, discount, shipping,
    amountPaid, subtotal, total, balanceDue, currency
  } = invoice;

  const sym = getCurrencySymbol(currency);
  const formatVal = (val) => formatCurrency(val, currency);

  return (
    <div id="invoice-print-template" className="bg-white p-12 text-gray-900 mx-auto" style={{ width: '8.5in', minHeight: '11in' }}>
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          {logo ? (
            <img src={logo} alt="Company Logo" className="w-48 object-contain mb-4" />
          ) : (
            <div className="text-3xl font-black text-emerald-600 mb-4 tracking-tighter">COMPANY NAME</div>
          )}
          <div className="text-sm text-gray-600 whitespace-pre-wrap max-w-sm">
            {from || 'Your Company Information'}
          </div>
        </div>
        <div className="text-right">
          <h1 className="text-5xl font-light text-gray-400 tracking-wider mb-4 uppercase">Invoice</h1>
          <p className="text-xl font-medium">#{invoiceNumber || '1'}</p>
        </div>
      </div>

      {/* Date & Ref Info */}
      <div className="flex justify-between items-start border-b border-gray-100 pb-8 mb-8">
        <div className="flex gap-12">
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Bill To</span>
            <div className="text-sm whitespace-pre-wrap max-w-xs">{billTo || 'Client Information'}</div>
          </div>
          {shipTo && (
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Ship To</span>
              <div className="text-sm whitespace-pre-wrap max-w-xs">{shipTo}</div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-right">
          {date && (
            <>
              <span className="font-medium text-gray-500">Date</span>
              <span>{date}</span>
            </>
          )}
          {paymentTerms && (
            <>
              <span className="font-medium text-gray-500">Payment Terms</span>
              <span>{paymentTerms}</span>
            </>
          )}
          {dueDate && (
            <>
              <span className="font-medium text-gray-500">Due Date</span>
              <span>{dueDate}</span>
            </>
          )}
          {poNumber && (
            <>
              <span className="font-medium text-gray-500">PO Number</span>
              <span>{poNumber}</span>
            </>
          )}
        </div>
      </div>

      {/* Line Items */}
      <div className="mb-8">
        <div className="grid grid-cols-12 gap-2 border-b-2 border-gray-900 text-xs font-bold uppercase tracking-wider pb-3 mb-3">
          <div className="col-span-6">Item</div>
          <div className="col-span-2 text-right">Quantity</div>
          <div className="col-span-2 text-right">Rate</div>
          <div className="col-span-2 text-right">Amount</div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {lineItems.map((item, index) => {
            const amount = item.quantity * item.rate;
            // Only render row if there's actually content
            if (!item.description && !item.rate) return null;
            return (
              <div key={item.id || index} className="grid grid-cols-12 gap-2 py-3 text-sm items-start">
                <div className="col-span-6 text-gray-800 pr-4">{item.description}</div>
                <div className="col-span-2 text-right text-gray-600">{item.quantity}</div>
                <div className="col-span-2 text-right text-gray-600">{formatVal(item.rate)}</div>
                <div className="col-span-2 text-right font-medium text-gray-900">{formatVal(amount)}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer and Totals */}
      <div className="flex justify-between items-start pt-4">
        <div className="w-1/2 pr-8 space-y-6 text-sm text-gray-600">
          {notes && (
            <div>
              <span className="block font-bold text-gray-900 mb-1">Notes</span>
              <div className="whitespace-pre-wrap">{notes}</div>
            </div>
          )}
          {terms && (
            <div>
              <span className="block font-bold text-gray-900 mb-1">Terms</span>
              <div className="whitespace-pre-wrap">{terms}</div>
            </div>
          )}
        </div>

        <div className="w-1/3 min-w-[250px] space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>{formatVal(subtotal)}</span>
          </div>
          
          {taxRate > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>Tax ({taxRate}%)</span>
              <span>{formatVal((subtotal * taxRate) / 100)}</span>
            </div>
          )}
          
          {discount !== null && parseFloat(discount) > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>Discount</span>
              <span>-{formatVal(discount)}</span>
            </div>
          )}
          
          {shipping !== null && parseFloat(shipping) > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span>{formatVal(shipping)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-lg font-black text-emerald-600 border-t-2 border-gray-200 pt-3 mt-3">
            <span>Total</span>
            <span>{formatVal(total)}</span>
          </div>
          
          {parseFloat(amountPaid) > 0 && (
            <div className="flex justify-between text-sm text-gray-600 pt-2">
              <span>Amount Paid</span>
              <span>{formatVal(amountPaid)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-100 pt-3">
            <span>Balance Due</span>
            <span>{formatVal(balanceDue)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
