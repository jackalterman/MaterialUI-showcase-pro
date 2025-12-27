import React from 'react';
import { 
  Grid, 
  Paper, 
  Typography, 
  Box, 
  Stack, 
  TextField, 
  Button, 
  Checkbox, 
  FormControlLabel, 
  Switch, 
  Slider, 
  Autocomplete,
  ToggleButton,
  ToggleButtonGroup,
  Rating,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  RadioGroup,
  Radio,
  Chip,
  Divider,
  IconButton
} from '@mui/material';
import { Mail, User, Lock, Search, Heart, Share2, MoreVertical } from 'lucide-react';

const top100Films = [
  { label: 'The Shawshank Redemption', year: 1994 },
  { label: 'The Godfather', year: 1972 },
  { label: 'The Dark Knight', year: 2008 },
  { label: '12 Angry Men', year: 1957 },
];

const InputsForms: React.FC = () => {
  const [alignment, setAlignment] = React.useState('left');

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Forms & Inputs</Typography>
        <Typography color="text.secondary">Comprehensive collection of interactive components.</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Basic Inputs */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Text Fields</Typography>
            <Stack spacing={3}>
              <TextField fullWidth label="Full Name" placeholder="John Doe" variant="outlined" slotProps={{ input: { startAdornment: <User size={18} style={{marginRight: 8, opacity: 0.5}} /> } }} />
              <TextField fullWidth label="Email Address" type="email" variant="outlined" slotProps={{ input: { startAdornment: <Mail size={18} style={{marginRight: 8, opacity: 0.5}} /> } }} />
              <TextField fullWidth label="Password" type="password" variant="outlined" slotProps={{ input: { startAdornment: <Lock size={18} style={{marginRight: 8, opacity: 0.5}} /> } }} />
              <TextField fullWidth label="Search" variant="filled" slotProps={{ input: { endAdornment: <Search size={18} style={{opacity: 0.5}} /> } }} />
            </Stack>
          </Paper>
        </Grid>

        {/* Selections */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Selection & Autocomplete</Typography>
            <Stack spacing={3}>
              <Autocomplete
                options={top100Films}
                renderInput={(params) => <TextField {...params} label="Favorite Movie" />}
              />
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select label="Category" defaultValue={10}>
                  <MenuItem value={10}>Development</MenuItem>
                  <MenuItem value={20}>Design</MenuItem>
                  <MenuItem value={30}>Marketing</MenuItem>
                </Select>
              </FormControl>
              <Box>
                <Typography variant="subtitle2" gutterBottom>Interests</Typography>
                <Stack direction="row" spacing={1}>
                  <Chip label="React" onDelete={() => {}} color="primary" variant="outlined" />
                  <Chip label="TypeScript" onDelete={() => {}} color="primary" variant="outlined" />
                  <Chip label="MUI" onDelete={() => {}} color="primary" />
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Toggles & Sliders */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Toggles & Sliders</Typography>
            <Stack spacing={3}>
              <Stack direction="row" spacing={4}>
                <Stack>
                  <FormControlLabel control={<Switch defaultChecked />} label="Email Alerts" />
                  <FormControlLabel control={<Switch />} label="Push Notifications" />
                </Stack>
                <Stack>
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Remember Me" />
                  <FormControlLabel control={<Checkbox />} label="Auto Login" />
                </Stack>
              </Stack>
              <Divider />
              <Box>
                <Typography gutterBottom>Performance Threshold</Typography>
                <Slider defaultValue={70} valueLabelDisplay="auto" />
              </Box>
              <Box>
                <Typography gutterBottom>User Rating</Typography>
                <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Buttons & Actions */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Actions</Typography>
            <Stack spacing={3}>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button variant="contained" size="large">Create Account</Button>
                <Button variant="outlined" size="large">Cancel</Button>
                <Button variant="text" size="large" color="secondary">Learn More</Button>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <ToggleButtonGroup
                  value={alignment}
                  exclusive
                  onChange={(_, n) => n && setAlignment(n)}
                  size="small"
                >
                  <ToggleButton value="left">Left</ToggleButton>
                  <ToggleButton value="center">Center</ToggleButton>
                  <ToggleButton value="right">Right</ToggleButton>
                </ToggleButtonGroup>
                <Box sx={{ flexGrow: 1 }} />
                <IconButton color="primary"><Heart size={20} /></IconButton>
                <IconButton><Share2 size={20} /></IconButton>
                <IconButton><MoreVertical size={20} /></IconButton>
              </Stack>
              <Box>
                <Typography variant="subtitle2" gutterBottom>Radio Options</Typography>
                <RadioGroup row defaultValue="standard">
                  <FormControlLabel value="standard" control={<Radio />} label="Standard" />
                  <FormControlLabel value="express" control={<Radio />} label="Express" />
                  <FormControlLabel value="priority" control={<Radio />} label="Priority" />
                </RadioGroup>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default InputsForms;
