import React, { useState } from 'react';
import { 
  Box, 
  Drawer, 
  AppBar, 
  Toolbar, 
  List, 
  Typography, 
  Divider, 
  IconButton, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  useTheme,
  Tooltip,
  Menu,
  MenuItem,
  Paper,
  useMediaQuery,
  Button
} from '@mui/material';
import { 
  LayoutDashboard, 
  FormInput, 
  Database, 
  Bell, 
  Navigation, 
  CreditCard, 
  User, 
  Moon, 
  Sun,
  Menu as MenuIcon,
  Palette,
  Layout
} from 'lucide-react';
import { type ThemePreset } from '../theme/theme';

const drawerWidth = 260;

interface DashboardLayoutProps {
  children: React.ReactNode;
  mode: 'light' | 'dark';
  toggleTheme: () => void;
  preset: ThemePreset;
  setPreset: (preset: ThemePreset) => void;
  activeTab: number;
  setActiveTab: (tab: number) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  mode, 
  toggleTheme, 
  preset,
  setPreset,
  activeTab, 
  setActiveTab 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handlePresetMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePresetMenuClose = (newPreset?: ThemePreset) => {
    if (newPreset) setPreset(newPreset);
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Overview', icon: <LayoutDashboard size={20} />, id: 0 },
    { text: 'Task Board', icon: <Layout size={20} />, id: 7 },
    { text: 'Forms & Inputs', icon: <FormInput size={20} />, id: 1 },
    { text: 'Data Grid', icon: <Database size={20} />, id: 2 },
    { text: 'Feedback', icon: <Bell size={20} />, id: 3 },
    { text: 'Navigation', icon: <Navigation size={20} />, id: 4 },
    { text: 'Pricing Plans', icon: <CreditCard size={20} />, id: 5 },
    { text: 'User Profile', icon: <User size={20} />, id: 6 },
  ];

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ px: [2], display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box 
          sx={{ 
            width: 32, 
            height: 32, 
            borderRadius: 1.5, 
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(99, 102, 241, 0.4)'
          }}
        >
          M
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>
          MUI PRO
        </Typography>
      </Toolbar>
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={activeTab === item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (isMobile) setMobileOpen(false);
              }}
              sx={{
                borderRadius: 2,
                color: activeTab === item.id ? 'primary.main' : 'text.secondary',
                bgcolor: activeTab === item.id ? 'primary.lighter' : 'transparent',
                '&.Mui-selected': {
                  bgcolor: (_) => mode === 'light' ? 'rgba(99, 102, 241, 0.08)' : 'rgba(99, 102, 241, 0.16)',
                  '&:hover': {
                    bgcolor: (_) => mode === 'light' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(99, 102, 241, 0.2)',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: activeTab === item.id ? 700 : 500 }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ mt: 'auto', p: 2 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 2, 
            bgcolor: (_) => mode === 'light' ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', mb: 1, color: 'primary.main' }}>
            PRO VERSION
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.75rem', fontWeight: 500 }}>
            Unlock advanced charts, premium themes, and multi-user support.
          </Typography>
          <Button fullWidth variant="contained" size="small" disableElevation sx={{ borderRadius: 1.5, fontWeight: 700 }}>Upgrade Now</Button>
        </Paper>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', display: { xs: 'none', sm: 'block' } }}>
            {menuItems.find(i => i.id === activeTab)?.text}
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Theme Presets">
              <IconButton onClick={handlePresetMenuOpen} color="inherit">
                <Palette size={20} />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handlePresetMenuClose()}
              PaperProps={{
                elevation: 4,
                sx: { borderRadius: 2, mt: 1, minWidth: 180 }
              }}
            >
              <MenuItem onClick={() => handlePresetMenuClose('indigo')} selected={preset === 'indigo'}>Indigo (Default)</MenuItem>
              <MenuItem onClick={() => handlePresetMenuClose('nature')} selected={preset === 'nature'}>Nature (Green)</MenuItem>
              <MenuItem onClick={() => handlePresetMenuClose('sunset')} selected={preset === 'sunset'}>Sunset (Amber)</MenuItem>
            </Menu>

            <Tooltip title={mode === 'light' ? 'Switch to Dark' : 'Switch to Light'}>
              <IconButton onClick={toggleTheme} color="inherit">
                {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid', borderColor: 'divider' },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid', borderColor: 'divider' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          mt: '64px',
          overflowX: 'hidden'
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;