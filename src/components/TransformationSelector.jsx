import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

export default function TransformationSelector({ transformations, value, onChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel id="transformation-label">Transformation</InputLabel>
      <Select
        labelId="transformation-label"
        id="transformation"
        value={value}
        label="Transformation"
        onChange={(event) => onChange(event.target.value)}
      >
        {transformations.map((transformation) => (
          <MenuItem key={transformation.id} value={transformation.id}>
            {transformation.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
