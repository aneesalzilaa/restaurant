import React from 'react';
import { motion } from 'framer-motion';
import CategoryPageComponent from '../Componants/CategoryPage.jsx'; 
import MainLayout from '../Mainlayout/mainlayat.jsx'; 

const CategoryPage = () => {
  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <CategoryPageComponent />
      </motion.div>
    </MainLayout>
  );
}

export default CategoryPage;
