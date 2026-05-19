import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

export default function ModeSelector({ labels, value, onChange }) {
  const modes = [
    { id: 'cipher', label: labels.cipher },
    { id: 'decipher', label: labels.decipher },
  ];

  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      value={value}
      aria-label="Transformation direction"
      onChange={(_event, nextMode) => {
        if (nextMode) {
          onChange(nextMode);
        }
      }}
      sx={{
        maxWidth: { sm: 360 },
        '& .MuiToggleButton-root': {
          minHeight: 44,
          borderColor: 'divider',
          fontWeight: 700,
        },
      }}
    >
      {modes.map((mode) => (
        <ToggleButton key={mode.id} value={mode.id} aria-label={mode.label}>
          {mode.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
