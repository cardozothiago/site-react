import React from 'react';
import {
    Container,
} from '@mui/material';
import { Menu } from '../Components/menu';

export const Home: React.FC = () => {

    return(
    <Container maxWidth="md">
        <Menu />
    </Container>
    );
}