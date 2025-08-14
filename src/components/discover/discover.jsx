import { Button, Stack, Typography } from '@mui/material';
import React from 'react';
import BtnRightArrow from '../../assets/icons/btn-right-arrow';
import { discoverData } from '../../data/discover-data/discover-data';
import DiscoverUserIcon from '../../assets/icons/discover-user-icon';
import { COLOR } from '../../config/colors';

const Discover = () => {
  return (
    <>
      <Stack px={'100px'} mb={'185px'}>
        <Typography variant="friendlyDes" mt={'177px'}>
          News
        </Typography>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Typography variant="discoverTitle">
            Discover weekly content about organic food, & more
          </Typography>
          <Button variant="borderBtn">
            <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
              <Typography>More News</Typography>
              <BtnRightArrow />
            </Stack>
          </Button>
        </Stack>
        <Stack direction={'row'} gap={'46px'}>
          {discoverData.map((item) => (
            <Stack
              key={item.id}
              style={{
                backgroundImage: `url(${item.bgImg})`,
                width: '100%',
                height: '425px',
                backgroundSize: 'cover',
                backgroundPosition: 'center',

                position: 'relative',
                backgroundRepeat: 'no-repeat',
                borderRadius: '20px',
              }}
            >
              <Typography
                variant="discoverPosText"
                position={'absolute'}
                top={'20px'}
                left={'20px'}
              >
                {item.posText}
              </Typography>
              <Stack
                bgcolor={COLOR.white}
                width={'450px'}
                borderRadius={'20px'}
                pt={'46px'}
                pb={'50px'}
                px={'35px'}
                boxShadow={' 0 20px 35px 0 rgba(167, 167, 167, 0.25)'}
                position={'absolute'}
                bottom={'0'}
                marginBottom={'-50px'}
                left={'18px'}
              >
                <Stack direction={'row'} alignItems={'center'} gap={'8px'}>
                  <DiscoverUserIcon />
                  <Typography variant="discoverUserName">
                    {item.userName}
                  </Typography>
                </Stack>
                <Typography variant="discoverCardTitle">
                  {item.title}
                </Typography>
                <Typography variant="discoverCardText">{item.text}</Typography>
                <Button
                  variant="defaultBtn2"
                  style={{ width: '190px', marginTop: '15px' }}
                >
                  <Stack direction={'row'} gap={'15px'} alignItems={'center'}>
                    <Typography>Read More</Typography>
                    <BtnRightArrow />
                  </Stack>
                </Button>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </>
  );
};

export default Discover;
