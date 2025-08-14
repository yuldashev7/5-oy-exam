import React from 'react';
import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import { hero_data } from '../../data/hero-data/hero-data';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';
const Hero = () => {
  return (
    <>
      <Stack justifyContent={'center'}>
        {hero_data.map((item) => (
          <Stack
            key={item.id}
            sx={{
              backgroundImage: `url(${item.img})`,
              backgroundSize: 'contain',
              width: '1200px',
              margin: '0 auto',
              height: '600px',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <Box width={'430px'} mt={'140px'} ml={'100px'}>
              <Typography variant="thirdFontText" mb={'8px'}>
                {item.title}
              </Typography>
              <Typography variant="hero_text" mb={'23px'} display={'block'}>
                {item.text}
              </Typography>
              <Button variant="defaultBtn2">
                <Stack direction={'row'} alignItems={'center'} gap={'15px'}>
                  <Typography variant="defaultBtn">Explore Now</Typography>
                  <BtnRightArrow />
                </Stack>
              </Button>
            </Box>
          </Stack>
        ))}
      </Stack>
    </>
  );
};

export default Hero;
