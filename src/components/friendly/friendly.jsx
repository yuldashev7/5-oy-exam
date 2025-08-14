import { Box, Stack, Typography } from '@mui/material';
import React from 'react';
import { friendlyData } from '../../data/friendly-data/friendly-data';
import img from '../../assets/img/friendly_img.png';
import { COLOR } from '../../config/colors';

const Friendly = () => {
  return (
    <>
      <Stack direction={'row'} position={'relative'}>
        <Box>
          <img style={{ width: '700px' }} src={img} alt="" />
        </Box>
        <Stack
          position={'absolute'}
          right={'0'}
          top={'30px'}
          bgcolor={COLOR.white}
          py={'50px'}
          pl={'40px'}
          mr={'-24px'}
          borderRadius={'30px'}
        >
          <Box>
            <Typography variant="friendlyDes">Eco Friendly</Typography>
            <Typography variant="friendlyTitle" display={'block'} mb={'35px'}>
              Econis is a Friendly Organic Store
            </Typography>
          </Box>

          {friendlyData.map((item) => (
            <Stack key={item.id} direction={'row'}>
              <Box>
                <Typography variant="cardTitle" display={'block'}>
                  {item.title}
                </Typography>
                <Typography variant="cardText" display={'block'} mb={'15px'}>
                  {item.text}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </>
  );
};

export default Friendly;
