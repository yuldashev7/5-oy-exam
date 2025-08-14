import { Box, Stack, Typography } from '@mui/material';
import React from 'react';
import { organicData } from '../../data/organic-data/organic-data';

const Organic = () => {
  return (
    <>
      <Stack direction={'row'} gap={'20px'} bgcolor={'#f1f8f4'} py={'187px'}>
        {organicData.map((item) => (
          <Box key={item.id} position={'relative'}>
            <img style={{ width: '100%' }} src={item.img} alt="img" />
            <Typography
              variant="organicPostext"
              position={'absolute'}
              left={'24%'}
              top={'40%'}
            >
              {item.posText}
            </Typography>
          </Box>
        ))}
      </Stack>
    </>
  );
};

export default Organic;
