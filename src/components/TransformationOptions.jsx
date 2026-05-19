import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { PLAIN_ALPHABET, normalizeSubstitutionAlphabet } from '../transformations/index.js';

function formatShift(shift) {
  return shift > 0 ? `+${shift}` : `${shift}`;
}

function CaesarOptions({ options, onChange }) {
  const shift = Number(options.caesarShift ?? -3);
  const sign = shift < 0 ? '-' : '+';
  const amount = Math.abs(shift);

  const updateShift = (nextSign, nextAmount) => {
    const parsedAmount = Math.min(Math.max(Number(nextAmount) || 0, 0), 25);
    const nextShift = nextSign === '-' ? -parsedAmount : parsedAmount;

    onChange({ caesarShift: nextShift });
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'auto minmax(160px, 220px)' },
        gap: 1.5,
        alignItems: 'flex-start',
      }}
    >
      <ToggleButtonGroup
        exclusive
        value={sign}
        aria-label="Caesar shift direction"
        onChange={(_event, nextSign) => {
          if (nextSign) {
            updateShift(nextSign, amount);
          }
        }}
        sx={{
          width: { xs: '100%', sm: 160 },
          '& .MuiToggleButton-root': {
            flex: 1,
            minHeight: 44,
            minWidth: 56,
            borderColor: 'divider',
            fontWeight: 800,
          },
        }}
      >
        <ToggleButton value="-" aria-label="Negative shift">
          -
        </ToggleButton>
        <ToggleButton value="+" aria-label="Positive shift">
          +
        </ToggleButton>
      </ToggleButtonGroup>

      <TextField
        label="Shift amount"
        type="number"
        value={amount}
        onChange={(event) => updateShift(sign, event.target.value)}
        helperText={`Current shift: ${formatShift(shift)}`}
        inputProps={{ min: 0, max: 25, inputMode: 'numeric' }}
        fullWidth
      />
    </Box>
  );
}

function SubstitutionOptions({ options, onChange, optionError }) {
  const normalizedAlphabet = normalizeSubstitutionAlphabet(options.substitutionAlphabet);
  const showError = Boolean(optionError && normalizedAlphabet);

  return (
    <Stack spacing={1.5}>
      <Box>
        <Typography color="text.secondary" variant="caption">
          Plain alphabet
        </Typography>
        <Typography
          sx={{
            mt: 0.25,
            fontFamily: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace',
            overflowWrap: 'anywhere',
          }}
        >
          {PLAIN_ALPHABET}
        </Typography>
      </Box>

      <TextField
        label="Cipher alphabet"
        value={options.substitutionAlphabet}
        onChange={(event) => onChange({ substitutionAlphabet: event.target.value.toUpperCase() })}
        placeholder="ZYXWVUTSRQPONMLKJIHGFEDCBA"
        helperText={optionError || 'Enter the cipher alphabet in plain A-Z order.'}
        error={showError}
        fullWidth
        inputProps={{
          spellCheck: 'false',
        }}
        sx={{
          '& .MuiInputBase-input': {
            fontFamily: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace',
          },
        }}
      />
    </Stack>
  );
}

function AffineOptions({ options, onChange, optionError }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(160px, 220px))' },
        gap: 1.5,
        alignItems: 'flex-start',
      }}
    >
      <TextField
        label="Multiplier key"
        type="number"
        value={options.affineMultiplier}
        onChange={(event) => onChange({ affineMultiplier: event.target.value })}
        helperText="Use a value coprime with 26."
        error={Boolean(optionError)}
        inputProps={{ min: 1, max: 25, inputMode: 'numeric' }}
        fullWidth
      />

      <TextField
        label="Shift key"
        type="number"
        value={options.affineShift}
        onChange={(event) => onChange({ affineShift: event.target.value })}
        helperText={optionError || 'Classic default is 8.'}
        error={Boolean(optionError)}
        inputProps={{ min: 0, max: 25, inputMode: 'numeric' }}
        fullWidth
      />
    </Box>
  );
}

function RailFenceOptions({ options, onChange, optionError }) {
  return (
    <TextField
      label="Rail key"
      type="number"
      value={options.railFenceKey}
      onChange={(event) => onChange({ railFenceKey: event.target.value })}
      helperText={optionError || 'Number of rails used for the zigzag pattern.'}
      error={Boolean(optionError)}
      inputProps={{ min: 2, inputMode: 'numeric' }}
      sx={{ maxWidth: { sm: 260 } }}
      fullWidth
    />
  );
}

export default function TransformationOptions({
  selectedTransformation,
  options,
  onChange,
  optionError,
}) {
  if (selectedTransformation === 'caesar') {
    return <CaesarOptions options={options} onChange={onChange} />;
  }

  if (selectedTransformation === 'substitution') {
    return (
      <SubstitutionOptions options={options} onChange={onChange} optionError={optionError} />
    );
  }

  if (selectedTransformation === 'affine') {
    return <AffineOptions options={options} onChange={onChange} optionError={optionError} />;
  }

  if (selectedTransformation === 'rail-fence') {
    return <RailFenceOptions options={options} onChange={onChange} optionError={optionError} />;
  }

  return null;
}
