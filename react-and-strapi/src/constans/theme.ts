import {  createTheme } from '@mui/material/styles';
export const theme =createTheme({
    palette: {
        common: {
            black: "#White",
            white:  "#white",
        }

    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: `none`,
                    borderRadius: 20,
                    backgroundColor: 'white',

                }
            }

        }
    }
})