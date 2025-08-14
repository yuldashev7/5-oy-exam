import { Box, Grid, Stack, Typography } from '@mui/material';
import React from 'react';
import { chooseData } from '../../data/choose-data/choose-data';
import ChooseRound from '../../assets/icons/choose_round';
import { COLOR } from '../../config/colors';

const Choose = () => {
  return (
    <>
      <Stack
        style={{
          backgroundColor: '#f9f8f8',
          paddingTop: '100px',
          paddingBottom: '120px',
          paddingLeft: '20px',
          paddingRight: '20px',
          marginTop: '143px',
        }}
      >
        {chooseData
          .filter((item) => item.id === 1)
          .map((item) => (
            <Stack
              key={item.id}
              direction={'row'}
              alignItems={'center'}
              justifyContent={'space-between'}
              gap={'20px'}
            >
              <Box>
                <Typography variant="friendlyDes">{item.des}</Typography>
                <Typography variant="title" display={'block'} width={'500px'}>
                  {item.title}
                </Typography>
                <Typography
                  variant="text"
                  display={'block'}
                  width={'631px'}
                  mb={'20px'}
                >
                  {item.text}
                </Typography>

                <Stack
                  direction={'row'}
                  gap={'7px'}
                  alignItems={'center'}
                  style={{
                    backgroundColor: '#ececec',
                    width: '300px',
                    paddingTop: '29px',
                    paddingBottom: '29px',
                    paddingLeft: '35px',
                    borderRadius: '49px',
                  }}
                >
                  <ChooseRound />
                  <Typography>{item.roundText}</Typography>
                </Stack>
                <Typography
                  variant="text"
                  display={'block'}
                  width={'400px'}
                  mt={'12px'}
                  ml={'60px'}
                  mb={'24px'}
                >
                  {item.roundDes}
                </Typography>

                <Stack
                  direction={'row'}
                  gap={'7px'}
                  alignItems={'center'}
                  style={{
                    backgroundColor: '#ececec',
                    width: '300px',
                    paddingTop: '29px',
                    paddingBottom: '29px',
                    paddingLeft: '35px',
                    borderRadius: '49px',
                  }}
                >
                  <ChooseRound />
                  <Typography>{item.roundText2}</Typography>
                </Stack>
                <Typography
                  variant="text"
                  display={'block'}
                  width={'400px'}
                  mt={'12px'}
                  ml={'60px'}
                >
                  {item.roundDes2}
                </Typography>
              </Box>

              <Box>
                <img
                  style={{
                    borderRadius: '20px',
                    width: '550px',
                    height: '550px',
                  }}
                  src={item.img}
                  alt=""
                />
              </Box>
            </Stack>
          ))}

        <Grid container spacing={1} mt={'91px'}>
          {chooseData
            .filter((item) => item.id !== 1)
            .map((item) => (
              <Grid key={item.id} size={3}>
                <Stack
                  style={{
                    backgroundColor: COLOR.white,
                    paddingTop: '20px',
                    paddingLeft: '35px',
                    paddingRight: '35px',
                    paddingBottom: '15px',
                    borderRadius: '30px',
                    textAlign: 'center',
                    height: '100%',
                  }}
                >
                  <Box
                    bgcolor={'#f9f8f8'}
                    pt={'20px'}
                    pb={'20px'}
                    pl={'20px'}
                    pr={'20px'}
                    borderRadius={'18px'}
                    mb={'15px'}
                    mx={'auto'}
                  >
                    <img style={{ width: '50px' }} src={item.image} alt="" />
                  </Box>
                  <Typography variant="chooseCardTitle" display={'block'}>
                    {item.cardTitle}
                  </Typography>
                  <Typography
                    variant="text"
                    width={'200px'}
                    mb={'19px'}
                    mt={'12px'}
                    ml={'10px'}
                    margin={'0 auto'}
                  >
                    {item.cardText}
                  </Typography>
                </Stack>
              </Grid>
            ))}
        </Grid>
      </Stack>
    </>
  );
};

export default Choose;
