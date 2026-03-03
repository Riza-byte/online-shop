import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Typography, Box, Button, Chip, Rating, CircularProgress, Stack } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { CartContext } from '../../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(""); // Asosiy rasm uchun alohida state
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setActiveImg(data.thumbnail); // Dastlabki rasm
        setLoading(false);
      });
    window.scrollTo(0, 0); // Sahifa ochilganda tepaga chiqish
  }, [id]);

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#0b1120' }}>
      <CircularProgress sx={{ color: '#6366f1' }} />
    </Box>
  );

  return (
    <Box className="detail-wrapper" sx={{ bgcolor: '#0b1120', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)} 
          sx={{ color: '#94a3b8', mb: 4, '&:hover': { color: '#6366f1' } }}
        >
          Orqaga qaytish
        </Button>

        <Grid container spacing={6}>
          {/* Chap tomon: Rasm galereyasi */}
          <Grid item xs={12} md={6}>
            <Box className="detail-img-card">
              <Box className="main-img-container">
                <img src={activeImg} alt={product.title} className="main-product-img" />
              </Box>
              <Stack direction="row" spacing={2} sx={{ mt: 3, overflowX: 'auto', pb: 1, scrollbarWidth: 'none' }}>
                {product.images?.map((img, index) => (
                  <Box 
                    key={index} 
                    className={`thumb-box ${activeImg === img ? 'active' : ''}`}
                    onClick={() => setActiveImg(img)}
                  >
                    <img src={img} alt="gallery" />
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>

          {/* O'ng tomon: Ma'lumotlar */}
          <Grid item xs={12} md={6}>
            <Typography variant="overline" sx={{ color: '#6366f1', fontWeight: 'bold', fontSize: '1rem', letterSpacing: 2 }}>
              {product.brand || 'Premium Brand'}
            </Typography>
            <Typography variant="h3" className="detail-title" sx={{ color: 'white', fontWeight: 'bold', mb: 2 }}>
              {product.title}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Rating value={product.rating} readOnly precision={0.5} sx={{ color: '#fbbf24' }} />
              <Typography sx={{ ml: 1, color: '#94a3b8' }}>({product.rating} ball)</Typography>
            </Box>

            <Typography variant="h2" sx={{ color: '#6366f1', fontWeight: 800, mb: 3 }}>
              ${product.price}
            </Typography>

            <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.8, mb: 4, fontSize: '1.1rem' }}>
              {product.description}
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mb: 5 }}>
              <Chip 
                label={product.stock > 0 ? `Omborda: ${product.stock} ta` : "Tugagan"} 
                color={product.stock > 0 ? "success" : "error"} 
                variant="filled" 
              />
              <Chip label={product.category} sx={{ bgcolor: '#1e293b', color: '#6366f1', fontWeight: 'bold' }} />
            </Stack>

            <Button 
              variant="contained" 
              fullWidth
              size="large"
              startIcon={<ShoppingCartIcon />}
              onClick={() => addToCart(product)}
              sx={{ 
                bgcolor: '#6366f1', 
                py: 2, 
                borderRadius: '12px', 
                fontSize: '1.1rem',
                fontWeight: 'bold',
                '&:hover': { bgcolor: '#4f46e5' }
              }}
            >
              SAVATGA QO'SHISH
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ProductDetail;