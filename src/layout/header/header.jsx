import { Box, Container, Stack, Typography } from '@mui/material';
import React from 'react';
import HeaderLogo from '../../assets/icons/header-logo';
import { COLOR } from '../../config/colors';
import { HeaderInput } from './style';
import SearchIcon from '../../assets/icons/search-icon';
import BuyIcon from '../../assets/icons/buy-icon';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <>
      <Container disableGutters maxWidth={'lg'}>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <Stack direction={'row'} gap={'8px'}>
            <Link to={'/'} style={{ textDecoration: 'none' }}>
              <HeaderLogo />
            </Link>
            <Link to={'/'} style={{ textDecoration: 'none' }}>
              <Typography variant="header_logo_text">Organick</Typography>
            </Link>
          </Stack>
          <Stack direction={'row'} gap={'32px'}>
            <NavLink
              to={'/'}
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? COLOR.primary2 : COLOR.primary,
                fontWeight: isActive ? '900' : '600',
              })}
            >
              <Typography
                variant="header_tabs"
                sx={{
                  ':hover': {
                    color: '#042938ff',
                    transition: 'all .4s ease',
                    textDecoration: 'underline',
                  },
                }}
              >
                Home
              </Typography>
            </NavLink>
            <NavLink
              to={'/about'}
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? COLOR.primary2 : COLOR.primary,
                fontWeight: isActive ? '900' : '600',
              })}
            >
              <Typography
                variant="header_tabs"
                sx={{
                  ':hover': {
                    color: '#042938ff',
                    transition: 'all .4s ease',
                    textDecoration: 'underline',
                  },
                }}
              >
                About
              </Typography>
            </NavLink>
            <Typography
              variant={'header_tabs'}
              color="#274c5b"
              sx={{
                ':hover': {
                  color: '#042938ff',
                  transition: 'all .4s ease',
                  textDecoration: 'underline',
                },
              }}
            >
              Pages
              <select
                style={{
                  border: 'none',
                  color: `${COLOR.primary}`,
                  cursor: 'pointer',
                }}
              ></select>
            </Typography>
            <NavLink
              to={'/shop'}
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? COLOR.primary2 : COLOR.primary,
                fontWeight: isActive ? '900' : '600',
              })}
            >
              <Typography
                variant="header_tabs"
                sx={{
                  ':hover': {
                    color: '#042938ff',
                    transition: 'all .4s ease',
                    textDecoration: 'underline',
                  },
                }}
              >
                Shop
              </Typography>
            </NavLink>
            <NavLink
              to={'/projects'}
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? COLOR.primary2 : COLOR.primary,
                fontWeight: isActive ? '900' : '600',
              })}
            >
              <Typography
                variant="header_tabs"
                sx={{
                  ':hover': {
                    color: '#042938ff',
                    transition: 'all .4s ease',
                    textDecoration: 'underline',
                  },
                }}
              >
                Projects
              </Typography>
            </NavLink>
            <NavLink
              to={'/news'}
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? COLOR.primary2 : COLOR.primary,
                fontWeight: isActive ? '900' : '600',
              })}
            >
              <Typography
                variant="header_tabs"
                sx={{
                  ':hover': {
                    color: '#042938ff',
                    transition: 'all .4s ease',
                    textDecoration: 'underline',
                  },
                }}
              >
                News
              </Typography>
            </NavLink>
          </Stack>
          <Stack direction={'row'} gap={'12px'}>
            <Stack
              bgcolor={'#fafafa'}
              width={'250px'}
              borderRadius={'36px'}
              overflow={'hidden'}
              direction={'row'}
              position={'relative'}
            >
              <label>
                <HeaderInput />
                <Box position={'absolute'} right={'6px'} top={'2px'}>
                  <SearchIcon />
                </Box>
              </label>
            </Stack>
            <Stack
              direction={'row'}
              alignItems={'center'}
              gap={'12px'}
              width={'159px'}
              sx={{
                border: `1px solid ${COLOR.gray} `,
                borderRadius: '36px',
                py: '2px',
                pl: '2px',
              }}
            >
              <BuyIcon />
              <Typography variant="buyText">Cart (0)</Typography>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </>
  );
};

export default Header;
