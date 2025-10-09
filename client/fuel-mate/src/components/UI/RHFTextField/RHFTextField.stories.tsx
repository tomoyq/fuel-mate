import { useEffect } from 'react';
import { Meta } from '@storybook/react-webpack5';
import { useForm } from "react-hook-form";

import '../../../index.css';
import RHFTextField from './RHFTextField';

const meta: Meta <typeof RHFTextField> = {
  title: "UI/RHFTextField",
  component: RHFTextField,
  parameters: {
    layout: 'centered',
  },
};
export default meta;

export const Primary = {
  render: () => {
    const { control } = useForm()
 
    return(
      <RHFTextField 
          control={control}
          name='demo'
          placeholder='demo'
          type='text'
          label='normal'
          description='descriptionが表示されます。'
      />
    )
  }
};

export const Error = {
  render: () => {
    const { control, setError } = useForm()
    
    useEffect (() => {
        setError('demo-error', {
            message: 'エラーメッセージが表示されます。'
        })
    }, [])
 
    return(
        <RHFTextField 
            control={control}
            name='demo-error'
            placeholder='demo-error'
            type='text'
            label='error'
            description='descriptionが表示されます。'
        />
    )
  }
};
