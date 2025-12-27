import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions, 
  Button, 
  Stack, 
  Switch, 
  Divider,
  Chip,
  alpha
} from '@mui/material';
import { Check, Star } from 'lucide-react';

const tiers = [
  {
    title: 'Starter',
    price: '0',
    description: 'Perfect for side projects and learning.',
    features: [
      'Up to 3 projects',
      'Basic analytics',
      'Community support',
      '1GB storage',
    ],
    buttonText: 'Get Started',
    buttonVariant: 'outlined',
  },
  {
    title: 'Pro',
    subheader: 'Most Popular',
    price: '49',
    description: 'Advanced features for scaling your business.',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority email support',
      '20GB storage',
      'Custom domains',
      'API access',
    ],
    buttonText: 'Upgrade Now',
    buttonVariant: 'contained',
    popular: true,
  },
  {
    title: 'Enterprise',
    price: '199',
    description: 'Dedicated resources for large organizations.',
    features: [
      'Custom SLAs',
      'Dedicated account manager',
      'White-labeling',
      'Unlimited storage',
      'SSO & SAML',
      '24/7 Phone support',
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outlined',
  },
];

const PricingShowcase: React.FC = () => {
  const [annually, setAnnually] = useState(true);

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Simple, Transparent Pricing</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Choose the plan that's right for you. No hidden fees.
        </Typography>
        
        <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
          <Typography 
            variant="body2" 
            component="span"
            color={!annually ? 'text.primary' : 'text.secondary'} 
            sx={{ fontWeight: !annually ? 700 : 400 }}
          >
            Monthly
          </Typography>
          <Switch checked={annually} onChange={() => setAnnually(!annually)} color="primary" />
          <Typography 
            variant="body2" 
            component="span"
            color={annually ? 'text.primary' : 'text.secondary'} 
            sx={{ 
              fontWeight: annually ? 700 : 400,
              display: 'flex',
              alignItems: 'center'
            }}
          >
            Annually <Chip label="Save 20%" size="small" color="success" sx={{ ml: 1, height: 20, fontSize: '0.625rem', fontWeight: 700 }} />
          </Typography>
        </Stack>
      </Box>

      {/* pt: 8 and overflow: visible on the container as well just in case */}
      <Grid container spacing={4} alignItems="stretch" justifyContent="center" sx={{ pt: 10, pb: 4 }}>
        {tiers.map((tier) => (
          <Grid size={{ xs: 12, md: 4 }} key={tier.title}>
            <Card 
              elevation={tier.popular ? 8 : 1}
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                position: 'relative',
                borderRadius: 4,
                border: '1px solid',
                borderColor: tier.popular ? 'primary.main' : 'divider',
                overflow: 'visible', // CRITICAL FIX: Allows the badge to peek out
                transform: tier.popular ? { md: 'scale(1.05)' } : 'none',
                zIndex: tier.popular ? 2 : 1,
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: tier.popular ? { md: 'scale(1.08)' } : 'translateY(-8px)',
                  boxShadow: (theme) => theme.shadows[10],
                  zIndex: 10
                }
              }}
            >
              {tier.popular && (
                <Box sx={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: '50%', 
                  transform: 'translate(-50%, -50%)',
                  bgcolor: 'primary.main',
                  color: 'white',
                  px: 3,
                  py: 1,
                  borderRadius: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                  boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)',
                  whiteSpace: 'nowrap',
                  zIndex: 5
                }}>
                  <Star size={14} fill="currentColor" />
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.7rem' }}>
                    Most Popular
                  </Typography>
                </Box>
              )}
              <CardContent sx={{ p: 4, flexGrow: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {tier.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', my: 2 }}>
                  <Typography variant="h3" sx={{ fontWeight: 800 }}>
                    ${annually ? Math.floor(parseInt(tier.price) * 0.8) : tier.price}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ ml: 1 }}>
                    /mo
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                  {tier.description}
                </Typography>
                <Divider sx={{ my: 3 }} />
                <Stack spacing={2}>
                  {tier.features.map((feature) => (
                    <Box key={feature} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        bgcolor: (theme) => alpha(theme.palette.success.main, 0.1),
                        color: 'success.main',
                        borderRadius: '50%',
                        p: 0.5
                      }}>
                        <Check size={14} strokeWidth={3} />
                      </Box>
                      <Typography variant="body2">{feature}</Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
              <CardActions sx={{ p: 4, pt: 0 }}>
                <Button 
                  fullWidth 
                  variant={tier.buttonVariant as any} 
                  color="primary" 
                  size="large"
                  sx={{ 
                    py: 1.5,
                    fontWeight: 800,
                    borderRadius: 2,
                    boxShadow: tier.popular ? 4 : 'none'
                  }}
                >
                  {tier.buttonText}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PricingShowcase;