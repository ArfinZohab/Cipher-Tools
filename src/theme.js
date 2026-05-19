import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode) {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#67e8f9' : '#0f766e',
      },
      secondary: {
        main: isDark ? '#fbbf24' : '#b45309',
      },
      background: {
        default: isDark ? '#101417' : '#f6f7f4',
        paper: isDark ? '#171d21' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f3f7f6' : '#17201f',
        secondary: isDark ? '#a7b4b0' : '#596866',
      },
      divider: isDark ? 'rgba(243, 247, 246, 0.12)' : 'rgba(23, 32, 31, 0.12)',
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily:
        'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      h4: {
        fontSize: '2rem',
        letterSpacing: 0,
      },
      button: {
        textTransform: 'none',
        fontWeight: 700,
      },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiButtonBase: {
        defaultProps: {
          disableRipple: false,
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
      },
    },
  });
}
