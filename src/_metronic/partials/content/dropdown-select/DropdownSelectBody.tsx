import clsx from 'clsx'
import {FC, FocusEventHandler, ReactNode} from 'react'
import Select, {ActionMeta, GroupBase, OptionsOrGroups, components, Options} from 'react-select'
import Creatable from 'react-select/creatable'

type Props = {
  options?: OptionsOrGroups<unknown, GroupBase<unknown>> | undefined
  onChange?: any
  placeholder?: ReactNode
  isMulti?: any
  isCreatable?: boolean
  onCreateOption?: (inputValue: string) => void | undefined
  value?: any
  isOptionDisabled?: (option: any, selectValue: Options<any>) => boolean
  isClearable?: boolean
  isDisabled?: boolean
  onBlur?: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  errorMessage?: string
  defaultValue?: any
  className?: string | undefined
}

const DropdownSelectBody: FC<Props> = ({
  options,
  onChange,
  placeholder,
  isMulti,
  isCreatable = false,
  onCreateOption,
  value,
  isOptionDisabled,
  isClearable,
  isDisabled,
  onBlur,
  isValid,
  errorMessage,
  defaultValue,
  className,
}) => {
  if (isCreatable) {
    return (
      <Creatable
        components={{
          IndicatorSeparator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'custom-dropdown-control')}
            />
          ),
          Input: (props) => (
            <components.Input
              {...props}
              className={clsx(props.className, 'custom-dropdown-input')}
            />
          ),
        }}
        // onBlur={onBlur}
        isMulti={isMulti}
        options={options}
        onChange={onChange}
        onCreateOption={onCreateOption}
        placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
        value={value}
        isOptionDisabled={isOptionDisabled}
        isClearable={isClearable}
        isDisabled={isDisabled}
        className={className}
        menuPortalTarget={document.body}
      />
    )
  }

  return (
    <>
      <Select
        components={{
          IndicatorSeparator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'custom-dropdown-control')}
            />
          ),
          Input: (props) => (
            <components.Input
              {...props}
              className={clsx(props.className, 'custom-dropdown-input')}
            />
          ),
        }}
        className={className}
        isMulti={isMulti}
        defaultValue={defaultValue}
        options={options}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
        value={value}
        isClearable={isClearable}
        isDisabled={isDisabled}
        menuPortalTarget={document.body}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

export {DropdownSelectBody}
