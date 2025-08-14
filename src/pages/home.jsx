import { Container } from '@mui/material';
import React from 'react';
import Hero from '../components/hero/hero';
import HeroBottom from '../components/hero/hero-bottom';
import Working from '../components/working/working';
import Products from '../components/products/products';
import Customer from '../components/customer/customer';
import Offer from '../components/offer/offer';
import Friendly from '../components/friendly/friendly';
import Organic from '../components/organic/organic';
import Discover from '../components/discover/discover';

const Home = () => {
  return (
    <Container maxWidth="lg" disableGutters>
      <Hero />
      <HeroBottom />
      <Working />
      <Products />
      <Customer />
      <Offer />
      <Friendly />
      <Organic />
      <Discover />
    </Container>
  );
};

export default Home;
