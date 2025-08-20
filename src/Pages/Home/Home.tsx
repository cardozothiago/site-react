import React from 'react';
import {
    Container,
    Box, 
    Tabs, 
    Tab,
    useTheme,
    Paper,
    Divider
} from '@mui/material';
import { Menu } from '../../Components/Menu/menu';
import { Footer } from '../../Components/Footer/footer';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: string;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  const index_s = index.toString();
  return (
    <div
      role="tabpanel"
      hidden={value !== index_s}
      id={`simple-tabpanel-${index_s}`}
      aria-labelledby={`simple-tab-${index_s}`}
      {...other}
    >
      {value === index_s && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export const Home: React.FC = () => {
    const theme = useTheme();

    const [value, setValue] = React.useState('one');

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };
    
    return(
    <>
        <Menu />
        <Container maxWidth="lg" sx={{marginTop:10, marginBottom:10, minHeight:'65vh'}}>
            <Paper sx={{ bgcolor: theme.palette.background.paper, borderRadius:2, boxShadow:3 }}>
                <Box sx={{ width: '100%', display:'flex', justifyContent:'center'}}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        textColor="primary"
                        indicatorColor="primary"
                        aria-label="Exemplo de tabs"
                    >
                        <Tab value="0" label="Primeira Aba" />
                        <Tab value="1" label="Segunda Aba" />
                        <Tab value="2" label="Terceira Aba" />
                    </Tabs>
                </Box>
                <Divider />
                <Box>
                    <CustomTabPanel value={value} index={0}>
                        Componente da primeira aba
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={1}>
                        Componente da segunda aba
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                        Componente da terceira aba
                    </CustomTabPanel>
                </Box>
            </Paper>
        </Container>
        <Footer />
    </>
    );

}