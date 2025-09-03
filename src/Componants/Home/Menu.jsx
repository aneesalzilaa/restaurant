import React, { useRef } from 'react';
import { Container, Typography, Card, CardContent, Box, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import chikenImg from '../../assets/img/159.png';
import burgerImg from '../../assets/img/161.png';
import pastaImg from '../../assets/img/161.png';
import pizzaImg from '../../assets/img/159.png';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// مكون القسم العام
const PopularFoodSection = styled(Box)(({ theme }) => ({
  padding: '60px 20px',
  backgroundColor: '#f8f9fa',
}));

// كارد لكل منتج
const FoodItemCard = styled(Card)(({ theme }) => ({
  marginRight: '20px',
  transition: 'transform 0.3s, box-shadow 0.3s',
  borderRadius: '12px',
  border: '1px solid #eee',
  flexShrink: 0,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[6],
  },
}));

// صورة المنتج
const FoodImage = styled('img')({
   width: '100%',
  height: '100%',
  objectFit: 'cover',  // يحافظ على النسبة ويملأ المساحة بالكامل
  borderRadius: '12px 12px 0 0',
  display: 'block', 
});

// عنوان المنتج
const FoodTitle = styled(Typography)({
  fontWeight: 700,
  marginBottom: '8px',
  color: '#333',
  textTransform: 'uppercase',
});

// عدد المنتجات
const FoodCount = styled(Typography)({
  color: '#ff6b35',
  fontWeight: 500,
  textTransform: 'uppercase',
});

const Menu = () => {
  const scrollRef = useRef(null);

  const menuItems = [
    { title: "Chiken", count: "8 Products", image: chikenImg },
    { title: "Pro Burger", count: "3 Products", image: burgerImg },
    { title: "Pro Pasta", count: "3 Products", image: pastaImg },
    { title: "Pro Pizza", count: "3 Products", image: pizzaImg },
    { title: "Extra Dish", count: "5 Products", image: chikenImg },
    { title: "Another Dish", count: "7 Products", image: burgerImg }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -250 : 250,
        behavior: 'smooth',
      });
    }
  };

  return (
    <PopularFoodSection component="section">
      <Container maxWidth="lg">
        {/* العنوان + الأسهم */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#333',
              fontSize: { xs: '18px', sm: '22px', md: '28px', lg: '32px' }
            }}
          >
            Most popular dishes
          </Typography>
          <Box display="flex">
            <IconButton
              onClick={() => scroll('left')}
              sx={{
                backgroundColor: '#FFD700',
                color: '#fff',
                '&:hover': { backgroundColor: '#FFC107' },
                width: { xs: 32, sm: 40, md: 48 },
                height: { xs: 32, sm: 40, md: 48 },
                p: 0, // يقلل البادينج الداخلي
              }}
            >
              <ArrowBackIosNewIcon sx={{ fontSize: { xs: 16, sm: 20, md: 24 } }} />
            </IconButton>
            <IconButton
              onClick={() => scroll('right')}
              sx={{
                backgroundColor: '#FFD700',
                color: '#fff',
                '&:hover': { backgroundColor: '#FFC107' },
                width: { xs: 32, sm: 40, md: 48 },
                height: { xs: 32, sm: 40, md: 48 },
                p: 0,
              }}
            >
              <ArrowForwardIosIcon sx={{ fontSize: { xs: 16, sm: 20, md: 24 } }} />
            </IconButton>
          </Box>

        </Box>

        {/* الكروت بالعرض */}
        <Box
          ref={scrollRef}
          sx={{
            display: 'flex',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {menuItems.map((item, index) => (
            <FoodItemCard
              key={index}
              sx={{
                height: { xs: 240, sm: 280, md: 320 },
                minWidth: { xs: 160, sm: 200, md: 240 },
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: { xs: 2, sm: 3 } }}>
                <FoodImage src={item.image} alt={item.title} />
                <FoodTitle sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' } }}>
                  {item.title}
                </FoodTitle>
                <FoodCount sx={{ fontSize: { xs: '11px', sm: '12px', md: '13px' } }}>
                  {item.count}
                </FoodCount>
              </CardContent>
            </FoodItemCard>
          ))}
        </Box>
      </Container>
    </PopularFoodSection>
  );
}

export default Menu;
