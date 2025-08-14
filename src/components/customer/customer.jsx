import React from 'react';
import { customerData } from '../../data/customer-data/customer-data';
import { Box, Rating, Stack, Typography } from '@mui/material';
import { COLOR } from '../../config/colors';
import Dots from '../../assets/icons/dots';

const Customer = () => {
  return (
    <>
      <Stack>
        {customerData.map((item) => (
          <Stack
            key={item.id}
            style={{
              backgroundImage: `url(${item.bgImg})`,
              width: '1200px',
              margin: '0 auto',
              backgroundSize: 'contain',
              height: '850px',
              backgroundRepeat: 'no-repeat',
              paddingTop: '30px',
              paddingBottom: '164px',
              marginTop: '-60px',
            }}
          >
            <Box textAlign={'center'}>
              <Typography variant="customer_des">{item.des}</Typography>
              <Typography variant="title" display={'block'}>
                {item.title}
              </Typography>
            </Box>
            <Stack>
              <Box textAlign={'center'} mt={'40px'}>
                <img style={{ width: '115px' }} src={item.img} alt="img" />
              </Box>
              <Box
                textAlign={'center'}
                mt={'20px'}
                borderBottom={`1px solid ${COLOR.gray}`}
                width={'800px'}
                pb={'40px'}
                mx={'auto'}
              >
                <Rating name="half-rating" defaultValue={5} precision={0.5} />
                <Typography
                  variant="customer_text"
                  display={'block'}
                  mx={'auto'}
                  mt={'25px'}
                >
                  {item.text}
                </Typography>
                <Typography variant="customer_name">{item.name}</Typography>
                <Typography variant="customer_job" display={'block'}>
                  {item.job}
                </Typography>
                <Dots />
              </Box>
            </Stack>
            <Stack
              direction={'row'}
              gap={'30px'}
              justifyContent={'center'}
              mt={'20px'}
            >
              <Stack
                padding={'2px'}
                style={{
                  border: `4px solid ${COLOR.secondary}`,
                  borderRadius: '100%',
                  width: '198px',
                }}
              >
                <Box
                  bgcolor={' #f1f1f1'}
                  borderRadius={'100%'}
                  width={'185px'}
                  py={'46px'}
                  textAlign={'center'}
                >
                  <Typography variant="roundText">100%</Typography>
                  <Typography variant="roundDes" display={'block'}>
                    Organic
                  </Typography>
                </Box>
              </Stack>
              <Stack
                padding={'2px'}
                style={{
                  border: `4px solid ${COLOR.secondary}`,
                  borderRadius: '100%',
                  width: '198px',
                }}
              >
                <Box
                  bgcolor={' #f1f1f1'}
                  borderRadius={'100%'}
                  width={'185px'}
                  py={'46px'}
                  textAlign={'center'}
                >
                  <Typography variant="roundText">285</Typography>
                  <Typography variant="roundDes" display={'block'}>
                    Active Product
                  </Typography>
                </Box>
              </Stack>
              <Stack
                padding={'2px'}
                style={{
                  border: `4px solid ${COLOR.secondary}`,
                  borderRadius: '100%',
                  width: '198px',
                }}
              >
                <Box
                  bgcolor={' #f1f1f1'}
                  borderRadius={'100%'}
                  width={'185px'}
                  py={'46px'}
                  textAlign={'center'}
                >
                  <Typography variant="roundText">350+</Typography>
                  <Typography variant="roundDes" display={'block'}>
                    Organic Orchads
                  </Typography>
                </Box>
              </Stack>
              <Stack
                padding={'2px'}
                style={{
                  border: `4px solid ${COLOR.secondary}`,
                  borderRadius: '100%',
                  width: '198px',
                }}
              >
                <Box
                  bgcolor={' #f1f1f1'}
                  borderRadius={'100%'}
                  width={'185px'}
                  py={'46px'}
                  textAlign={'center'}
                >
                  <Typography variant="roundText">25+</Typography>
                  <Typography variant="roundDes" display={'block'}>
                    Years of Farming
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Stack>
        ))}
      </Stack>
    </>
  );
};

export default Customer;
