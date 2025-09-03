import React from 'react';
import Header from '../Componants/Header';
import Footer from '../Componants/Footer';

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;
