import React from "react";
import {
    CardHeader,
    Typography,
} from "@mui/material"

import styles from './CardHeader.module.css'

export type CardHeaderProps = {
    //Icon node(font size, colorはpropsに渡す際に調整)
    Icon: React.ReactNode,
    title: string,
}

const CustomCardHeader = (props: CardHeaderProps) => {
    return (
        <CardHeader 
            title={
                <div className={styles.title}>
                    {props.Icon}
                    <Typography className={styles.paragraph} variant="h5">
                        {props.title}
                    </Typography>
                </div>
            }
        />
    );
};

export default CustomCardHeader