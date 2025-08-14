import React from 'react';
import {
    AppBar,
    Box,
    Toolbar,
    Button, 
    useTheme, 
    Typography
} from '@mui/material';

export const Menu: React.FC = () => {
    const theme = useTheme();
    return (
    <Box>
        <AppBar position='fixed'> 
            <Toolbar sx={{flexGrow:1, width:'100%'}} >
                <Box sx={{display: 'flex', flexGrow: 1, maxWidth: 'sm',justifyItems: 'left', gap: '16px'}}>
                    <Button variant='text' className='menu-button' href='/home'>
                        <Typography variant='button' color={theme.palette.text.primary} >
                            Inicio
                        </Typography>
                    </Button>
                    <Button variant='text' className='menu-button' href='/about'>
                        <Typography variant='button'  color={theme.palette.text.primary}>
                            Sobre
                        </Typography>
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    </Box>
    );
}