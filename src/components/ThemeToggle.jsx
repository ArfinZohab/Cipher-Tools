import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

export default function ThemeToggle({ mode, onToggleMode }) {
  const isDark = mode === 'dark';

  return (
    <Tooltip title={isDark ? 'Use light theme' : 'Use dark theme'}>
      <IconButton
        color="primary"
        onClick={onToggleMode}
        aria-label={isDark ? 'Use light theme' : 'Use dark theme'}
        sx={{
          border: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper',
          flex: '0 0 auto',
          '&:hover': {
            bgcolor: 'action.hover',
          },
        }}
      >
        {isDark ? (
          <LightModeRoundedIcon sx={{ color: '#ffffff' }} />
        ) : (
          <DarkModeRoundedIcon sx={{ color: '#000000' }} />
        )}
      </IconButton>
    </Tooltip>
  );
}
