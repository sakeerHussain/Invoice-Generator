import { createContext, useState, useEffect, useCallback } from 'react';

// Default dummy database
const initialUsers = [
  { id: 'u1', username: 'admin', password: 'password', role: 'admin' },
  { id: 'u2', username: 'user', password: 'password', role: 'user' }
];

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize from LocalStorage
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('invoice_users_db');
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        setUsers(initialUsers);
        localStorage.setItem('invoice_users_db', JSON.stringify(initialUsers));
      }

      const activeSession = localStorage.getItem('invoice_active_session');
      if (activeSession) {
        setCurrentUser(JSON.parse(activeSession));
      }
    } catch (error) {
      console.error('Failed to parse auth data:', error);
      setUsers(initialUsers);
    } finally {
      setIsInitializing(false);
    }
  }, []);

  // Sync users to LocalStorage whenever they change
  useEffect(() => {
    if (!isInitializing) {
      localStorage.setItem('invoice_users_db', JSON.stringify(users));
    }
  }, [users, isInitializing]);

  // Auth Methods
  const login = useCallback((username, password) => {
    const user = users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
    );
    if (user) {
      // Strip password for active session tracking
      const safeUser = { id: user.id, username: user.username, role: user.role };
      setCurrentUser(safeUser);
      localStorage.setItem('invoice_active_session', JSON.stringify(safeUser));
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('invoice_active_session');
  }, []);

  // Admin Methods
  const createUser = useCallback((username, password, role) => {
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      throw new Error('Username already exists');
    }
    const newUser = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      username,
      password,
      role
    };
    setUsers((prev) => [...prev, newUser]);
  }, [users]);

  const deleteUser = useCallback((id) => {
    setUsers((prev) => {
      const targetUser = prev.find(u => u.id === id);
      if (targetUser?.username === 'admin') {
        throw new Error('Cannot delete the root admin account.');
      }
      return prev.filter((u) => u.id !== id);
    });
  }, []);

  const value = {
    users,
    currentUser,
    isInitializing,
    login,
    logout,
    createUser,
    deleteUser,
    isAdmin: currentUser?.role === 'admin',
    isAuthenticated: !!currentUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
