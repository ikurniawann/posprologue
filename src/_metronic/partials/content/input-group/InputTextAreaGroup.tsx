import {
  ChangeEventHandler,
  FC,
  FocusEventHandler,
  HTMLInputTypeAttribute,
  TextareaHTMLAttributes,
} from 'react'

type Props = {
  label?: string | undefined
  value?: string | number | readonly string[] | undefined
  onChange?: ChangeEventHandler<HTMLTextAreaElement>
  onBlur?: FocusEventHandler<HTMLTextAreaElement>
  placeholder?: string | undefined
  name?: string | undefined
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
  rows?: number
  required?: boolean
  disabled?: boolean
}

const InputTextAreaGroup: FC<Props> = ({
  label,
  value,
  onChange,
  placeholder,
  name,
  onBlur,
  isValid,
  errorMessage,
  readOnly,
  rows,
  required = true,
  disabled,
}) => {
  return (
    <>
      {label && <label className={`${required ? 'required' : ''} form-label`}>{label}</label>}
      <textarea
        name={name}
        className='form-control mb-2'
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        readOnly={readOnly}
        rows={rows}
        disabled={disabled}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

export {InputTextAreaGroup}
