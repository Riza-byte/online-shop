import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Login funksiyasi endi email va parolni tekshiradi
  const login = (email, password) => {
    // Sen aytgan ma'lumotlar:
    // Email: kira7@mail.com
    // Parol: le_kira2010
    if (email === 'kira7@mail.com' && password === 'le_kira2010') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);