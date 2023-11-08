import { ChangeEventHandler, FC, FocusEventHandler } from 'react'

type Props = {
  value?: string | number | readonly string[] | undefined
  onChange?: ChangeEventHandler<HTMLInputElement>
  onBlur?: FocusEventHandler<HTMLInputElement>
  name?: string | undefined
  readOnly?: boolean
  required?: boolean
  disabled?: boolean
  checked?: boolean
  id?: string
}

const Toggle: FC<Props> = ({checked, id, onChange, name, onBlur, readOnly, disabled}) => {
  return (
    <>
      <div className='form-check form-switch form-check-custom form-check-solid'>
        <input
          type='checkbox'
          id={id}
          className='form-check-input me-5'
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          readOnly={readOnly}
          disabled={disabled}
        />
        {name === 'Has Access' ? (
          <label className={`form-label text-warning`} htmlFor={id}>
            {name}
          </label>
        ) : name === 'Create' ? (
          <label className={`form-label text-success`} htmlFor={id}>
            {name}
          </label>
        ) : name === 'Update' ? (
          <label className={`form-label text-primary`} htmlFor={id}>
            {name}
          </label>
        ) : name === 'Delete' ? (
          <label className={`form-label text-danger`} htmlFor={id}>
            {name}
          </label>
        ) : (
          <label className={`form-label`} htmlFor={id}>
            {name}
          </label>
        )}
      </div>
    </>
  )
}

export { Toggle }

