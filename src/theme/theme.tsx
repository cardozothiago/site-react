import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#fbb49a', 
      main: '#f79f79',  
      dark: '#d17856',
      contrastText: '#0d1821',
    },
    secondary: {
      light: '#f9dba7', 
      main: '#f7d08a',  
      dark: '#d9ae65',
      contrastText: '#0d1821',
    },
    error: {
      light: '#a33a25',
      main: '#6f1a07',  
      dark: '#470e04',
      contrastText: '#ffffff',
    },
    warning: {
      light: '#ffd68f',
      main: '#f7d08a', 
      dark: '#d1a85f',
      contrastText: '#0d1821',
    },
    success: {
      light: '#7cd1a9',
      main: '#4caf7a',
      dark: '#397f5d',
      contrastText: '#0d1821',
    },
    info: {
      light: '#3b4c5d',
      main: '#0d1821',
      dark: '#000000',
      contrastText: '#ffffff',
    },
    background: {
      default: '#fdfaf6', 
      paper: '#ffffff',
    },
    text: {
      primary: '#0d1821', 
      secondary: '#4a4a4a',
    },
  },
});

