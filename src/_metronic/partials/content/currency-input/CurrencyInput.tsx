import { REGEX_NUMERIC } from '@/app/modules/product-price/product-price-list/table/columns/ProductHppCell'
import clsx from 'clsx'
import { ChangeEventHandler, FC, forwardRef, useMemo, useRef, useState } from 'react'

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

type PropsRef = {
  label?: string | undefined
  onChange?: ChangeEventHandler<HTMLInputElement>
  placeholder?: string | undefined
  name?: string | undefined
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
  required?: boolean
  disabled?: boolean
  className?: string
  defaultValue?: string | number | readonly string[] | undefined
  inputRef?: any
}

const CurrencyInputRef: FC<PropsRef> = ({
  label,
  onChange,
  defaultValue,
  placeholder,
  name,
  isValid,
  errorMessage,
  readOnly,
  required = true,
  disabled,
  className,
  inputRef,
}) => {
  const [focus, setFocus] = useState(false)

  const formatRef = useRef<any>(null)

  const formattedDefaultValue = useMemo(() => {
    const replaceDot = defaultValue?.toString().replaceAll('.', '')
    return replaceDot?.replaceAll(',', '.')
  }, [defaultValue])

  // const formattedInput = useMemo(() => {
  //   const tempValue = value?.toString().replaceAll(',', '')
  //   return Intl.NumberFormat('in-ID', {
  //     style: 'currency',
  //     currency: 'IDR',
  //     maximumFractionDigits: 9,
  //   })
  //     .format(parseFloat(tempValue || '0'))
  //     .replace('Rp', '')
  //     .trim()
  // }, [value])

  const formatInput = (value: any) => {
    const tempValue = value?.toString()
    return Intl.NumberFormat('in-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 9,
    })
      .format(parseFloat(tempValue || '0'))
      .replace('Rp', '')
      .trim()
  }

  const internalOnChange = (str: any) => {
    let price = str
    if (price?.length) {
      // price = price?.replaceAll(REGEX_NUMERIC, '')
      try {
        let intPrice = parseFloat(price)
        if (isNaN(intPrice)) {
          throw Error('')
        }
      } catch (error) {
        // inputRef.current.value = '0'
        price = '0'
      }
    }

    formatRef.current.value = formatInput(price || '0')
  }

  return (
    <>
      {label && (
        <label
          className={clsx('form-label', {
            required: required,
          })}
        >
          {label}
        </label>
      )}
      <div className='position-relative'>
        <input
          name={name}
          ref={inputRef}
          className={clsx('form-control z-index-1', className, {
            'opacity-0': !focus,
            // 'position-absolute': focus,
            'mb-2': !isValid && errorMessage,
          })}
          placeholder={placeholder}
          defaultValue={formattedDefaultValue}
          onChange={(e) => {
            onChange?.(e)
            internalOnChange(e.target.value)
          }}
          onBlur={() => {
            formatRef.current.value = formatInput(inputRef.current.value)
            setFocus(false)
          }}
          readOnly={readOnly}
          disabled={disabled}
        />
        <input
          name={name}
          className={clsx('form-control start-0 end-0 bottom-0 z-index-3', className, {
            'position-absolute': !focus,
            'bg-transparent': focus,
            'border-0': focus,
          })}
          aria-readonly
          ref={formatRef}
          placeholder={placeholder}
          defaultValue={defaultValue}
          // value={formattedInput}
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

const CurrencyInputWithRef = forwardRef<HTMLInputElement, PropsRef>((props, ref) => (
  <CurrencyInputRef {...props} inputRef={ref} />
))

export { CurrencyInput, CurrencyInputWithRef }
