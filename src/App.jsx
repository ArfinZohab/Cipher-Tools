import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextTransformTool from './components/TextTransformTool.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

export default function App({ mode, onToggleMode }) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          minHeight: '100vh',
          py: { xs: 2, sm: 3, md: 5 },
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2.5, md: 4 },
        }}
      >
        <Stack
          component="header"
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          <Box>
            <Typography component="h1" variant="h4" fontWeight={800}>
              CipherTools
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Transform text with focused cipher and encoding tools.
            </Typography>
          </Box>

          <ThemeToggle mode={mode} onToggleMode={onToggleMode} />
        </Stack>

        <TextTransformTool />
      </Container>
    </Box>
  );
}
