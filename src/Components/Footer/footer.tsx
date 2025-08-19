import { Box, Typography } from "@mui/material"
import React from "react"
import { useTheme } from "@mui/material/styles"

export const Footer: React.FC = () => {
    const theme = useTheme();
    return (
    <Box  component='footer' sx={{display:'flex',width: '100%',
        backgroundColor: theme.palette.primary.main, 
        color: theme.palette.text.primary,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 2,}}>
            <Typography variant='overline' component='p'>
                © 2025 Empresa teste. All rights reserved.
            </Typography>
            <Box>
                <Typography variant="overline" component='a' href="/privacy-policy" marginRight={2}>
                Privacy Policy
            </Typography>
            <Typography variant="overline" component='a' href="/terms-of-service">
                Terms of Service
            </Typography>
            </Box>
    </Box>
    )
}  