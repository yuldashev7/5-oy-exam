import React from 'react';
import { productsData } from '../../data/products-data/products';
import { Box, Button, Grid, Rating, Stack, Typography } from '@mui/material';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';
import { COLOR } from '../../config/colors';
import { offerData } from '../../data/offer-data/offer';

const Offer = () => {
  return (
    <Stack bgcolor={COLOR.primary} py={'150px'} px={'100px'} mt={'-58px'}>
      <Typography variant="offerDes">Offer</Typography>
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Typography variant="offerTitle">We Offer Organic For You</Typography>
        <Button variant="defaultBtn2" style={{ width: '240px' }}>
          <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
            <Typography variant="offerBtn">View All Product</Typography>
            <BtnRightArrow />
          </Stack>
        </Button>
      </Stack>
      <Grid container spacing={2} mt="40px">
        {offerData.map((item) => (
          <Grid container size={3} key={item.id}>
            <Grid
              size={2}
              width="200px"
              bgcolor="#f9f8f8"
              borderRadius="30px"
              pt="50px"
              pb={'17px'}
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
                <img
                  src={item.img}
                  alt=""
                  style={{ maxWidth: '100%', marginBottom: '20px' }}
                />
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
                  width={'220px'}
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
    </Stack>
  );
};

export default Offer;
