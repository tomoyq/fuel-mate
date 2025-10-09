import { Meta } from '@storybook/react-webpack5';
import { Card } from "@mui/material"
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';

import CustomCardHeader from './CardHeader';

const meta: Meta <typeof CustomCardHeader> = {
  title: "UI/CustomCardHeader",
  component: CustomCardHeader,
  parameters: {
    layout: 'centered',
  },
};
export default meta;

export const Primary = {
  render: () =>
    <Card sx={{width: '500px'}}>
        <CustomCardHeader
            Icon={<LocalGasStationIcon fontSize='large'/>}
            title='燃料データ入力'
        />,
    </Card> 
};
