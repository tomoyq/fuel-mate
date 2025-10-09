import React from 'react';
import { ThemeProvider } from '@mui/material/styles';

import './App.css';
import { theme } from './theme';
import { FuelDataForm } from '../features/fuelManagement/fuelDataForm/FuelDataForm';

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <FuelDataForm />
      </div>
    </ThemeProvider>
  );
}

export default App;
