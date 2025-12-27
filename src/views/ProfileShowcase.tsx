import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  Avatar, 
  Button, 
  TextField, 
  Switch, 
  FormControlLabel, 
  Divider, 
  Stack,
  IconButton,
  Tabs,
  Tab,
  Card,
  CardContent
} from '@mui/material';
import { Camera, Mail, Phone, MapPin, Globe, Shield, Bell, Key } from 'lucide-react';

const ProfileShowcase: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>User Profile</Typography>
        <Typography color="text.secondary">Manage your personal information and account settings.</Typography>
      </Box>

      {/* Robust grid container setup */}
      <Grid container spacing={4} alignItems="stretch" sx={{ width: '100%', m: 0 }}>
        {/* Left Column: Avatar & Quick Info */}
        <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex' }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: 4, 
              textAlign: 'center', 
              width: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              height: '100%'
            }}
          >
            <Box sx={{ position: 'relative', display: 'inline-block', mb: 1 }}>
              <Avatar 
                src="https://i.pravatar.cc/150?u=12" 
                sx={{ 
                  width: 140, 
                  height: 140, 
                  mx: 'auto', 
                  border: '4px solid', 
                  borderColor: 'background.paper',
                  boxShadow: '0 0 0 2px #6366f1'
                }} 
              />
              <IconButton 
                sx={{ 
                  position: 'absolute', 
                  bottom: 8, 
                  right: 8, 
                  bgcolor: 'background.paper',
                  boxShadow: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { bgcolor: 'background.paper' }
                }}
                size="small"
              >
                <Camera size={18} />
              </IconButton>
            </Box>
            
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>Alex Thompson</Typography>
            <Typography variant="body2" color="text.secondary">Senior Product Designer</Typography>
            
            <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 3, mb: 1 }}>
              <Button variant="contained" disableElevation sx={{ borderRadius: 2 }}>Follow</Button>
              <Button variant="outlined" sx={{ borderRadius: 2 }}>Message</Button>
            </Stack>

            <Divider sx={{ my: 4 }} />

            <Stack spacing={2.5} textAlign="left">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: 'rgba(0,0,0,0.03)', display: 'flex' }}>
                  <Mail size={18} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>alex.t@example.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: 'rgba(0,0,0,0.03)', display: 'flex' }}>
                  <Phone size={18} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>+1 (555) 000-0000</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: 'rgba(0,0,0,0.03)', display: 'flex' }}>
                  <MapPin size={18} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>San Francisco, CA</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: 'rgba(0,0,0,0.03)', display: 'flex' }}>
                  <Globe size={18} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>design.alex.me</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Right Column: Settings Tabs */}
        <Grid size={{ xs: 12, md: 8 }} sx={{ display: 'flex' }}>
          <Paper 
            elevation={0}
            sx={{ 
              width: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              height: '100%'
            }}
          >
            <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(0,0,0,0.01)' }}>
              <Tabs 
                value={tabValue} 
                onChange={(_, v) => setTabValue(v)} 
                sx={{ 
                  px: 2,
                  '& .MuiTab-root': { py: 2, minHeight: 64 }
                }}
              >
                <Tab label="General" icon={<Globe size={18} />} iconPosition="start" />
                <Tab label="Security" icon={<Shield size={18} />} iconPosition="start" />
                <Tab label="Notifications" icon={<Bell size={18} />} iconPosition="start" />
              </Tabs>
            </Box>

            <Box sx={{ p: 4, flexGrow: 1 }}>
              {tabValue === 0 && (
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>General Information</Typography>
                    <Typography variant="body2" color="text.secondary">Basic details about your public profile.</Typography>
                  </Box>
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="First Name" defaultValue="Alex" variant="outlined" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Last Name" defaultValue="Thompson" variant="outlined" />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth label="Bio" multiline rows={5} placeholder="Tell us about yourself..." />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Work Phone" variant="outlined" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Personal Website" variant="outlined" />
                    </Grid>
                  </Grid>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2 }}>
                    <Button variant="contained" size="large" sx={{ px: 4, borderRadius: 2 }}>Save Changes</Button>
                  </Box>
                </Stack>
              )}

              {tabValue === 1 && (
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Security Settings</Typography>
                    <Typography variant="body2" color="text.secondary">Manage your password and account security.</Typography>
                  </Box>
                  
                  <Card variant="outlined" sx={{ borderRadius: 2, bgcolor: 'rgba(99, 102, 241, 0.03)', borderColor: 'rgba(99, 102, 241, 0.2)' }}>
                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primary.main', color: 'white', display: 'flex' }}>
                          <Shield size={24} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Two-Factor Authentication</Typography>
                          <Typography variant="body2" color="text.secondary">Add an extra layer of security to your account.</Typography>
                        </Box>
                      </Box>
                      <Switch defaultChecked />
                    </CardContent>
                  </Card>
                  
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth label="Current Password" type="password" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="New Password" type="password" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Confirm New Password" type="password" />
                    </Grid>
                  </Grid>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2 }}>
                    <Button variant="contained" size="large" sx={{ px: 4, borderRadius: 2 }}>Update Password</Button>
                  </Box>
                </Stack>
              )}

              {tabValue === 2 && (
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Notification Preferences</Typography>
                    <Typography variant="body2" color="text.secondary">Choose how you want to be notified.</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, textTransform: 'uppercase', color: 'text.secondary', letterSpacing: '0.05em' }}>Email Notifications</Typography>
                    <Stack spacing={1}>
                      <FormControlLabel control={<Switch defaultChecked />} label="Order updates" />
                      <FormControlLabel control={<Switch defaultChecked />} label="New messages" />
                      <FormControlLabel control={<Switch />} label="Marketing emails" />
                      <FormControlLabel control={<Switch defaultChecked />} label="Security alerts" />
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 1 }} />
                  
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, textTransform: 'uppercase', color: 'text.secondary', letterSpacing: '0.05em' }}>Browser Notifications</Typography>
                    <Stack spacing={1}>
                      <FormControlLabel control={<Switch defaultChecked />} label="System status" />
                      <FormControlLabel control={<Switch />} label="Chat sounds" />
                    </Stack>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2 }}>
                    <Button variant="contained" size="large" sx={{ px: 4, borderRadius: 2 }}>Save Preferences</Button>
                  </Box>
                </Stack>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfileShowcase;