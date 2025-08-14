import React from 'react';
import aboutImg from '../../assets/img/about_img.png';
import { creativeData } from '../../data/creative-data/creative-data';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';

import { Box, Button, Stack, Typography } from '@mui/material';

const Creative = () => {
  return (
    <>
      <Stack mb={'68px'}>
        <img src={aboutImg} alt="img" />
      </Stack>
      <Stack>
        {creativeData.map((item) => (
          <Stack
            key={item.id}
            direction={'row'}
            gap={'30px'}
            alignItems={'center'}
            width={'1200px'}
            margin={'0 auto'}
          >
            <Box>
              <img
                style={{ width: '600px', marginLeft: '-50px' }}
                src={item.img}
                alt=""
              />
            </Box>
            <Box>
              <Typography variant="friendlyDes">{item.des}</Typography>
              <Typography variant="title" display={'block'} width={'400px'}>
                {item.title}
              </Typography>
              <Typography
                variant="text"
                display={'block'}
                width={'630px'}
                mb={'15px'}
              >
                {item.text1}
              </Typography>
              <Typography variant="text2" display={'block'}>
                {item.text2}
              </Typography>
              <Stack
                direction={'row'}
                alignItems={'center'}
                gap={'60px'}
                mt={'40px'}
                mb={'40px'}
              >
                <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
                  <img style={{ width: '50px' }} src={item.icon1} alt="img" />
                  <Typography variant="iconText1" width={'180px'}>
                    {item.iconsText1}
                  </Typography>
                </Stack>
                <Stack direction={'row'} alignItems={'center'} gap={'15px'}>
                  <img style={{ width: '50px' }} src={item.icon2} alt="img" />
                  <Typography variant="iconText1" width={'180px'}>
                    {item.iconText2}
                  </Typography>
                </Stack>
              </Stack>
              <Button variant="defaultBtn">
                <Stack direction={'row'} alignItems={'center'} gap={'15px'}>
                  <Typography variant="creativeBtnText">
                    Explore More
                  </Typography>
                  <BtnRightArrow />
                </Stack>
              </Button>
            </Box>
          </Stack>
        ))}
      </Stack>
    </>
  );
};

export default Creative;
