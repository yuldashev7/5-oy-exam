import { Box, Grid, Stack, Typography } from '@mui/material';
import React from 'react';
import { expertData } from '../../data/expert-data/expert';
import { COLOR } from '../../config/colors';
import ExpertFacebookIcon from '../../assets/icons/expert-facebook-icon';
import ExpertInsIcon from '../../assets/icons/expert-ins-icon';
import ExpertTwitterIcon from '../../assets/icons/expert-twitter-icon';

const Expert = () => {
  return (
    <>
      <Stack
        textAlign={'center'}
        width={'852px'}
        margin={'0 auto'}
        mb={'42px'}
        mt={'200px'}
      >
        <Typography variant="friendlyDes">Team</Typography>
        <Typography variant="title">Our Organic Experts</Typography>
        <Typography variant="text">
          Simply dummy text of the printing and typesetting industry. Lorem had
          ceased to been the industry's standard dummy text ever since the
          1500s, when an unknown printer took a galley.
        </Typography>
      </Stack>
      <Stack>
        <Grid container spacing={3} justifyContent={'center'} mb={'200px'}>
          {expertData.map((item) => (
            <Grid
              bgcolor={'#f9f8f8'}
              borderRadius={'20px'}
              pb={'80px'}
              sx={{
                ':hover': {
                  bgcolor: COLOR.white,
                  boxShadow: ' 0 29px 44px 0 rgba(150, 150, 150, 0.25)',
                  transition: 'all .5s ease',
                },
              }}
            >
              <img
                style={{
                  width: '349px',
                  borderTopLeftRadius: '20px',
                  borderTopRightRadius: '20px',
                }}
                src={item.img}
                alt="img"
              />
              <Typography variant="expertName">{item.name}</Typography>
              <Stack
                ml={'20px'}
                mt={'20px'}
                direction={'row'}
                alignItems={'center'}
                justifyContent={'space-between'}
                pr={'20px'}
              >
                <Box>
                  <Typography variant="expertJob">{item.job}</Typography>
                </Box>
                <Stack
                  gap={'17px'}
                  direction={'row'}
                  style={{ cursor: 'pointer' }}
                >
                  {item.id !== 1 && <ExpertInsIcon />}
                  <ExpertFacebookIcon />
                  <ExpertTwitterIcon />
                </Stack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </>
  );
};

export default Expert;
