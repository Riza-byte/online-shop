import React, { useState, useEffect, useContext } from 'react';
import { 
  Container, Typography, Grid, CardContent, CardMedia, 
  Button, Box, Chip, Skeleton, CardActions, styled, Card,
  TextField, MenuItem, Select, FormControl, InputLabel, InputAdornment, IconButton
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './menucard.css';

const StyledCard = styled(Card)(() => ({
  maxWidth: 345,
  borderRadius: 20,
  backgroundColor: '#1e293b',
  color: 'white',
  transition: 'all 0.3s ease-in-out',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  position: 'relative', // Yurakcha tugmasi uchun
  '&:hover': {
    transform: 'translateY(-12px)',
    boxShadow: '0 20px 30px rgba(0,0,0,0.5)',
    border: '1px solid #6366f1',
  },
}));

const Menucard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');
  
  // Context'dan kerakli narsalarni olamiz
  const { addToCart, wishlist, toggleWishlist } = useContext(CartContext);

  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products/category/laptops');
        const data = await response.json();
        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        console.error("Noutbuklarni yuklashda xato:", error);
        setLoading(false);
      }
    };
    fetchLaptops();
  }, []);

  const filteredProducts = products
    .filter(product => 
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <Box sx={{ bgcolor: '#0f172a', py: 10, minHeight: '100vh' }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <LaptopMacIcon sx={{ color: '#6366f1', fontSize: 40, mb: 2 }} />
          <Typography variant="h3" sx={{ fontWeight: 800, color: 'white' }}>
            Cyber <span style={{ color: '#6366f1' }}>Inventory</span>
          </Typography>
        </Box>

        {/* === SEARCH & FILTER PANEL === */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Noutbuk modelini kiriting..."
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#6366f1' }} />
                  </InputAdornment>
                ),
                sx: { 
                  color: 'white', 
                  bgcolor: '#1e293b', 
                  borderRadius: 4,
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(99, 102, 241, 0.3)' }
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: '#94a3b8' }}>Saralash</InputLabel>
              <Select
                value={sortBy}
                label="Saralash"
                onChange={(e) => setSortBy(e.target.value)}
                sx={{ 
                  color: 'white', 
                  bgcolor: '#1e293b', 
                  borderRadius: 4,
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(99, 102, 241, 0.3)' }
                }}
              >
                <MenuItem value="">Asli holicha</MenuItem>
                <MenuItem value="low">Narx: Arzonroq</MenuItem>
                <MenuItem value="high">Narx: Qimmatroq</MenuItem>
                <MenuItem value="rating">Reyting: Yuqori</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* === PRODUCTS GRID === */}
        <Grid container spacing={4}>
          {loading ? (
            Array.from(new Array(6)).map((_, index) => (
              <Grid item key={index} xs={12} sm={6} md={4}>
                <Skeleton variant="rectangular" height={400} sx={{ bgcolor: '#1e293b', borderRadius: 5 }} />
              </Grid>
            ))
          ) : (
            filteredProducts.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={4}>
                <StyledCard elevation={0}>
                  {/* WISHLIST BUTTON (Yurakcha) */}
                  <IconButton 
                    onClick={() => toggleWishlist(product)}
                    sx={{ 
                      position: 'absolute', 
                      top: 20, 
                      right: 20, 
                      zIndex: 2,
                      bgcolor: 'rgba(15, 23, 42, 0.6)',
                      backdropFilter: 'blur(4px)',
                      '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.8)' }
                    }}
                  >
                    {wishlist.find(item => item.id === product.id) ? (
                      <FavoriteIcon sx={{ color: '#ff1744' }} />
                    ) : (
                      <FavoriteBorderIcon sx={{ color: 'white' }} />
                    )}
                  </IconButton>

                  <Box sx={{ p: 2, position: 'relative', bgcolor: 'white', m: 1, borderRadius: 4 }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.thumbnail}
                      alt={product.title}
                      sx={{ objectFit: 'contain' }}
                    />
                    <Chip 
                      label={`Rating: ${product.rating}`} 
                      size="small" 
                      sx={{ position: 'absolute', bottom: 10, right: 10, bgcolor: '#6366f1', color: 'white' }}
                    />
                  </Box>

                  <CardContent>
                    <Typography gutterBottom variant="h5" sx={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2, height: 45, overflow: 'hidden' }}>
                      {product.description}
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#6366f1', fontWeight: 800 }}>
                      ${product.price}
                    </Typography>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
                    {/* BATAFSIL TUGMASI */}
                    <Button 
                      component={Link}
                      to={`/product/${product.id}`}
                      variant="outlined"
                      fullWidth
                      startIcon={<VisibilityIcon />}
                      sx={{ 
                        borderRadius: 3, 
                        borderColor: '#6366f1', 
                        color: 'white',
                        textTransform: 'none',
                        '&:hover': { borderColor: '#4f46e5', bgcolor: 'rgba(99, 102, 241, 0.1)' }
                      }}
                    >
                      Batafsil
                    </Button>

                    {/* SAVATGA QO'SHISH TUGMASI */}
                    <Button 
                      fullWidth 
                      variant="contained" 
                      onClick={() => addToCart(product)}
                      startIcon={<ShoppingCartIcon />}
                      sx={{ 
                        borderRadius: 3, 
                        bgcolor: '#6366f1',
                        textTransform: 'none',
                        fontWeight: 'bold',
                        '&:hover': { bgcolor: '#4f46e5' }
                      }}
                    >
                      Savatga
                    </Button>
                  </CardActions>
                </StyledCard>
              </Grid>
            ))
          )}
        </Grid>

        {!loading && filteredProducts.length === 0 && (
          <Box sx={{ textAlign: 'center', mt: 10 }}>
            <Typography variant="h5" sx={{ color: '#94a3b8' }}>
              Bunday noutbuk topilmadi... 🛸
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Menucard;








