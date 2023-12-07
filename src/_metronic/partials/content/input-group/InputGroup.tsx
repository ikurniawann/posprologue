import {ChangeEventHandler, FC, FocusEventHandler, HTMLInputTypeAttribute} from 'react'

type Props = {
  label?: string | undefined
  value?: string | number | readonly string[] | undefined
  onChange?: ChangeEventHandler<HTMLInputElement>
  onBlur?: FocusEventHandler<HTMLInputElement>
  placeholder?: string | undefined
  name?: string | undefined
  type?: HTMLInputTypeAttribute | undefined
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
  required?: boolean
  disabled?: boolean
}

const InputGroup: FC<Props> = ({
  label,
  value,
  onChange,
  placeholder,
  name,
  type,
  onBlur,
  isValid,
  errorMessage,
  readOnly,
  required = true,
  disabled,
}) => {
  return (
    <>
      {label && <label className={`${required ? 'required' : ''} form-label`}>{label}</label>}
      <input
        type={type}
        name={name}
        className='form-control mb-2'
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        readOnly={readOnly}
        disabled={disabled}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

const InputGroupFilled: FC<Props> = ({
  label,
  value,
  onChange,
  placeholder,
  name,
  type,
  onBlur,
  isValid,
  errorMessage,
  readOnly,
  required = true,
  disabled,
}) => {
  return (
    <>
      {label && <label className={`${required ? 'required' : ''} form-label`}>{label}</label>}
      <input
        type={type}
        name={name}
        className='form-control form-control-solid'
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        readOnly={readOnly}
        disabled={disabled}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

export {InputGroup, InputGroupFilled}
