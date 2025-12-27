import { useState, useMemo } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme, type ThemePreset } from './theme/theme';
import DashboardLayout from './layouts/DashboardLayout';
import Overview from './views/Overview';
import InputsForms from './views/InputsForms';
import DataShowcase from './views/DataShowcase';
import FeedbackShowcase from './views/FeedbackShowcase';
import NavigationShowcase from './views/NavigationShowcase';
import PricingShowcase from './views/PricingShowcase';
import ProfileShowcase from './views/ProfileShowcase';
import KanbanShowcase from './views/KanbanShowcase';

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [preset, setPreset] = useState<ThemePreset>('indigo');
  const [activeTab, setActiveTab] = useState(0);

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const activeTheme = useMemo(() => theme(mode, preset), [mode, preset]);

  const renderContent = () => {
    switch (activeTab) {
      case 0: return <Overview />;
      case 1: return <InputsForms />;
      case 2: return <DataShowcase />;
      case 3: return <FeedbackShowcase />;
      case 4: return <NavigationShowcase />;
      case 5: return <PricingShowcase />;
      case 6: return <ProfileShowcase />;
      case 7: return <KanbanShowcase />;
      default: return <Overview />;
    }
  };

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <DashboardLayout 
        mode={mode} 
        toggleTheme={toggleTheme} 
        preset={preset}
        setPreset={setPreset}
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      >
        {renderContent()}
      </DashboardLayout>
    </ThemeProvider>
  );
}

export default App;