import React from 'react';
import { motion } from 'framer-motion';
import Mainlayout from '../Mainlayout/mainlayat';
import Product from '../Pages/ProductDetails';
import { useCart } from '../context/context';

const Mainpage = () => {
  const { addToCart } = useCart();

  // دالة لإضافة المنتج فقط (التوست يدار من داخل context)
  const handleAddToCart = (product, quantity = 1) => {
    addToCart({ ...product, quantity });
  };

  return (
    <Mainlayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* تمرير دالة الإضافة للـ Product */}
        <Product onAddToCart={handleAddToCart} />
      </motion.div>
    </Mainlayout>
  );
};

export default Mainpage;
