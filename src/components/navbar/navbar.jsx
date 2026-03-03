import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Stack, Container, Badge, IconButton, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LanguageIcon from '@mui/icons-material/Language';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { CartContext } from '../../context/CartContext';

const Navbar = ({ toggleMode, mode }) => {
  const { cart, wishlist } = useContext(CartContext);

  // Xavfsizlik uchun default qiymatlar
  const cartCount = cart?.length || 0;
  const wishlistCount = wishlist?.length || 0;

  return (
    <AppBar 
      position="sticky" 
      elevation={0} 
      sx={{ 
        backgroundColor: mode === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)', 
        backdropFilter: 'blur(10px)', 
        borderBottom: `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
        zIndex: 1100 
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          
          {/* LOGO */}
          <Stack 
            component={Link} to="/" direction="row" alignItems="center" 
            sx={{ textDecoration: 'none', color: mode === 'dark' ? 'white' : '#1e293b' }}
          >
            <Box
              sx={{
                width: 40, height: 40,
                bgcolor: '#6366f1',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 1.5,
                boxShadow: '0 0 15px rgba(99, 102, 241, 0.5)'
              }}
            >
              <LanguageIcon sx={{ color: 'white' }} />
            </Box>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 800, 
                letterSpacing: '-1px',
                color: mode === 'dark' ? 'white' : '#1e293b',
                display: { xs: 'none', sm: 'block' }
              }}
            >
              NOVA<span style={{ color: '#6366f1' }}>.</span>
            </Typography>
          </Stack>

          {/* NAVIGATION LINKS */}
          <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {['Home', 'Menucard', 'About', 'Contact'].map((item) => (
              <Button 
                key={item}
                component={Link} 
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                sx={{ 
                  color: mode === 'dark' ? '#94a3b8' : '#64748b', 
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  '&:hover': { color: '#6366f1', bgcolor: 'transparent' }
                }}
              >
                {item}
              </Button>
            ))}
          </Stack>

          {/* RIGHT SIDE */}
          <Stack direction="row" spacing={1} alignItems="center">
            
            {/* DARK/LIGHT MODE TOGGLE */}
            <IconButton onClick={toggleMode} sx={{ color: mode === 'dark' ? '#fbbf24' : '#1e293b' }}>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {/* WISHLIST BUTTON */}
            <IconButton 
              component={Link} 
              to="/wishlist" 
              sx={{ color: mode === 'dark' ? 'white' : '#1e293b' }}
            >
              <Badge badgeContent={wishlistCount} color="primary">
                <FavoriteBorderIcon />
              </Badge>
            </IconButton>

            {/* CART BUTTON */}
            <IconButton 
              component={Link} 
              to="/cart" 
              sx={{ 
                color: mode === 'dark' ? 'white' : '#1e293b', 
                '&:hover': { color: '#6366f1' } 
              }}
            >
              <Badge 
                badgeContent={cartCount} 
                color="error" 
                sx={{ '& .MuiBadge-badge': { fontSize: '0.7rem' } }}
              >
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            <Button 
              variant="contained" 
              component={Link} 
              to="/login"
              sx={{ 
                borderRadius: '8px', 
                display: { xs: 'none', sm: 'flex' },
                bgcolor: '#6366f1',
                textTransform: 'none',
                fontWeight: 'bold',
                '&:hover': { bgcolor: '#4f46e5' }
              }}
            >
              Kirish
            </Button>
          </Stack>

        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;