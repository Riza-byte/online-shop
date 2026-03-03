import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Skeleton, Button } from '@mui/material';
import './about.css';

const About = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  // === BACKEND ULASH (Mock ma'lumotlar) ===
  useEffect(() => {
    // Haqiqiy loyihada buni o'z API-ingdan fetch qilasan
    const fetchAboutData = async () => {
      try {
        setLoading(false);
        setContent({
          title: "NOVA DIGITAL UNIVERSE",
          subtitle: "Dasturchilar va Gamerlar Markazi",
          description: "Biz faqat gadjet sotmaymiz, biz sizning raqamli imkoniyatlaringizni kengaytiramiz. Bizning noutbuklar kod yozishda hacker kabi tez, o'yinlarda esa qahramon kabi yengilmas bo'lishingiz uchun yaratilgan.",
          mainImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000", // Markaziy rasm
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchAboutData();
  }, []);

  if (loading) return <Skeleton variant="rectangular" width="100%" height="100vh" sx={{bgcolor: '#0f172a'}} />;

  return (
    <Box className="about-page">
      {/* 1. Chap tomondagi Hacker Hero (Background orqali) */}
      <div className="hero-side hacker-side"></div>
      
      {/* 2. O'ng tomondagi Gamer Hero (Background orqali) */}

      <Container maxWidth="md" className="about-content">
        <Box sx={{ position: 'relative', zIndex: 10, textAlign: 'center', py: 10 }}>
          
          <Typography variant="h2" className="glitch-text" sx={{ fontWeight: 900, mb: 2 }}>
            {content.title}
          </Typography>

          <Typography variant="h5" sx={{ color: '#6366f1', mb: 4, letterSpacing: 3 }}>
            {content.subtitle}
          </Typography>

            <Box className="xiro">
            <Box className="glass-card">
            <div className="hero-side gamer-side"></div> 
            <Typography variant="body1" sx={{ lineHeight: 2, fontSize: '1.1rem' }}>
              {content.description}
            </Typography>
          </Box>
            </Box>


          <Box sx={{ mt: 6 }}>
            <img 
              src={content.mainImage} 
              alt="Cyber Space" 
              style={{ width: '100%', borderRadius: '20px', boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)' }}
            />
          </Box>

          <Button 
            variant="outlined" 
            sx={{ mt: 5, color: '#6366f1', borderColor: '#6366f1', px: 5, py: 1.5 }}
          >
            Hamjamiyatga qo'shilish
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default About;