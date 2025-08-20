import Container from "@mui/material/Container"
import { Footer } from "../../Components/Footer/footer"
import { Menu } from "../../Components/Menu/menu"
import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"


export const Products: React.FC = () => {


    return (
        <>
            <Menu />
            <Container sx={{marginTop:10, marginBottom:10, minHeight:'65vh'}}>
                    <Box sx={{ display:"flex", justifyContent:"center"}} >
                        <Typography variant="h4" gutterBottom>
                        Produtos
                    </Typography>
                    </Box>
            </Container>
            <Footer />
        </>
    )
}