import React, { useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navbar from './components/navbar/navbar';
import HomePage from './page/homePage/homepage';
import About from './page/about/about';
import Menucard from './page/menucard/menucard';
import Contact from './page/contact/contact';
import Login from './components/auth/login';
import Footer from './components/footer/footer';
import Cart from './page/cart/cart'; 
import Header from './components/header/header'
import ProductDetail from './page/ProductDetail/ProductDetail'; 
import './App.css';
// Contextlarni import qilish
import { CartProvider } from './context/CartContext'; 
import { AuthProvider, useAuth } from './context/AuthContext'; // Auth qo'shildi

// Himoyalangan kontent uchun alohida komponent
const Layout = ({ toggleColorMode, mode }) => {
  const { isAuthenticated } = useAuth();

  // Agar login qilmagan bo'lsa, uni Login sahifasiga majburlab yuboramiz
  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="App">
      <Navbar toggleMode={toggleColorMode} mode={mode} />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menucard" element={<Menucard />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        {/* Login sahifasiga kirmasligi uchun redirect */}
        <Route path="/login" element={<Navigate to="/" />} />
        
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '100px' }}>
            <h1 style={{ fontSize: '3rem', color: '#6366f1' }}>404</h1>
            <h2>KIBER BO'SHLIQ</h2>
            <p>Siz qidirayotgan ma'lumot yo'q qilingan bo'lishi mumkin.</p>
          </div>
        } />
      </Routes>
      
      <Footer />
    </div>
  );
};

function App() {
  const [mode, setMode] = useState(localStorage.getItem('themeMode') || 'dark');

  const toggleColorMode = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('themeMode', newMode);
  };

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      ...(mode === 'dark' ? {
        background: { default: '#0f172a', paper: '#1e293b' },
        primary: { main: '#6366f1' },
      } : {
        background: { default: '#f8fafc', paper: '#ffffff' },
        primary: { main: '#4f46e5' },
      }),
    },
    typography: {
      fontFamily: 'Poppins, Arial, sans-serif',
    },
  }), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider> {/* Butun ilovani Auth bilan o'raymiz */}
        <CartProvider>
          <Layout toggleColorMode={toggleColorMode} mode={mode} />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;