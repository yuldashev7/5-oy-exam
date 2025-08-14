import { Box, Button, Stack, Typography } from '@mui/material';
import React from 'react';
import { workingData } from '../../data/working-data/working-data';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';
import { Link } from 'react-router-dom';

const Working = () => {
  return (
    <>
      {workingData.map((item) => (
        <Stack
          key={item.id}
          direction={'row'}
          alignItems={'center'}
          sx={{
            backgroundImage: `url(${item.bgImg})`,
            width: '100%',
            height: '800px',
            backgroundSize: 'contain',
          }}
        >
          <Box>
            <img style={{ width: '600px' }} src={item.img} alt="" />
          </Box>
          <Stack>
            <Typography variant="thirdFontText">{item.desc}</Typography>
            <Typography variant="working_title" width={'602px'}>
              {item.title}
            </Typography>
            <Typography variant="working_text" width={'620px'}>
              {item.text}
            </Typography>
            <Stack direction={'row'} mt={'46px'} gap={'19px'}>
              <img style={{ width: '80px' }} src={item.cardImg2} alt="" />
              <Box>
                <Typography variant="working_card_title">
                  {item.cardTitle2}
                </Typography>
                <Typography
                  variant="working_card_text"
                  display={'block'}
                  width={'444px'}
                >
                  {item.cardText}
                </Typography>
              </Box>
            </Stack>
            <Stack direction={'row'} mt={'30px'} gap={'19px'}>
              <img style={{ width: '80px' }} src={item.cardImg} alt="" />
              <Box>
                <Typography variant="working_card_title">
                  {item.cardTitle}
                </Typography>
                <Typography
                  variant="working_card_text"
                  display={'block'}
                  width={'444px'}
                >
                  {item.cardText}
                </Typography>
              </Box>
            </Stack>
            <Link to={'/shop'}>
              <Button
                variant="defaultBtn"
                sx={{ width: '220px', mt: '46px', py: '24px' }}
              >
                <Stack direction={'row'} alignItems={'center'} gap={'15px'}>
                  <Typography>Shop Now</Typography>
                  <BtnRightArrow />
                </Stack>
              </Button>
            </Link>
          </Stack>
        </Stack>
      ))}
    </>
  );
};

export default Working;
