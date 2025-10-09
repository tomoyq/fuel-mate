import { useController, UseControllerProps } from "react-hook-form"

import styles from './RHFTextField.module.css'

type Inputs = {
    placeholder: string,
    type: 'text' | 'number',
    label: string,
    description?: string,
}

const RHFTextField = (props: UseControllerProps<any> & Inputs) => {
  const { field, fieldState } = useController(props)

  return (
    <div className={styles.textField}>
      <label htmlFor={field.name}>
        <small>{props.label}</small>
        <input
          className={`${styles.input} ${fieldState.error ? styles.errorInput : ''}`}
          type={props.type}
          placeholder={props.placeholder}
          {...field}
        />
      </label>
      <label
        className={fieldState.error ? styles.errorLabel : styles.label}
        htmlFor={field.name}
      >
        <small>{fieldState.error ? fieldState.error.message : props?.description}</small>
      </label>
    </div>
  )
}

export default RHFTextField