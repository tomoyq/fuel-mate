import { useForm, SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Button,
} from "@mui/material";
import * as z from "zod";
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';

import '../../../index.css';
import { RHFTextField } from "../../../components/UI";
import { CardForm } from "../../../components/UI/Card/Card";

//z.coerce.numberを使って入力値が数値型になるようにする
const FuelDataSchema = z.object({
  //燃費
  FuelEconomy: z.coerce.number({message: '数値を入力して下さい。'})
  .positive({message: '有効な数字を入力してください。'}),
  //残量
  RemainingFuel: z.coerce.number({message: '数値を入力して下さい。'})
  .int({message: '整数で入力してください。'})
  .min(1, {message: '1以上の整数で入力してください。'}),
  //タンク容量
  TankCapacity: z.coerce.number({message: '数値を入力して下さい。'})
  .int({message: '整数で入力してください。'})
  .min(1, {message: '1以上の整数で入力してください。'}),
}).required();

type FuelData = z.infer<typeof FuelDataSchema>;

export const FuelDataForm = () => {
  const {
    handleSubmit,
    control,
    reset,
  } = useForm({
    resolver: zodResolver(FuelDataSchema),
    defaultValues: {
      "FuelEconomy": '',
      "TankCapacity": '',
      "RemainingFuel": '',
    },
    criteriaMode: 'all',
  })
  const onSubmit: SubmitHandler<FuelData> = (data) => {
    console.log(data)
    reset({
      "FuelEconomy": '',
      "TankCapacity": '',
      "RemainingFuel": '',
    })
  };

  return (
    <CardForm 
      handleSubmit={handleSubmit(onSubmit)}
      cardAction={<Button
                    size="large"
                    variant="contained"
                    type="submit"
                    style={{backgroundImage: 'var(--gradient-color)'}}
                    startIcon={
                      <CalculateOutlinedIcon />
                    }
                  >
                    計算する
                  </Button>}
      Icon={<LocalGasStationOutlinedIcon
              fontSize="large"
              color="success"
            />}
      title={'燃料データ入力'}
    >
      {
        <>
          <RHFTextField
            name="FuelEconomy"
            control={control}
            placeholder="例: 15.2"
            type="number"
            label="平均燃費(km/L)"
            description="走行可能距離の計算に使用されます。"
          />

          <RHFTextField 
            name="RemainingFuel"
            control={control}
            placeholder="例: 5"
            type="number"
            label="残りの燃料(メーターの目盛り数)"
            description="走行可能距離の計算に使用されます。"
          />

          <RHFTextField 
            name="TankCapacity"
            control={control}
            placeholder="例: 50"
            type="number"
            label="燃料タンク容量(L)"
            description="満タン時の燃料タンク容量"
          />
        </>
      }
    </CardForm>
  )
}
