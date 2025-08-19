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
        <AppBar position='sticky'> 
            <Toolbar sx={{flexGrow:1, width:'100%', justifyContent:'space-between'}} >
                <Box>
                    <img src='/logo.png' alt='Logo' style={{ height: '80px', width: '80px' }} />
                </Box>
                <Box sx={{display: 'flex', flexGrow: 1, maxWidth: 'sm',justifyItems: 'right', gap: '24px', justifyContent:'right'}}>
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
                    <Button variant='text' className='menu-button' href='/products'>
                        <Typography variant='button'  color={theme.palette.text.primary}>
                            Produtos
                        </Typography>
                    </Button>
                    <Button variant='text' className='menu-button' href='/contact'>
                        <Typography variant='button'  color={theme.palette.text.primary}>
                            Contato
                        </Typography>
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    </Box>
    );
}