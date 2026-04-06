import React, { createContext, useContext, useState, useEffect } from 'react';

interface Address {
  id: string;
  label: string;
  fullAddress: string;
}

interface User {
  username: string;
  name: string;
  role: 'admin' | 'user';
  phone?: string;
  email?: string;
  addresses: Address[];
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  signup: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  isAuthReady: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    const savedUser = localStorage.getItem('qa_shop_user');
    const savedTheme = localStorage.getItem('qa_shop_theme') as 'dark' | 'light';
    const savedLang = localStorage.getItem('qa_shop_lang') as 'en' | 'hi';

    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed && !parsed.addresses) parsed.addresses = [];
      setUser(parsed);
    }
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLanguage(savedLang);
    setIsAuthReady(true);
  }, []);

  // Session Timeout Logic
  useEffect(() => {
    if (!user) return;

    let timeout: NodeJS.Timeout;
    const resetTimeout = () => {
      if (timeout) clearTimeout(timeout);
      // Session timeout: 5 minutes of inactivity
      timeout = setTimeout(() => {
        logout();
        alert('Session timed out due to inactivity.');
      }, 5 * 60 * 1000);
    };

    window.addEventListener('mousemove', resetTimeout);
    window.addEventListener('keydown', resetTimeout);
    resetTimeout();

    return () => {
      window.removeEventListener('mousemove', resetTimeout);
      window.removeEventListener('keydown', resetTimeout);
      if (timeout) clearTimeout(timeout);
    };
  }, [user]);

  const login = async (username: string, password: string) => {
    if (username === '' || password === '') return false;

    let newUser: User | null = null;
    if (username === 'admin' && password === 'admin123') {
      newUser = { username: 'admin', name: 'Administrator', role: 'admin', addresses: [] };
    } else if (username === 'user' && password === 'user123') {
      newUser = { username: 'user', name: 'Test User', role: 'user', addresses: [{ id: '1', label: 'Home', fullAddress: '123 Main St, City' }] };
    }

    if (newUser) {
      setUser(newUser);
      localStorage.setItem('qa_shop_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const signup = async (username: string, password: string) => {
    const newUser: User = { username, name: username, role: 'user', addresses: [] };
    setUser(newUser);
    localStorage.setItem('qa_shop_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('qa_shop_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem('qa_shop_user', JSON.stringify(updatedUser));
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddress = { ...address, id: Math.random().toString(36).substring(7) };
    const updatedUser = { ...user, addresses: [...user.addresses, newAddress] };
    setUser(updatedUser);
    localStorage.setItem('qa_shop_user', JSON.stringify(updatedUser));
  };

  const removeAddress = (id: string) => {
    if (!user) return;
    const updatedUser = { ...user, addresses: user.addresses.filter(a => a.id !== id) };
    setUser(updatedUser);
    localStorage.setItem('qa_shop_user', JSON.stringify(updatedUser));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('qa_shop_theme', newTheme);
  };

  const handleSetLanguage = (lang: 'en' | 'hi') => {
    setLanguage(lang);
    localStorage.setItem('qa_shop_lang', lang);
  };

  return (
    <AuthContext.Provider value={{ 
      user, login, signup, logout, updateProfile, addAddress, removeAddress, 
      isAuthReady, theme, toggleTheme, language, setLanguage: handleSetLanguage 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
