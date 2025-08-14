import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import bgImg from '../assets/img/not_fount_img.png';
import { COLOR } from '../config/colors';
import NotFoundImg from '../assets/icons/not-found';
import BtnRightArrow from '../assets/icons/btn-right-arrow';
import { Link } from 'react-router-dom';
const NotFound = () => {
  return (
    <>
      <Container maxWidth={'lg'} disableGutters>
        <Stack
          sx={{
            backgroundImage: `url(${bgImg})`,
            width: '100%',
            height: '550px',
            backgroundSize: 'cover',
            position: 'relative',
          }}
        >
          <Box
            width={'533px'}
            position={'absolute'}
            right={'50px'}
            top={'65px'}
          >
            <NotFoundImg />
            <Typography variant="not_found_text">Page not found</Typography>
            <Typography variant="not_found_des" display={'block'} mb={'10px'}>
              The page you are looking for doesn't exist or has been moved
            </Typography>
            <Link to={'/'}>
              <Button variant="defaultBtn">
                <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
                  <Typography variant="not_found_btn_text">
                    Go to Homepage
                  </Typography>
                  <BtnRightArrow />
                </Stack>
              </Button>
            </Link>
          </Box>
        </Stack>
      </Container>
    </>
  );
};

export default NotFound;
