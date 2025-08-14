import React from 'react';
import { heroBottomData } from '../../data/hero-data/hero-bottom-data';
import { Box, Grid, Stack, Typography } from '@mui/material';

const HeroBottom = () => {
  return (
    <>
      <Stack
        direction={'row'}
        alignItems={'center'}
        gap={'30px'}
        justifyContent={'center'}
      >
        {heroBottomData.map((item) => (
          <Stack
            key={item.id}
            sx={{
              backgroundImage: `url(${item.img})`,
              backgroundRepeat: 'no-repeat',
              width: '550px',
              backgroundSize: 'contain',
              height: '367px',
            }}
          >
            <Typography
              variant="hero_bottom_title"
              width={'277px'}
              mt={'65px'}
              ml={'35px'}
              sx={{
                color: item.titleColor,
              }}
            >
              {item.title}
            </Typography>
            <Typography
              variant="hero_bottom_text"
              width={'260px'}
              ml={'25px'}
              sx={{
                color: item.textColor,
              }}
            >
              {item.text}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </>
  );
};

export default HeroBottom;
