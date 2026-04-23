import { useState, useCallback } from 'react';
import { createLineItem } from '@/utils/invoiceHelpers';

/**
 * useInvoice
 * Central state and derived calculations for the invoice form.
 */
export function useInvoice() {
  // ── Header fields ──────────────────────────────────────────────────────────
  const [id, setId] = useState(null);
  const [logo, setLogo] = useState(null);
  const [from, setFrom] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('1');
  const [currency, setCurrency] = useState('USD - US Dollar');

  // ── Recipient fields ───────────────────────────────────────────────────────
  const [billTo, setBillTo] = useState('');
  const [shipTo, setShipTo] = useState('');

  // ── Date / reference fields ────────────────────────────────────────────────
  const [date, setDate] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [poNumber, setPoNumber] = useState('');

  // ── Line items ─────────────────────────────────────────────────────────────
  const [lineItems, setLineItems] = useState([createLineItem()]);

  // ── Footer fields ──────────────────────────────────────────────────────────
  const [notes, setNotes] = useState('');
  const [terms, setTerms] = useState('');

  // ── Totals / adjustments ───────────────────────────────────────────────────
  const [taxRate, setTaxRate] = useState(0);
  const [discount, setDiscount] = useState(null); // null = hidden
  const [shipping, setShipping] = useState(null); // null = hidden
  const [amountPaid, setAmountPaid] = useState(0);

  // ── Logo upload ────────────────────────────────────────────────────────────
  const handleLogoUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogo(ev.target.result);
    reader.readAsDataURL(file);
  }, []);

  // ── Line item CRUD ─────────────────────────────────────────────────────────
  const addLineItem = useCallback(() => {
    setLineItems((prev) => [...prev, createLineItem()]);
  }, []);

  const removeLineItem = useCallback((id) => {
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateLineItem = useCallback((id, field, value) => {
    setLineItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }, []);

  // ── Form actions ─────────────────────────────────────────────────────────
  const resetInvoice = useCallback(() => {
    setId(null);
    setLogo(null);
    setFrom('');
    setInvoiceNumber('1');
    setCurrency('USD - US Dollar');
    setBillTo('');
    setShipTo('');
    setDate('');
    setPaymentTerms('');
    setDueDate('');
    setPoNumber('');
    setLineItems([createLineItem()]);
    setNotes('');
    setTerms('');
    setTaxRate(0);
    setDiscount(null);
    setShipping(null);
    setAmountPaid(0);
  }, []);

  const loadInvoice = useCallback((data) => {
    setId(data.id || null);
    setLogo(data.logo || null);
    setFrom(data.from || '');
    setInvoiceNumber(data.invoiceNumber || '1');
    setCurrency(data.currency || 'USD - US Dollar');
    setBillTo(data.billTo || '');
    setShipTo(data.shipTo || '');
    setDate(data.date || '');
    setPaymentTerms(data.paymentTerms || '');
    setDueDate(data.dueDate || '');
    setPoNumber(data.poNumber || '');
    setLineItems(data.lineItems?.length ? data.lineItems : [createLineItem()]);
    setNotes(data.notes || '');
    setTerms(data.terms || '');
    setTaxRate(data.taxRate || 0);
    setDiscount(data.discount !== undefined ? data.discount : null);
    setShipping(data.shipping !== undefined ? data.shipping : null);
    setAmountPaid(data.amountPaid || 0);
  }, []);

  // ── Derived calculations ───────────────────────────────────────────────────
  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0
  );
  const taxAmount = (subtotal * taxRate) / 100;
  const discountAmount = discount !== null ? parseFloat(discount) || 0 : 0;
  const shippingAmount = shipping !== null ? parseFloat(shipping) || 0 : 0;
  const total = subtotal + taxAmount - discountAmount + shippingAmount;
  const balanceDue = total - (parseFloat(amountPaid) || 0);

  return {
    // State
    id, setId,
    logo,
    currency, setCurrency,
    from, setFrom,
    invoiceNumber, setInvoiceNumber,
    billTo, setBillTo,
    shipTo, setShipTo,
    date, setDate,
    paymentTerms, setPaymentTerms,
    dueDate, setDueDate,
    poNumber, setPoNumber,
    lineItems,
    notes, setNotes,
    terms, setTerms,
    taxRate, setTaxRate,
    discount, setDiscount,
    shipping, setShipping,
    amountPaid, setAmountPaid,
    // Actions
    handleLogoUpload,
    addLineItem,
    removeLineItem,
    updateLineItem,
    resetInvoice,
    loadInvoice,
    // Derived
    subtotal,
    taxAmount,
    total,
    balanceDue,
  };
}
