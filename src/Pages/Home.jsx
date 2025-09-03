import React, { useRef } from 'react';
import Mainlayout from '../Mainlayout/mainlayat';
import Hero from '../Componants/Home/Hero';
import Menu from '../Componants/Home/Menu';
import Offer from '../Componants/Home/offer';
import Products from '../Componants/Home/prodect';
import MakeOffer from '../Componants/Home/makeofer';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Home = () => {
  // إنشاء refs لكل عنصر
  const heroRef = useRef(null);
  const menuRef = useRef(null);
  const offerRef = useRef(null);
  const productsRef = useRef(null);
  const makeOfferRef = useRef(null);

  // تحقق إذا العنصر داخل العرض
  const heroInView = useInView(heroRef, { once: true });
  const menuInView = useInView(menuRef, { once: true });
  const offerInView = useInView(offerRef, { once: true });
  const productsInView = useInView(productsRef, { once: true });
  const makeOfferInView = useInView(makeOfferRef, { once: true });

  return (
    <Mainlayout>
      <motion.div
        ref={heroRef}
        variants={fadeUp}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
      >
        <Hero />
      </motion.div>

      <motion.div
        ref={menuRef}
        variants={fadeUp}
        initial="hidden"
        animate={menuInView ? "visible" : "hidden"}
      >
        <Menu />
      </motion.div>

      <motion.div
        ref={offerRef}
        variants={fadeUp}
        initial="hidden"
        animate={offerInView ? "visible" : "hidden"}
      >
        <Offer />
      </motion.div>

      <motion.div
        ref={productsRef}
        variants={fadeUp}
        initial="hidden"
        animate={productsInView ? "visible" : "hidden"}
      >
        <Products />
      </motion.div>

      <motion.div
        ref={makeOfferRef}
        variants={fadeUp}
        initial="hidden"
        animate={makeOfferInView ? "visible" : "hidden"}
      >
        <MakeOffer />
      </motion.div>
    </Mainlayout>
  );
};

export default Home;
