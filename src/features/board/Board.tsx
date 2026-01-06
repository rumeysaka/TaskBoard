import { Container, Box, Typography } from '@mui/material';
import { boardStyles } from './Board.styles';

export const Board = () => {
    return (
        <Container sx={boardStyles.container} maxWidth="xl">
            <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                    Task Board
                </Typography>
            </Box>
            <Box sx={boardStyles.columnContainer}>

                <Box sx={boardStyles.column}>Kolon 1</Box>
                <Box sx={boardStyles.column}>Kolon 2</Box>
                <Box sx={boardStyles.column}>Kolon 3</Box>
                <Box sx={boardStyles.column}></Box>
                <Box sx={boardStyles.column}></Box>
                <Box sx={boardStyles.column}></Box>
                <Box sx={boardStyles.column}></Box>
                <Box></Box>


            </Box>
        </Container>
    );
};
