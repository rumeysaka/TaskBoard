import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CssBaseline from '@mui/material/CssBaseline'
import { theme } from './styles/theme.ts'
import { ThemeProvider } from '@mui/material/styles'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
  <CssBaseline />
    <App />
  </ThemeProvider>
)
