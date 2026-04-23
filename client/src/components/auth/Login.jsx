import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { LogoIcon } from '@/components/ui/icons';

export default function Login({ onNavigate }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError(true);
    } else {
      setError(false);
      // Navigate to form after successful login
      onNavigate('form');
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-xl shadow-lg p-8 transition-colors duration-200">
        <div className="flex flex-col items-center mb-8">
          {/* <div className="mb-4">
            <LogoIcon className="w-12 h-12" />
          </div> */}
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Welcome Back</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Sign in to securely access your invoices.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              Invalid username or password. Please try again.
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError(false);
              }}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
              placeholder="username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 rounded-md transition-colors mt-2"
          >
            Sign In
          </button>
        </form>

        {/* <div className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
          <p>Hint: Use admin/password or user/password</p>
        </div> */}
      </div>
    </div>
  );
}
