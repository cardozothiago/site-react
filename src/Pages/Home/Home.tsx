import React from 'react';
import {
    Container,
    Box
} from '@mui/material';
import { Menu } from '../../Components/Menu/menu';
import { Footer } from '../../Components/Footer/footer';

export const Home: React.FC = () => {

    return(
    <>
        <Menu />
        <Container maxWidth="lg" sx={{margin:0, padding:0}}>
            
        </Container>
        <Footer />
    </>
    );

}