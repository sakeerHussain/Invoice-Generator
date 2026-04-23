import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'invoice_history_v1';

export function useInvoiceHistory() {
  const [history, setHistory] = useState([]);

  // Load initially
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load invoice history', err);
    }
  }, []);

  const saveInvoice = useCallback((invoiceData) => {
    setHistory((prev) => {
      // Create a clean copy of the data we want to persist, stripping out functions.
      // We identify invoices by their invoiceNumber, or gracefully fallback to a new unique ID if not set properly.
      const invoiceToSave = {
        id: invoiceData.id || `inv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        savedAt: Date.now(),
        logo: invoiceData.logo,
        from: invoiceData.from,
        invoiceNumber: invoiceData.invoiceNumber,
        currency: invoiceData.currency,
        billTo: invoiceData.billTo,
        shipTo: invoiceData.shipTo,
        date: invoiceData.date,
        paymentTerms: invoiceData.paymentTerms,
        dueDate: invoiceData.dueDate,
        poNumber: invoiceData.poNumber,
        lineItems: invoiceData.lineItems,
        notes: invoiceData.notes,
        terms: invoiceData.terms,
        taxRate: invoiceData.taxRate,
        discount: invoiceData.discount,
        shipping: invoiceData.shipping,
        amountPaid: invoiceData.amountPaid,
        // Include derived totals so history list can render quickly
        subtotal: invoiceData.subtotal,
        total: invoiceData.total,
        balanceDue: invoiceData.balanceDue,
      };

      // Check if we are updating an existing invoice based on ID
      const filtered = prev.filter((inv) => inv.id !== invoiceToSave.id);
      const newState = [invoiceToSave, ...filtered];
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      } catch (err) {
        console.error('Failed to save to local storage', err);
      }
      
      return newState;
    });
  }, []);

  const deleteInvoice = useCallback((id) => {
    setHistory((prev) => {
      const newState = prev.filter((inv) => inv.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      } catch (err) {
        console.error('Failed to delete from local storage', err);
      }
      return newState;
    });
  }, []);

  const deleteAll = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear local storage', err);
    }
  }, []);

  return {
    history,
    saveInvoice,
    deleteInvoice,
    deleteAll,
  };
}
