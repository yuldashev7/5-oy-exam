import React from 'react';
import { productsData } from '../../data/products-data/products';
import { Box, Button, Grid, Rating, Stack, Typography } from '@mui/material';
import { COLOR } from '../../config/colors';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';
import { Link } from 'react-router-dom';

const Products = () => {
  return (
    <>
      <Box textAlign="center" mt="176px">
        <Typography variant="productTopText">Categories</Typography>
        <Typography variant="productTopTitle" display="block">
          Our Products
        </Typography>
      </Box>

      <Grid container spacing={2} mt="40px">
        {productsData.map((item) => (
          <Grid container size={3} key={item.id}>
            <Stack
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
                <Link to={'/shop'}>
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
            </Stack>
          </Grid>
        ))}
        <Stack mx={'auto'} mt={'122px'} mb={'200px'}>
          <Button variant="defaultBtn">
            <Stack direction={'row'} alignItems={'center'} gap={'15px'}>
              <Typography variant="productBtn">Load More</Typography>
              <BtnRightArrow />
            </Stack>
          </Button>
        </Stack>
      </Grid>
    </>
  );
};

export default Products;
