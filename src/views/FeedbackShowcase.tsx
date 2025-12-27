import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Alert, 
  Stack, 
  Button, 
  Snackbar, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogContentText, 
  DialogActions,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Card,
  CardContent,
  IconButton
} from '@mui/material';
import { X, CheckCircle, Info, AlertTriangle, AlertOctagon } from 'lucide-react';

const FeedbackShowcase: React.FC = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [loading, setLoading] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Feedback & Feedback</Typography>
        <Typography color="text.secondary">Keep your users informed with meaningful responses.</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Alerts */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Contextual Alerts</Typography>
            <Stack spacing={2}>
              <Alert icon={<CheckCircle size={18} />} severity="success" variant="filled">
                Data synchronized successfully with the cloud.
              </Alert>
              <Alert icon={<Info size={18} />} severity="info" variant="outlined">
                A new version of the dashboard is available.
              </Alert>
              <Alert icon={<AlertTriangle size={18} />} severity="warning">
                Your subscription will expire in 3 days.
              </Alert>
              <Alert icon={<AlertOctagon size={18} />} severity="error">
                Failed to process the transaction. Please try again.
              </Alert>
            </Stack>
          </Paper>
        </Grid>

        {/* Overlays */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Interactive Overlays</Typography>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button variant="contained" color="primary" onClick={() => setOpenDialog(true)}>
                  Launch Dialog
                </Button>
                <Button variant="outlined" color="primary" onClick={() => setOpenSnackbar(true)}>
                  Show Snackbar
                </Button>
              </Box>

              <Box>
                <Typography variant="subtitle2" gutterBottom>Circular Loading</Typography>
                <Stack direction="row" spacing={3} alignItems="center">
                  <CircularProgress size={30} />
                  <CircularProgress color="secondary" size={30} />
                  <CircularProgress color="success" size={30} />
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" gutterBottom>Linear Loading</Typography>
                <LinearProgress />
                <LinearProgress color="secondary" sx={{ mt: 1 }} />
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Skeletons */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Content Loading (Skeletons)</Typography>
              <Button size="small" variant="outlined" onClick={triggerLoading} disabled={loading}>
                {loading ? 'Loading...' : 'Simulate Loading'}
              </Button>
            </Box>
            <Grid container spacing={3}>
              {[1, 2, 3].map((i) => (
                <Grid size={{ xs: 12, md: 4 }} key={i}>
                  <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
                    {loading ? (
                      <Skeleton variant="rectangular" height={140} animation="wave" />
                    ) : (
                      <Box sx={{ height: 140, bgcolor: 'primary.light', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                        <Typography variant="h4">#{i}</Typography>
                      </Box>
                    )}
                    <CardContent>
                      {loading ? (
                        <React.Fragment>
                          <Skeleton animation="wave" height={10} style={{ marginBottom: 6 }} />
                          <Skeleton animation="wave" height={10} width="80%" />
                        </React.Fragment>
                      ) : (
                        <React.Fragment>
                          <Typography variant="h6" gutterBottom>Project Title {i}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            This is a description of the project that is currently being showcased in this grid.
                          </Typography>
                        </React.Fragment>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Action</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to perform this action? This operation cannot be undone and will affect all connected systems.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit">Cancel</Button>
          <Button onClick={() => setOpenDialog(false)} variant="contained" color="error">Delete Everything</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        message="System update complete"
        action={
          <IconButton size="small" color="inherit" onClick={() => setOpenSnackbar(false)}>
            <X size={18} />
          </IconButton>
        }
      />
    </Box>
  );
};

export default FeedbackShowcase;
