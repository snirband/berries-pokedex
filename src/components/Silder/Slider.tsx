import { useState } from 'react';
import { Slider, Box, Typography } from '@mui/material';

const steps = [
  { label: 'very-soft', value: 0 },
  { label: 'soft', value: 25 },
  { label: 'hard', value: 50 },
  { label: 'very-hard', value: 75 },
  { label: 'super-hard', value: 100},
]

  const getColor = (val: number) => {
    if (val < 50) return "#4CAF50"; // green
    if (val < 75) return "#FF9800"; // orange
    return "#F44336"; // red
  };

export default function VerticalSlider({
  onChange,
}: {
  existingLabels: Record<string,string>
  onChange: (value: string) => void
}) {
  const [value, setValue] = useState(-1)
  const handleChange = (_: Event, newValue: number) => {
    setValue(newValue)
    const chosenFilter = steps.find(step=>step.value===newValue)?.label
    if (chosenFilter) {
      onChange(chosenFilter)
    }
  }

  return (
    <Box
      sx={{
        height: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Slider
      sx={{color:getColor(value)}}
        orientation="vertical"
        value={value}
        onChange={handleChange}
        aria-label="Vertical Slider"
        min={0}
        max={100}
        step={25}
        marks={steps}
        valueLabelDisplay="auto"
      />
      <Box sx={{ ml: 3 }}>
        <Typography>
          {value===-1?'Showing all': steps.find(step=>step.value===value)?.label}
        </Typography>
      </Box>
    </Box>
  )
}
