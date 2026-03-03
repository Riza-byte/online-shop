import React, { useState, useEffect, useContext } from 'react';
import { 
  Container, Typography, Grid, Card, CardContent, 
  CardMedia, Button, Box, Chip, TextField, InputAdornment, CircularProgress, IconButton 
} from '@mui/material';
import { useNavigate } from 'react-router-dom'; // Yo'naltirish uchun
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { CartContext } from '../../context/CartContext'; 
import axios from 'axios'; 

const HomePage = () => {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate(); // Hookni chaqiramiz

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/products?limit=12');
        setProducts(response.data.products);
        setLoading(false);
      } catch (error) {
        console.error("Ma'lumot olishda xato:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ bgcolor: '#0b1120', minHeight: '100vh', color: 'white', pb: 8 }}>
      <Container maxWidth="xl">
        
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <TextField
            variant="outlined"
            placeholder="Mahsulotlarni qidirish..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              width: { xs: '100%', sm: '60%', md: '40%' },
              bgcolor: '#1e293b77',
              borderRadius: '8px',
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': { borderColor: '#1e293b' },
                '&:hover fieldset': { borderColor: '#6366f1' },
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#94a3b8' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress sx={{ color: '#6366f1' }} />
          </Box>
        ) : (
          <Grid container spacing={2}> {/* Spacing kamaytirildi */}
            {filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Card 
                  sx={{ 
                    height: '100%',
                    bgcolor: '#1e293b', 
                    borderRadius: '16px', // Biroz kichraytirildi
                    display: 'flex',
                    flexDirection: 'column',
                    p: 1.5, // Padding kamaytirildi
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    transition: '0.3s',
                    border: '1px solid #334155',
                    '&:hover': { 
                      transform: 'translateY(-5px)',
                      borderColor: '#6366f1',
                    }
                  }}
                >
                  <Box sx={{ 
                    position: 'relative', 
                    bgcolor: 'white', 
                    borderRadius: '12px', 
                    height: '160px', // Rasm balandligi kamaytirildi
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    <CardMedia
                      component="img"
                      image={product.thumbnail}
                      alt={product.title}
                      sx={{ width: 'auto', height: '90%', objectFit: 'contain' }}
                    />
                    <IconButton 
                      size="small"
                      sx={{ position: 'absolute', top: 5, right: 5, bgcolor: '#00000044', '&:hover': { bgcolor: '#6366f1' } }}
                    >
                      <FavoriteBorderIcon fontSize="small" sx={{ color: 'white' }} />
                    </IconButton>
                  </Box>

                  <CardContent sx={{ px: 0.5, pt: 1.5, pb: 0, flexGrow: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'white', mb: 0.5, lineHeight: 1.2, height: '40px', overflow: 'hidden' }}>
                      {product.title}
                    </Typography>
                    
                    <Typography variant="h6" fontWeight="bold" sx={{ color: '#818cf8', mb: 1.5 }}>
                      ${product.price}
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Button
                        variant="outlined"
                        fullWidth
                        size="small"
                        onClick={() => navigate(`/product/${product.id}`)} // Batafsilga yo'naltirish
                        sx={{ 
                          color: 'white', borderColor: '#334155', borderRadius: '8px', textTransform: 'none',
                          '&:hover': { borderColor: '#6366f1' }
                        }}
                      >
                        <VisibilityIcon sx={{ fontSize: 18, mr: 1 }} /> Batafsil
                      </Button>
                      <Button
                        variant="contained"
                        fullWidth
                        size="small"
                        onClick={() => addToCart(product)}
                        sx={{ 
                          bgcolor: '#6366f1', borderRadius: '8px', textTransform: 'none',
                          '&:hover': { bgcolor: '#4f46e5' }
                        }}
                      >
                        <ShoppingCartIcon sx={{ fontSize: 18, mr: 1 }} /> Savatga
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default HomePage;