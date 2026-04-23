import { TranslateIcon, SunIcon, MoonIcon } from '@/components/ui/icons';
import { useAuth } from '@/hooks/useAuth';

/**
 * NavBar
 * Top sticky navigation bar matching the Invoice-Generator.com header.
 */
export default function NavBar({ currentPage, setCurrentPage, darkMode, invoice, setInvoiceMode }) {
  const { isAuthenticated, isAdmin, logout, currentUser } = useAuth();

  const handleNav = (page, mode = 'create') => {
    if (page === 'form' && mode === 'create' && invoice && setInvoiceMode) {
      invoice.resetInvoice();
      setInvoiceMode('create');
    }
    setCurrentPage(page);
  };

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-white/10 sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-end w-full">


        {/* ── Nav Links ── */}
        {isAuthenticated && (
          <nav className="hidden md:flex items-center gap-8 mr-auto">
            <button
              onClick={() => handleNav('form', 'create')}
              className={`text-sm transition-colors ${currentPage === 'form' ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
            >
              Invoice Generator
            </button>
            <button
              onClick={() => handleNav('history')}
              className={`text-sm transition-colors ${currentPage === 'history' ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
            >
              History
            </button>
            {isAdmin && (
              <button
                onClick={() => handleNav('admin')}
                className={`text-sm transition-colors ${currentPage === 'admin' ? 'text-purple-600 dark:text-purple-400 font-bold' : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'}`}
              >
                Admin Panel
              </button>
            )}
          </nav>
        )}

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-3">
          <button
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
            title="Translate"
            aria-label="Translate"
          >
            <TranslateIcon />
          </button>

          <button
            onClick={darkMode.toggleDarkMode}
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-amber-400 transition-colors"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {darkMode.isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                Welcome, <span className="font-medium text-gray-900 dark:text-white">{currentUser.username}</span>
              </span>
              <button
                onClick={logout}
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors font-medium"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 ml-4">
              <button className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                Help
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
