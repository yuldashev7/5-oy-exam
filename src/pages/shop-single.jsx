import { Box, Button, Grid, Rating, Stack, Typography } from '@mui/material';
import React from 'react';
import bgImg from '../assets/img/shop-single-img.png';
import { shopData } from '../data/shop-data/shop-data';
import { Link, useParams } from 'react-router-dom';
import { shopSingleData } from '../data/shop-single/shop-single';
import BtnRightArrow from '../assets/icons/btn-right-arrow';
import { COLOR } from '../config/colors';

const ShopSingle = () => {
  const { id } = useParams();
  const product = [...shopData].find((item) => item.id === Number(id));
  console.log(product);

  return (
    <>
      <Stack
        position={'relative'}
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: 'contain',
          width: '1200px',
          height: '450px',
          margin: '0 auto',
        }}
      >
        <Typography variant="shopSingleTitle">Shop Single</Typography>
      </Stack>
      <Stack
        mt={'114px'}
        mb={'72px'}
        px={'80px'}
        direction={'row'}
        gap={'88px'}
      >
        <Box
          sx={{
            bgcolor: '#F9F8F8',
            width: '400px',
            position: 'relative',
            borderRadius: '20px',
          }}
        >
          <Typography variant="single_card_pos">Millets</Typography>
          <img style={{ width: '400px' }} src={product.img} alt="" />
        </Box>
        <Box>
          {shopSingleData.map((item) => (
            <Box key={item.id}>
              <Typography variant="singleTitle">{item.title}</Typography>
              <Rating
                size="small"
                name="half-rating"
                defaultValue={5}
                precision={0.5}
              />
              <Stack
                direction={'row'}
                gap={'9px'}
                alignItems={'center'}
                mb={'27px'}
              >
                <Typography variant="oldPrice">{product.oldPrice}</Typography>
                <Typography variant="price">{product.price}</Typography>
              </Stack>
              <Box width={'580px'}>
                <Typography variant="text">{item.text}</Typography>
              </Box>
              <Stack
                mt={'35px'}
                direction={'row'}
                alignItems={'center'}
                gap={'22px'}
              >
                <Box>
                  <Typography variant="singleQuantity">
                    {item.quantity}
                  </Typography>
                </Box>
                <Stack direction={'row'} gap={'20px'}>
                  <Button variant="borderBtn">
                    <Typography variant="singleQuantity" pl={'25px'}>
                      1
                    </Typography>
                  </Button>
                  <Button variant="defaultBtn">
                    <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
                      <Typography variant="singleBtnText">
                        Add To Cart
                      </Typography>
                      <BtnRightArrow />
                    </Stack>
                  </Button>
                </Stack>
              </Stack>
            </Box>
          ))}
        </Box>
      </Stack>
      <Stack>
        <Stack direction={'row'} gap={'20px'} mt={'90px'} m={'0 auto'}>
          <Button variant="defaultBtn">
            <Typography variant="singleBtnText2">
              Product Description
            </Typography>
          </Button>
          <Button
            variant="singleBottomBtn"
            sx={{
              bgcolor: '#eff6f1',
              borderRadius: '16px',
              pb: '12px',
              pt: '12px',
              pl: '20px',
              pr: '20px',
              width: '200px',
            }}
          >
            <Typography variant="singleBottomBtnText">
              Additional Info
            </Typography>
          </Button>
        </Stack>
        <Typography
          variant="text"
          width={'1000px'}
          textAlign={'center'}
          margin={'0 auto'}
          pt={'27px'}
          mb={'140px'}
        >
          Welcome to the world of natural and organic. Here you can discover the
          bounty of nature. We have grown on the principles of health, ecology,
          and care. We aim to give our customers a healthy chemical-free meal
          for perfect nutrition. It offers about 8–10% carbs. Simple sugars —
          such as glucose and fructose — make up 70% and 80% of the carbs in
          raw.
        </Typography>
      </Stack>
      <Stack>
        <Typography variant="relatedTitle">Related Products</Typography>

        <Grid container spacing={2} mb={'140px'}>
          {shopData.slice(0, 4).map((item) => (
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
      </Stack>
    </>
  );
};

export default ShopSingle;
