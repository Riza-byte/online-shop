import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, TextField, Button, Stack, Card } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import './contact.css';

const Contact = () => {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    // Backenddan kelayotgan ma'lumotlar simulatsiyasi
    setInfo({
      title: "CONTACT THE GUILD",
      description: "Savollaringiz bormi yoki kiber-sarguzashtga tayyormisiz? Bizning jamoamiz sizga yordam berishga tayyor!",
      phone: "+998 90 764 44 02",
      email: "nova.guild@gmail.com",
      characterImg: "https://wallpapers.com/images/hd/dark-purple-anime-character-gazing-upward-xlfizrrynij1lb73.jpg" 
    });
  }, []);

  if (!info) return null;

  return (
    <Box className="contact-section">
      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          
          {/* 1. Chap tomon: Kontakt Formasi */}
          <Grid item xs={12} md={6}>
            <Card className="anime-card">
              <Typography variant="h4" className="neon-text" sx={{ mb: 2, fontWeight: 900 }}>
                {info.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 4, color: '#94a3b8' }}>
                {info.description}
              </Typography>

              <Stack spacing={3}>
                <TextField 
                  fullWidth label="Kiber-ismingiz" 
                  variant="outlined" className="anime-input"
                  InputLabelProps={{ style: { color: '#6366f1' } }}
                />
                <TextField 
                  fullWidth label="Elektron pochta" 
                  variant="outlined" className="anime-input"
                  InputLabelProps={{ style: { color: '#6366f1' } }}
                />
                <TextField 
                  fullWidth label="Xabaringiz" 
                  multiline rows={4} variant="outlined" className="anime-input"
                  InputLabelProps={{ style: { color: '#6366f1' } }}
                />
                <Button 
                  variant="contained" 
                  endIcon={<SendIcon />}
                  className="send-btn"
                >
                  Xabarni yuborish
                </Button>
              </Stack>
            </Card>
          </Grid>

          {/* 2. O'ng tomon: Rasm va Info-box (Yonma-yon turadigan qism) */}
          <Grid item xs={12} md={6}>
            <Box className="character-container">
              {/* Rasm endi max-width orqali jilovlangan */}
              <img 
                src={info.characterImg} 
                alt="Anime Character" 
                className="floating-anime" 
              />
              
              {/* Kontakt qutisi rasmning yonida turadi (Desktopda) */}
              <Box className="info-box">
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                  Aloqa:
                </Typography>
                <Typography sx={{ color: '#00ffff', mb: 0.5 }}>
                  {info.phone}
                </Typography>
                <Typography sx={{ color: '#ff00ff', mb: 2 }}>
                  {info.email}
                </Typography>
                
                <Stack direction="row" spacing={2}>
                  <IconButton className="social-icon"><TelegramIcon /></IconButton>
                  <IconButton className="social-icon"><InstagramIcon /></IconButton>
                </Stack>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

// IconButton yordamchi komponenti
const IconButton = ({ children, className }) => (
  <Box className={className} sx={{ cursor: 'pointer', color: 'white' }}>{children}</Box>
);

export default Contact;