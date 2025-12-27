import React from 'react';
import { Grid, Paper, Typography, Box, Stack, useTheme } from '@mui/material';
import { LineChart, BarChart, PieChart } from '@mui/x-charts';
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

const StatCard = ({ title, value, icon, color, trend }: any) => (
  <Paper sx={{ p: 3, height: '100%' }}>
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography variant="h4" sx={{ mt: 1, fontWeight: 800 }}>
          {value}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 0.5 }}>
          <TrendingUp size={16} color="#10b981" />
          <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 600 }}>
            {trend}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            vs last month
          </Typography>
        </Box>
      </Box>
      <Box sx={{ 
        p: 1.5, 
        borderRadius: 3, 
        bgcolor: `${color}.lighter`, 
        color: `${color}.main`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: (theme) => theme.palette.mode === 'light' ? `${color}15` : `${color}30`
      }}>
        {icon}
      </Box>
    </Stack>
  </Paper>
);

const Overview: React.FC = () => {
  const theme = useTheme();

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Dashboard Overview</Typography>
        <Typography color="text.secondary">Welcome back, let's see what's happening today.</Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Total Revenue" 
            value="$45,231" 
            icon={<DollarSign />} 
            color={theme.palette.primary.main}
            trend="+12.5%"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Active Users" 
            value="2,405" 
            icon={<Users />} 
            color={theme.palette.secondary.main}
            trend="+3.2%"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Total Sales" 
            value="1,240" 
            icon={<ShoppingCart />} 
            color="#f59e0b"
            trend="+18.4%"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Conversion Rate" 
            value="3.42%" 
            icon={<TrendingUp />} 
            color="#8b5cf6"
            trend="+2.1%"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom>Revenue Growth</Typography>
            <Box sx={{ width: '100%', height: 300 }}>
              <LineChart
                xAxis={[{ data: [1, 2, 3, 5, 8, 10, 12, 15] }]}
                series={[
                  {
                    data: [2, 5.5, 2, 8.5, 1.5, 5, 1, 4],
                    area: true,
                    color: theme.palette.primary.main,
                  },
                ]}
                margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
              />
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom>Source Distribution</Typography>
            <Box sx={{ width: '100%', height: 300 }}>
              <PieChart
                series={[
                  {
                    data: [
                      { id: 0, value: 10, label: 'Direct', color: theme.palette.primary.main },
                      { id: 1, value: 15, label: 'Social', color: theme.palette.secondary.main },
                      { id: 2, value: 20, label: 'Referral', color: '#f59e0b' },
                    ],
                    innerRadius: 60,
                    paddingAngle: 5,
                    cornerRadius: 5,
                  },
                ]}
              />
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Weekly Performance</Typography>
            <Box sx={{ width: '100%', height: 300 }}>
              <BarChart
                xAxis={[{ scaleType: 'band', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }]}
                series={[{ data: [4, 3, 5, 10, 8, 6, 4], color: theme.palette.secondary.main }]}
                height={300}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Overview;
