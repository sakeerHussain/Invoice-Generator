import NavBar from '@/components/layout/NavBar';
import InvoiceForm from '@/components/invoice/InvoiceForm';
import InvoiceSidebar from '@/components/invoice/InvoiceSidebar';
import InvoiceTemplate from '@/components/invoice/InvoiceTemplate';
import InvoiceHistory from '@/components/invoice/InvoiceHistory';
import Login from '@/components/auth/Login';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { useInvoice } from '@/hooks/useInvoice';
import { useInvoiceHistory } from '@/hooks/useInvoiceHistory';
import { useDarkMode } from '@/hooks/useDarkMode';
import { AuthProvider, AuthContext } from '@/context/AuthContext';
import { useState, useContext, useEffect } from 'react';

function ProtectedApp() {
  const invoice = useInvoice();
  const historyStore = useInvoiceHistory();
  const darkMode = useDarkMode();
  const { isAuthenticated, isInitializing } = useContext(AuthContext);
  
  // App level routing state
  const [currentPage, setCurrentPage] = useState('form'); // 'form' | 'history' | 'admin'
  const [invoiceMode, setInvoiceMode] = useState('create'); // 'create' | 'edit'

  // Standard protection middleware simulation
  useEffect(() => {
    if (!isInitializing && !isAuthenticated && currentPage !== 'login') {
      setCurrentPage('login');
    }
  }, [isAuthenticated, isInitializing, currentPage]);

  if (isInitializing) {
    return <div className="min-h-screen bg-gray-100 dark:bg-gray-950" />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-950 transition-colors duration-200">
      <NavBar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        darkMode={darkMode} 
        invoice={invoice}
        setInvoiceMode={setInvoiceMode}
      />

      <main className="flex-1 py-8 px-4 flex flex-col">
        {!isAuthenticated || currentPage === 'login' ? (
          <Login onNavigate={setCurrentPage} />
        ) : currentPage === 'admin' ? (
          <AdminDashboard onNavigate={setCurrentPage} />
        ) : currentPage === 'form' ? (
          <div className="max-w-screen-xl mx-auto flex gap-6 items-start w-full">
            <InvoiceForm invoice={invoice} invoiceMode={invoiceMode} />
            <InvoiceSidebar 
              invoice={invoice} 
              historyStore={historyStore} 
              invoiceMode={invoiceMode}
              setInvoiceMode={setInvoiceMode}
            />
          </div>
        ) : (
          <InvoiceHistory 
            historyStore={historyStore} 
            invoice={invoice} 
            setCurrentPage={setCurrentPage} 
            setInvoiceMode={setInvoiceMode}
          />
        )}
      </main>
      
      {/* Hidden layout for PDF generation */}
      <div style={{ position: 'absolute', top: 0, left: '-9999px' }}>
        <InvoiceTemplate invoice={invoice} />
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ProtectedApp />
    </AuthProvider>
  );
}

export default function InvoiceModule() {
  return (
    <div className="invoice-module">
      <App />
    </div>
  );
}
