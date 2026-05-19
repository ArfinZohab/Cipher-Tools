import React from 'react';
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ModeSelector from './ModeSelector.jsx';
import TransformationOptions from './TransformationOptions.jsx';
import TransformationSelector from './TransformationSelector.jsx';
import {
  applyTransformation,
  getTransformation,
  getTransformationOptionError,
  transformations,
} from '../transformations/index.js';

const directionContent = {
  cipher: {
    modeLabels: {
      cipher: 'Cipher',
      decipher: 'Decipher',
    },
    cipher: {
      hint: 'Paste plain text to cipher it.',
      inputLabel: 'Plain text',
      inputPlaceholder: 'Paste plain text',
      outputLabel: 'Cyphered text',
      outputPlaceholder: 'Cyphered text will appear here',
    },
    decipher: {
      hint: 'Paste cyphered text to decipher it.',
      inputLabel: 'Cyphered text',
      inputPlaceholder: 'Paste cyphered text',
      outputLabel: 'Plain text',
      outputPlaceholder: 'Plain text will appear here',
    },
  },
  encoding: {
    modeLabels: {
      cipher: 'Encode',
      decipher: 'Decode',
    },
    cipher: {
      hint: 'Paste plain text to encode it.',
      inputLabel: 'Plain text',
      inputPlaceholder: 'Paste plain text',
      outputLabel: 'Encoded text',
      outputPlaceholder: 'Encoded text will appear here',
    },
    decipher: {
      hint: 'Paste encoded text to decode it.',
      inputLabel: 'Encoded text',
      inputPlaceholder: 'Paste encoded text',
      outputLabel: 'Plain text',
      outputPlaceholder: 'Plain text will appear here',
    },
  },
};

export default function TextTransformTool() {
  const [input, setInput] = React.useState('');
  const [mode, setMode] = React.useState('cipher');
  const [selectedTransformation, setSelectedTransformation] = React.useState(transformations[0].id);
  const [transformationOptions, setTransformationOptions] = React.useState({
    affineMultiplier: 5,
    affineShift: 8,
    caesarShift: -3,
    railFenceKey: 3,
    substitutionAlphabet: '',
  });
  const [copyNoticeOpen, setCopyNoticeOpen] = React.useState(false);

  const optionError = React.useMemo(() => {
    return getTransformationOptionError(selectedTransformation, transformationOptions);
  }, [selectedTransformation, transformationOptions]);

  const output = React.useMemo(() => {
    if (optionError) {
      return '';
    }

    return applyTransformation(selectedTransformation, mode, input, transformationOptions);
  }, [input, mode, optionError, selectedTransformation, transformationOptions]);

  const selectedTransformationConfig = getTransformation(selectedTransformation);
  const contentGroup = directionContent[selectedTransformationConfig.category] ?? directionContent.cipher;
  const content = contentGroup[mode];

  const handleOptionsChange = React.useCallback((nextOptions) => {
    setTransformationOptions((currentOptions) => ({
      ...currentOptions,
      ...nextOptions,
    }));
  }, []);

  const handleCopy = async () => {
    if (!output) {
      return;
    }

    await navigator.clipboard.writeText(output);
    setCopyNoticeOpen(true);
  };

  const handleSwapDirection = () => {
    if (!output) {
      return;
    }

    setInput(output);
    setMode((currentMode) => (currentMode === 'cipher' ? 'decipher' : 'cipher'));
  };

  const hasInput = input.length > 0;

  return (
    <Paper
      elevation={0}
      sx={{
        border: 1,
        borderColor: 'divider',
        p: { xs: 2, sm: 3 },
      }}
    >
      <Stack spacing={3}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(220px, 320px) auto' },
            gap: 2,
            alignItems: 'center',
          }}
        >
          <TransformationSelector
            transformations={transformations}
            value={selectedTransformation}
            onChange={setSelectedTransformation}
          />

          <Stack
            direction="row"
            spacing={1}
            justifyContent={{ xs: 'stretch', md: 'flex-end' }}
            sx={{ minWidth: 0 }}
          >
            <Tooltip title="Clear input">
              <span>
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<ClearRoundedIcon />}
                  onClick={() => setInput('')}
                  disabled={!hasInput}
                  sx={{ width: { xs: '100%', sm: 'auto' }, minHeight: 44 }}
                >
                  Clear
                </Button>
              </span>
            </Tooltip>
          </Stack>
        </Box>

        <TransformationOptions
          selectedTransformation={selectedTransformation}
          options={transformationOptions}
          onChange={handleOptionsChange}
          optionError={optionError}
        />

        <Divider />

        <Stack spacing={1}>
          <ModeSelector labels={contentGroup.modeLabels} value={mode} onChange={setMode} />
          <Typography color="text.secondary" variant="body2">
            {content.hint}
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr' },
            gap: { xs: 2, md: 2 },
            alignItems: 'stretch',
          }}
        >
          <Stack spacing={1}>
            <Typography component="label" htmlFor="plain-text" variant="subtitle2">
              {content.inputLabel}
            </Typography>
            <TextField
              id="plain-text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={content.inputPlaceholder}
              multiline
              minRows={10}
              fullWidth
              inputProps={{ spellCheck: 'false' }}
            />
          </Stack>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pt: { xs: 0, md: 3.75 },
            }}
          >
            <Tooltip title="Swap direction">
              <span>
                <IconButton
                  color="primary"
                  onClick={handleSwapDirection}
                  disabled={!output}
                  aria-label="Swap text and direction"
                  sx={{
                    border: 1,
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    transform: { xs: 'rotate(90deg)', md: 'none' },
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  <SwapHorizRoundedIcon />
                </IconButton>
              </span>
            </Tooltip>
          </Box>

          <Stack spacing={1}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
              <Typography component="label" htmlFor="transformed-text" variant="subtitle2">
                {content.outputLabel}
              </Typography>

              <Tooltip title="Copy generated text">
                <span>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={handleCopy}
                    disabled={!output}
                    aria-label="Copy generated text"
                    sx={{
                      border: 1,
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <ContentCopyRoundedIcon fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>
            </Stack>

            <TextField
              id="transformed-text"
              value={output}
              placeholder={content.outputPlaceholder}
              multiline
              minRows={10}
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Stack>
        </Box>

        <Divider />

        <Stack spacing={0.75}>
          <Typography variant="subtitle2">About {selectedTransformationConfig.label}</Typography>
          <Typography color="text.secondary" variant="body2">
            {selectedTransformationConfig.description}
          </Typography>
        </Stack>
      </Stack>

      <Snackbar
        open={copyNoticeOpen}
        autoHideDuration={1800}
        onClose={() => setCopyNoticeOpen(false)}
        message="Copied"
      />
    </Paper>
  );
}
