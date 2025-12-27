import { createTheme, alpha } from '@mui/material/styles';

export type ThemePreset = 'indigo' | 'nature' | 'sunset';

const presets = {
  indigo: {
    primary: '#6366f1',
    secondary: '#ec4899',
  },
  nature: {
    primary: '#10b981',
    secondary: '#3b82f6',
  },
  sunset: {
    primary: '#f59e0b',
    secondary: '#ef4444',
  }
};

const getDesignTokens = (mode: 'light' | 'dark', preset: ThemePreset = 'indigo') => ({
  palette: {
    mode,
    primary: {
      main: presets[preset].primary,
      contrastText: '#ffffff',
    },
    secondary: {
      main: presets[preset].secondary,
      contrastText: '#ffffff',
    },
    background: {
      default: mode === 'light' ? '#f8fafc' : '#0f172a',
      paper: mode === 'light' ? '#ffffff' : '#1e293b',
    },
    divider: mode === 'light' ? alpha('#000', 0.08) : alpha('#fff', 0.08),
    text: {
      primary: mode === 'light' ? '#1e293b' : '#f1f5f9',
      secondary: mode === 'light' ? '#64748b' : '#94a3b8',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", "system-ui", "-apple-system", sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: {
      textTransform: 'none' as const,
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid',
          borderColor: mode === 'light' ? alpha('#000', 0.05) : alpha('#fff', 0.05),
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: mode === 'light' ? alpha('#ffffff', 0.8) : alpha('#0f172a', 0.8),
          backdropFilter: 'blur(12px)',
          color: mode === 'light' ? '#1e293b' : '#f1f5f9',
          borderBottom: '1px solid',
          borderColor: mode === 'light' ? alpha('#000', 0.08) : alpha('#fff', 0.08),
          boxShadow: 'none',
        },
      },
    },
  },
});

export const theme = (mode: 'light' | 'dark', preset: ThemePreset = 'indigo') => createTheme(getDesignTokens(mode, preset));
