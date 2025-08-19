import React from 'react';
import {
    Container,
    Box,
    Typography,
    Paper,
} from '@mui/material';
import { Menu } from '../../Components/Menu/menu';
import { Footer } from '../../Components/Footer/footer';

export const About: React.FC = () => {

    return(
    <>
    <Menu />
    <Container sx={{marginTop:10}}>
        <Box>
            <Paper elevation={8} sx={{ p: 4 } } >
            <Typography variant="h4" gutterBottom>
                Sobre Nós
            </Typography>
        </Paper>
        </Box>
    </Container>
    <Footer />
    </>
    );
}
