import React, { useContext } from 'react';
import { Container, Typography, Box, Grid, IconButton, Button, Divider, Paper, Stack } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { CartContext } from '../../context/CartContext';
import './cart.css';

const Cart = () => {
  // cartItems emas, aynan sening contextingdagi 'cart' nomini ishlatamiz
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  // Umumiy narxni hisoblash (item.name va item.img sening ma'lumotlaringga moslandi)
  const totalPrice = cart ? cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0) : 0;

  // Savatcha bo'shligini tekshirish
  if (!cart || cart.length === 0) {
    return (
      <Box className="empty-cart">
        <ShoppingBagIcon sx={{ fontSize: 100, color: '#1e293b' }} />
        <Typography variant="h4" sx={{ color: 'white', mt: 2 }}>SAVATCHANGIZ BO'SH</Typography>
        <Typography sx={{ color: '#6366f1', mb: 4 }}>Kiber-bozordan biror narsa tanlang!</Typography>
        <Button variant="outlined" component="a" href="/" sx={{ color: '#00ffff', borderColor: '#00ffff' }}>Do'konga qaytish</Button>
      </Box>
    );
  }

  return (
    <Box className="cart-wrapper">
      <Container maxWidth="lg">
        <Typography variant="h3" className="cart-title">SYSTEM_INVENTORY</Typography>
        
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {/* Mahsulotlar Ro'yxati */}
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              {cart.map((item) => (
                <Paper key={item.id} className="cart-item-card">
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={3} sm={2}>
                      {/* Thumbnail o'rniga sening kodingdagi 'img' ishlatildi */}
                      <img src={item.img || item.image} alt={item.name} className="cart-img" />
                    </Grid>
                    <Grid item xs={5} sm={6}>
                      {/* Title o'rniga sening kodingdagi 'name' ishlatildi */}
                      <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>{item.name}</Typography>
                      <Typography variant="body2" sx={{ color: '#6366f1' }}>${item.price}</Typography>
                    </Grid>
                    <Grid item xs={4} sm={4} className="cart-controls">
                      <Box className="qty-box">
                        <IconButton onClick={() => updateQuantity(item.id, -1)} size="small" sx={{ color: 'white' }}>
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ mx: 2, fontWeight: 'bold', color: 'white' }}>{item.quantity || 1}</Typography>
                        <IconButton onClick={() => updateQuantity(item.id, 1)} size="small" sx={{ color: 'white' }}>
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <IconButton onClick={() => removeFromCart(item.id)} sx={{ color: '#ff00ff', ml: 1 }}>
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Paper>
              ))}
            </Stack>
          </Grid>

          {/* Umumiy Chek (Summary) */}
          <Grid item xs={12} md={4}>
            <Paper className="summary-card">
              <Typography variant="h5" sx={{ color: '#00ffff', mb: 3, fontWeight: 'bold' }}>TOTAL_REPORT</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography sx={{ color: '#94a3b8' }}>Mahsulotlar:</Typography>
                <Typography sx={{ color: 'white' }}>{cart.length} ta</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography sx={{ color: '#94a3b8' }}>Yetkazib berish:</Typography>
                <Typography sx={{ color: '#00ff00' }}>BEPUL</Typography>
              </Box>
              <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography variant="h5" sx={{ color: 'white' }}>JAMI:</Typography>
                <Typography variant="h5" sx={{ color: '#6366f1', fontWeight: 800 }}>${totalPrice.toFixed(2)}</Typography>
              </Box>
              <Button fullWidth className="checkout-btn"> BUYURTMA BERISH (CONFIRM) </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Cart;