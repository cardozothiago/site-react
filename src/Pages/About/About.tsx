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
    <Container sx={{marginTop:10, marginBottom:10, minHeight:'65vh'}}>
        <Box>
            <Paper elevation={8} sx={{ p: 4 } } >
            <Typography variant="h4" gutterBottom>
                Sobre Nós
            </Typography>
            <Typography variant="body1" gutterBottom>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit sapiente inventore, nemo illo, ipsum sint ratione ducimus assumenda exercitationem doloremque vitae, incidunt beatae excepturi. Voluptas culpa vero voluptates saepe excepturi?
                Vitae, quos aut! Cum ex optio sint labore earum animi sapiente nostrum fugit unde consequatur? Fugiat labore aliquid, sequi accusamus aspernatur quia! Sunt eum quas nam deserunt ullam eos cumque?
                Non modi aliquam praesentium nihil ipsa quis eum aut quibusdam sequi laborum similique ipsum aperiam minus sint totam, eos, deserunt illo accusamus, magnam consectetur nobis? Minima eum sint vitae rem!
                Ipsum doloremque eaque tempore! Veniam facere reprehenderit ipsum tenetur velit. Ipsa illum repellendus aperiam tenetur sed reprehenderit possimus enim sunt obcaecati, maxime, voluptates expedita unde vel adipisci dicta suscipit blanditiis.
                Inventore harum qui hic? Sapiente ut necessitatibus veniam fugit dignissimos deserunt, quibusdam quam enim vero cumque exercitationem inventore amet culpa atque, debitis quae doloribus? Quis repudiandae necessitatibus adipisci quae quos!
                Nesciunt, incidunt a! Quidem accusantium in at velit sint illum quam, voluptates obcaecati magnam cumque fugit enim modi odit pariatur expedita cupiditate doloribus? Consequatur dolorem laudantium repellendus rerum, suscipit quia.
                Itaque, beatae architecto? At autem quia aspernatur iste optio facilis incidunt. Sed, et quis maxime blanditiis illum sint neque odio labore itaque. Enim voluptates animi eaque. Inventore distinctio eos maiores.
                Blanditiis itaque incidunt earum voluptatibus tempora doloremque accusantium debitis corrupti eius architecto obcaecati nobis officiis suscipit quas necessitatibus, ducimus deleniti nisi aliquid exercitationem sunt esse? Magni iste at voluptatem veritatis.
                Voluptate placeat amet, asperiores quis consequatur hic non eum id officia architecto libero voluptates labore voluptatum veniam omnis est eius deleniti debitis explicabo sed rerum quod autem. Saepe, cupiditate necessitatibus.
                Incidunt debitis aliquid accusantium at optio, omnis, error corrupti atque esse dolores dolore deserunt officiis, animi quos dolor sint sequi odit sapiente. Non illum tenetur distinctio, illo laborum temporibus blanditiis!
            </Typography>
        </Paper>
        </Box>
    </Container>
    <Footer />
    </>
    );
}
