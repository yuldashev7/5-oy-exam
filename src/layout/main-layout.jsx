import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import Header from './header/header';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Footer from './footer/footer';
import NotFound from '../pages/not-found';
import { COLOR } from '../config/colors';
import FooterLogo from '../assets/icons/footer-logo';
import InstagramIcon from '../assets/icons/instagram-icon';
import FacebookIcon from '../assets/icons/facebook-icon';
import TwitterIcon from '../assets/icons/twitter-icon';
import PixellabIcon from '../assets/icons/pixellab-icon';

const MainLayout = () => {
  const location = useLocation();
  const hideFooter =
    location.pathname === '/404' || location.pathname === '/not-found';
  return (
    <>
      <Container>
        <Stack
          direction={'column'}
          height={'100vh'}
          justifyContent={'space-between'}
        >
          <Box>
            <header style={{ paddingTop: '50px', paddingBottom: '50px' }}>
              <Header />
            </header>
            <main>
              <Outlet />
            </main>
            <Box sx={{ flex: 1 }}>
              <footer>
                <Footer />
              </footer>
            </Box>
          </Box>
        </Stack>
      </Container>
    </>
  );
};

export default MainLayout;
