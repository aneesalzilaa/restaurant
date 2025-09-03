import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

// الكونتينر الرئيسي
const MainContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'flex-start', // المحتوى على اليسار
    alignItems: 'center',
    minHeight: '80vh',
    backgroundImage: `url(${require('../../assets/img/s123.png')})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '0 20px',
    [theme.breakpoints.down('sm')]: {
        justifyContent: 'center',
        padding: '20px',
        minHeight: 'auto',
    },
}));

// صندوق المحتوى
const ContentBox = styled(Box)(({ theme }) => ({
    borderRadius: '16px',
    padding: '30px',
    textAlign: 'left',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    [theme.breakpoints.down('sm')]: {
        padding: '20px',
        textAlign: 'center',
    },
}));

// زر الطلب
const OrderButton = styled(Button)(({ theme }) => ({
    backgroundColor: '#EE284B',
    color: 'white',
    padding: '12px 25px',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '1rem',
    marginTop: '20px',
    '&:hover': {
        backgroundColor: '#EE284B',
        transform: 'translateY(-2px)',
        boxShadow: '0 5px 15px rgba(255, 107, 107, 0.4)',
    },
    transition: 'all 0.3s ease',
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        fontSize: '0.9rem',
        padding: '10px 0',
    },
}));

const Offer = () => {
    return (
        <MainContainer>
            <ContentBox>
                <Typography
                    variant="h4"
                    component="div"
                    sx={{
                        color: '#fff',
                        fontWeight: 'bold',
                        mb: 2,
                        fontSize: { xs: '24px', sm: '28px', md: '36px' },
                    }}
                >
                    Save 20%
                </Typography>

                <Typography
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: '700',
                        mb: 3,
                        fontSize: { xs: '32px', sm: '48px', md: '67.2px' },
                        color: '#fff',
                        lineHeight: 1.1,
                    }}
                >
                    Today's <span style={{ color: '#FFC222' }}>Astackin</span> Day
                </Typography>

                <Typography
                    variant="h4"
                    component="div"
                    sx={{
                        color: '#fff',
                        fontWeight: '800',
                        mb: 3,
                        fontSize: { xs: '20px', sm: '26px', md: '32px' },
                    }}
                >
                    Grilled Chiken <span style={{ color: '#FFC222' }}>$39.00</span>
                </Typography>

                <OrderButton variant="contained">
                    Order Now
                </OrderButton>
            </ContentBox>
        </MainContainer>
    );
};

export default Offer;
