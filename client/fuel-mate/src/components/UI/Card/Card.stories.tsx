import { Meta } from '@storybook/react-webpack5';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';

import { CardForm } from './Card';

const CardFormMeta: Meta <typeof CardForm> = {
  title: "UI/CardForm",
  component: CardForm,
  parameters: {
    layout: 'fullscreen',
  },
};

export default CardFormMeta;

export const Primary = {
  render: () => {
    return(
        <CardForm 
          handleSubmit={() => console.log('test')}
          cardAction={<button>テストです</button>}
          Icon={<LocalGasStationIcon color="primary"/>}
          title={'テストです'}
        >
          {<div>
              <p>テストです</p>
            </div>
          }
        </CardForm>
    )
  }
};
