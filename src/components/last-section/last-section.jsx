import { Box, Grid, Stack, Typography } from '@mui/material';
import React from 'react';
import { COLOR } from '../../config/colors';
import { lastData } from '../../data/last-data/last-data';

const LastSection = () => {
  return (
    <>
      <Stack
        style={{
          backgroundColor: COLOR.primary,
          paddingTop: '150px',
          paddingBottom: '150px',
          overflowX: 'hidden',
          marginBottom: '141px',
        }}
      >
        <Box textAlign={'center'}>
          <Typography variant="friendlyDes">About Us</Typography>
          <Typography variant="title" color={COLOR.white} display={'block'}>
            What We Offer for You
          </Typography>
        </Box>
        <Grid
          container
          spacing={1}
          ml={'20px'}
          sx={{ justifyContent: 'center', mt: '33px' }}
        >
          {lastData.map((item) => (
            <Grid key={item.id} size={3}>
              <img
                style={{
                  borderRadius: '30px',
                  width: '270px',
                }}
                src={item.img}
                alt="img"
              />
              <Typography variant="last_title" width={'100px'}>
                {item.title}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </>
  );
};

export default LastSection;
