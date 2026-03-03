import React, { useContext } from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import { CartContext } from '../../context/CartContext';
import ProductCard from '../menucard/ProductCard'; // O'zingni Card komponenting

const Wishlist = () => {
  const { wishlist } = useContext(CartContext);

  return (
    <Box sx={{ bgcolor: '#0f172a', py: 10, minHeight: '100vh', color: 'white' }}>
      <Container>
        <Typography variant="h3" sx={{ mb: 5, fontWeight: 800 }}>
          Sevimli <span style={{ color: '#6366f1' }}>Gadjetlar</span>
        </Typography>
        
        {wishlist.length === 0 ? (
          <Typography variant="h5" sx={{ color: '#94a3b8' }}>Hozircha sevimlilar bo'sh...</Typography>
        ) : (
          <Grid container spacing={4}>
            {wishlist.map((item) => (
              <Grid item key={item.id} xs={12} sm={6} md={4}>
                <ProductCard product={item} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Wishlist;