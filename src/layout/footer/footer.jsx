import React from 'react';
import bgImg from '../../assets/img/footer_bg.png';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import Input from '../../components/ui/input';
import { Link } from 'react-router-dom';
import { COLOR } from '../../config/colors';
import FooterLogo from '../../assets/icons/footer-logo';
import InstagramIcon from '../../assets/icons/instagram-icon';
import FacebookIcon from '../../assets/icons/facebook-icon';
import TwitterIcon from '../../assets/icons/twitter-icon';
import PixellabIcon from '../../assets/icons/pixellab-icon';
const Footer = () => {
  return (
    <>
      <Stack
        py={'80px'}
        px={'60px'}
        style={{
          backgroundImage: `url(${bgImg})`,
          width: '1200px',
          height: '323px',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          marginBottom: '117px',
          margin: '0 auto',
        }}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Typography variant="topFooterText">
            Subscribe to our Newsletter
          </Typography>
          <Stack direction={'row'} gap={'6px'}>
            <Input
              variant="topFooterInput"
              type="text"
              placeholder="Your Email Address"
            />
            <Button variant="defaultBtn">
              <Typography variant="footerBtnText">Subscribe</Typography>
            </Button>
          </Stack>
        </Stack>
      </Stack>
      <Stack direction={'row'} gap={'41px'}>
        <Stack
          textAlign={'right'}
          width={'330px'}
          mb={'50px'}
          pr={'30px'}
          style={{ borderRight: `1px solid ${COLOR.gray}` }}
        >
          <Typography mb={'32px'} variant="footerTitle">
            Contact Us
          </Typography>
          <Typography variant="footerMiniTitle">Email</Typography>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerMiniText">
              needhelp@Organia.com
            </Typography>
          </Link>
          <Typography variant="footerMiniTitle">Phone</Typography>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerMiniText">666 888 888</Typography>
          </Link>
          <Typography variant="footerMiniTitle">Address</Typography>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerMiniText">
              88 road, borklyn street, USA
            </Typography>
          </Link>
        </Stack>
        <Stack>
          <Stack
            direction={'row'}
            alignItems={'center'}
            gap={'8px'}
            justifyContent={'center'}
            mb={'23px'}
          >
            <FooterLogo />
            <Typography variant="footerLogoTitle">Organick</Typography>
          </Stack>
          <Typography
            variant="text"
            width={'543px'}
            textAlign={'center'}
            mb={'40px'}
          >
            Simply dummy text of the printing and typesetting industry. Lorem
            Ipsum simply dummy text of the printing
          </Typography>
          <Stack
            direction={'row'}
            alignItems={'center'}
            gap={'15px'}
            justifyContent={'center'}
          >
            <Box
              bgcolor={'#eff6f1'}
              borderRadius={'100%'}
              pt={'20px'}
              pb={'14px'}
              px={'16px'}
              textAlign={'center'}
              width={'60px'}
            >
              <InstagramIcon />
            </Box>
            <Box
              bgcolor={'#eff6f1'}
              borderRadius={'100%'}
              pt={'20px'}
              pb={'14px'}
              px={'16px'}
              textAlign={'center'}
              width={'60px'}
            >
              <FacebookIcon />
            </Box>
            <Box
              bgcolor={'#eff6f1'}
              borderRadius={'100%'}
              pt={'20px'}
              pb={'14px'}
              px={'16px'}
              textAlign={'center'}
              width={'60px'}
            >
              <TwitterIcon />
            </Box>
            <Box
              bgcolor={'#eff6f1'}
              borderRadius={'100%'}
              pt={'20px'}
              pb={'14px'}
              px={'16px'}
              textAlign={'center'}
              width={'60px'}
            >
              <PixellabIcon />
            </Box>
          </Stack>
        </Stack>
        <Stack
          textAlign={'right'}
          width={'330px'}
          mb={'50px'}
          pr={'30px'}
          style={{ borderLeft: `1px solid ${COLOR.gray}` }}
        >
          <Typography mb={'32px'} variant="footerTitle">
            Utility Pages
          </Typography>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerText2">Style Guide</Typography>
          </Link>
          <Link to={'*'} style={{ textDecoration: 'none' }}>
            <Typography variant="footerText2">404 Not Found</Typography>
          </Link>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerText2">Password Protected</Typography>
          </Link>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerText2">Licences</Typography>
          </Link>
          <Link style={{ textDecoration: 'none' }}>
            <Typography variant="footerText2">Changelog sty</Typography>
          </Link>
        </Stack>
      </Stack>
      <Stack
        style={{
          borderTop: `1px solid ${COLOR.gray}`,
          textAlign: 'center',
        }}
      >
        <Typography variant="footerBottomText" my={'14px'}>
          Copyright © <span style={{ fontWeight: '700' }}>Organick</span> |
          Designed by <span style={{ fontWeight: '700' }}>VictorFlow</span>
          Templates - Powered by{' '}
          <span style={{ fontWeight: '700' }}>Webflow</span>
        </Typography>
      </Stack>
    </>
  );
};

export default Footer;
