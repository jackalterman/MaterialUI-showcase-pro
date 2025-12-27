import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stepper, 
  Step, 
  StepLabel, 
  StepContent, 
  Button, 
  Tabs, 
  Tab, 
  Breadcrumbs, 
  Link,
  Stack,
  Pagination,
  Divider
} from '@mui/material';
import { Home, Layers, ChevronRight } from 'lucide-react';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what works best with your
              customers and learn how to enhance your ads using features like ad
              extensions. If you run into any problems with your campaign, feel
              free to reach out to our support team.`,
  },
];

const NavigationShowcase: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [tabValue, setTabValue] = useState(0);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleReset = () => setActiveStep(0);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Navigation</Typography>
        <Typography color="text.secondary">Guides and structures for complex user journeys.</Typography>
      </Box>

      <Stack spacing={3}>
        {/* Breadcrumbs */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Breadcrumbs</Typography>
          <Breadcrumbs separator={<ChevronRight size={14} />}>
            <Link underline="hover" sx={{ display: 'flex', alignItems: 'center' }} color="inherit" href="/">
              <Home size={16} style={{ marginRight: 8 }} /> MUI Pro
            </Link>
            <Link underline="hover" sx={{ display: 'flex', alignItems: 'center' }} color="inherit" href="#">
              <Layers size={16} style={{ marginRight: 8 }} /> Components
            </Link>
            <Typography color="text.primary">Navigation</Typography>
          </Breadcrumbs>
        </Paper>

        {/* Stepper */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Vertical Stepper</Typography>
          <Stepper activeStep={activeStep} orientation="vertical">
            {steps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel
                  optional={
                    index === 2 ? (
                      <Typography variant="caption">Last step</Typography>
                    ) : null
                  }
                >
                  {step.label}
                </StepLabel>
                <StepContent>
                  <Typography>{step.description}</Typography>
                  <Box sx={{ mb: 2 }}>
                    <div>
                      <Button
                        variant="contained"
                        onClick={handleNext}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        {index === steps.length - 1 ? 'Finish' : 'Continue'}
                      </Button>
                      <Button
                        disabled={index === 0}
                        onClick={handleBack}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Back
                      </Button>
                    </div>
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
          {activeStep === steps.length && (
            <Paper square elevation={0} sx={{ p: 3 }}>
              <Typography>All steps completed - you&apos;re finished</Typography>
              <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
                Reset
              </Button>
            </Paper>
          )}
        </Paper>

        {/* Tabs & Pagination */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Context Switching (Tabs)</Typography>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
              <Tab label="Profile" />
              <Tab label="Settings" />
              <Tab label="Account" />
            </Tabs>
          </Box>
          <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, mb: 3 }}>
            <Typography>Content for Tab {tabValue + 1}</Typography>
          </Box>
          
          <Divider sx={{ my: 3 }} />
          
          <Typography variant="h6" gutterBottom>Data Browsing (Pagination)</Typography>
          <Pagination count={10} color="primary" />
        </Paper>
      </Stack>
    </Box>
  );
};

export default NavigationShowcase;
