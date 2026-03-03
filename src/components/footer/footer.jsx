// import React from 'react';
// import './footer.css';
// import { Box, Typography, Container, Link } from '@mui/material';

// const Footer = () => {
//   return (
//     <Box sx={{ bgcolor: '#f5f5f5', py: 6, mt: 'auto', borderTop: '1px solid #ddd' }}>
//       <Container maxWidth="lg">
//         <Typography variant="h6" align="center" gutterBottom>
//           Gadget Shop
//         </Typography>
//         <Typography variant="subtitle1" align="center" color="text.secondary">
//           Bizning ijtimoiy tarmoqlar: 
//           <Link href="#" sx={{ ml: 1 }}>Telegram</Link> | 
//           <Link href="#" sx={{ ml: 1 }}>Instagram</Link>
//         </Typography>
//         <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
//           {'Copyright © '} {new Date().getFullYear()} Loyiha nomi.
//         </Typography>
//       </Container>
//     </Box>
//   );
// };

// export default Footer;



import React from 'react';
import { Box, Typography, Container, Link, Stack, IconButton, Divider, Grid } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LanguageIcon from '@mui/icons-material/Language';

const Footer = () => {
  return (
    <Box 
      sx={{ 
        bgcolor: '#0f172a', // Navbardagi kabi quyuq rang
        color: '#94a3b8', 
        pt: 8, 
        pb: 4, 
        mt: 'auto',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)' 
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} justifyContent="space-between">
          
          {/* 1. BREND VA LOGO */}
          <Grid item xs={12} md={4}>
            <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: '#6366f1',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 1
                }}
              >
                <LanguageIcon sx={{ color: 'white', fontSize: '1.2rem' }} />
              </Box>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 800, letterSpacing: '0.5px' }}>
                NOVA<span style={{ color: '#6366f1' }}>.</span>
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ lineHeight: 1.8, maxWidth: '300px' }}>
              Eng zamonaviy gadjetlar va texnologiyalar olami. Biz bilan kelajakni bugun his qiling.
            </Typography>
          </Grid>

          {/* 2. TEZKOR LINKLAR */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
              Bo'limlar
            </Typography>
            <Stack spacing={1}>
              {['Home', 'Menucard', 'About', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  href={`/${item.toLowerCase()}`} 
                  underline="none" 
                  sx={{ color: '#94a3b8', '&:hover': { color: '#6366f1' }, fontSize: '0.9rem' }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* 3. IJTIMOIY TARMOQLAR */}
          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
              Bizni kuzating
            </Typography>
            <Stack direction="row" spacing={1}>
              {[
                { icon: <TelegramIcon />, color: '#0088cc' },
                { icon: <InstagramIcon />, color: '#e1306c' },
                { icon: <YouTubeIcon />, color: '#ff0000' }
              ].map((social, index) => (
                <IconButton 
                  key={index}
                  sx={{ 
                    color: '#94a3b8', 
                    bgcolor: 'rgba(255,255,255,0.03)',
                    '&:hover': { color: social.color, bgcolor: 'rgba(255,255,255,0.08)' } 
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 255, 255, 0.05)' }} />

        {/* COPYRIGHT */}
        <Typography variant="body2" align="center" sx={{ color: '#475569' }}>
          © {new Date().getFullYear()} NOVA Digital Shop. Barcha huquqlar himoyalangan.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;