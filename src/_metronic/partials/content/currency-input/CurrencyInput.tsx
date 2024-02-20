import clsx from 'clsx'
import {ChangeEventHandler, FC, useMemo, useRef, useState} from 'react'

type Props = {
  label?: string | undefined
  value: string | number | readonly string[] | undefined
  onChange?: ChangeEventHandler<HTMLInputElement>
  placeholder?: string | undefined
  name?: string | undefined
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
  required?: boolean
  disabled?: boolean
  className?: string
}

const CurrencyInput: FC<Props> = ({
  label,
  value,
  onChange,
  placeholder,
  name,
  isValid,
  errorMessage,
  readOnly,
  required = true,
  disabled,
  className,
}) => {
  const [focus, setFocus] = useState(false)
  const inputRef = useRef<any>()

  const formattedInput = useMemo(() => {
    const tempValue = value?.toString().replaceAll(',', '')
    return Intl.NumberFormat('in-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 9,
    })
      .format(parseFloat(tempValue || '0'))
      .replace('Rp', '')
      .trim()
  }, [value])

  return (
    <>
      {label && <label className={`${required ? 'required' : ''} form-label`}>{label}</label>}
      <div className='position-relative'>
        <input
          name={name}
          ref={inputRef}
          className={clsx('form-control mb-2', className, {
            'opacity-0': !focus,
          })}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={() => {
            setFocus(false)
          }}
          readOnly={readOnly}
          disabled={disabled}
        />
        <input
          name={name}
          className={clsx('form-control top-0 start-0 end-0 bottom-0', className, {
            'position-absolute': !focus,
            'bg-transparent': focus,
            'border-0': focus,
          })}
          aria-readonly
          placeholder={placeholder}
          value={formattedInput}
          onClick={() => {
            setFocus(true)
            inputRef.current.focus()
          }}
          readOnly={true}
          disabled={disabled}
        />
      </div>
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

export {CurrencyInput}
