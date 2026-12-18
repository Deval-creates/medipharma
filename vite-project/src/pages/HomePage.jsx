import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Products from '../components/Products';
import ProvidedProducts from '../components/ProvidedProducts';
import Brands from '../components/Brands';
import Benefits from '../components/Benefits';
import WhyChooseUs from '../components/WhyChooseUs';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import ContactUs from '../components/ContactUs';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Products />
      <ProvidedProducts />
      <Brands />
      <Benefits />
      <WhyChooseUs />
      <Stats />
      <Testimonials />
      <ContactUs />
    </>
  );
};

export default HomePage;