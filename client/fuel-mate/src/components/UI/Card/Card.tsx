import React from "react";
import {
  Card as MUICard,
  CardActions,
  CardContent,
} from "@mui/material";

import styles from "./Card.module.css"
import { CustomCardHeader } from '../index'
import { CardHeaderProps } from '../CardHeader/CardHeader'

type CardProps = {
    //表示するコンポーネント(複数可)
    children: React.ReactElement |React.ReactElement[],
    //ボタンを設置する場合は必要(muiのCardActionでラップする)
    cardAction?: React.ReactElement,
}

type CardFormProps = {
    handleSubmit: React.FormEventHandler<HTMLFormElement>,
}

export const CardForm: React.FC<CardProps & CardHeaderProps & CardFormProps> = ({
    children,
    cardAction,
    Icon,
    title,
    handleSubmit,
}) => {
    return (
        <MUICard className={styles.card} sx={{borderRadius: '15px'}}>
            <CustomCardHeader 
                Icon={Icon}
                title={title}
            />
            <CardContent>
                <form onSubmit={handleSubmit}>
                    {children}

                    {cardAction ? 
                        <CardActions className={styles.cardAction}>
                            {cardAction}
                        </CardActions>
                    : 
                        <></>
                    }
                </form>
            </CardContent>
        </MUICard>
    )
}