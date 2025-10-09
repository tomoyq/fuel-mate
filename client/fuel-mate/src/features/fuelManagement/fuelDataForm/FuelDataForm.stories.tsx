import { Meta } from '@storybook/react-webpack5';
import { ThemeProvider } from '@mui/material/styles';

import { theme } from '../../../app/theme';
import { FuelDataForm } from './FuelDataForm';

const meta: Meta <typeof FuelDataForm> = {
  title: "FuelManagement/FuelDataForm",
  component: FuelDataForm,
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

export const Primary = {
  render: () =>
    <ThemeProvider theme={theme}>
      <FuelDataForm  />,
    </ThemeProvider>
};
