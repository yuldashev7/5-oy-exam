import { Box, Button, Grid, Rating, Stack, Typography } from '@mui/material';
import React from 'react';
import shop_img from '../assets/img/shop_img.png';
import { shopData } from '../data/shop-data/shop-data';
import { COLOR } from '../config/colors';
import { Link } from 'react-router-dom';

const Shop = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${shop_img})`,
          width: '1200px',
          height: '400px',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          margin: '0 auto',
        }}
      ></Stack>

      <Grid container spacing={2} mb={'140px'}>
        {shopData.map((item) => (
          <Grid container size={3} key={item.id}>
            <Grid
              size={2}
              width="200px"
              bgcolor="#f9f8f8"
              borderRadius="30px"
              pt="20px"
              height="483px"
              position="relative"
              sx={{ width: '100%' }}
            >
              <Typography
                variant="posText"
                width="96px"
                position="absolute"
                top="15px"
                left="20px"
              >
                {item.posText}
              </Typography>

              <Box textAlign="center">
                <Link to={`/shop-single/${item.id}`}>
                  <img src={item.img} alt="" style={{ maxWidth: '100%' }} />
                </Link>
              </Box>
              <Box position={'absolute'} bottom={'17px'}>
                <Typography variant="cardTitle" ml={'15px'}>
                  {item.title}
                </Typography>
                <Stack
                  ml={'15px'}
                  direction={'row'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                  borderTop={`1px solid ${COLOR.gray}`}
                  width={'250px'}
                >
                  <Box>
                    <Typography variant="oldPrice" mr={'8px'}>
                      {item.oldPrice}
                    </Typography>

                    <Typography variant="price">{item.price}</Typography>
                  </Box>
                  <Rating
                    size="small"
                    name="half-rating"
                    defaultValue={5}
                    precision={0.5}
                  />
                </Stack>
              </Box>
            </Grid>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Shop;
