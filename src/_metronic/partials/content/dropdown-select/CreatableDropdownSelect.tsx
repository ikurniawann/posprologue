import clsx from 'clsx'
import {FC, FocusEventHandler, ReactNode} from 'react'
import Select, {ActionMeta, GroupBase, OptionsOrGroups, components, Options} from 'react-select'
import Creatable from 'react-select/creatable'

type Props = {
  options?: OptionsOrGroups<unknown, GroupBase<unknown>> | undefined
  onChange?: any
  placeholder?: ReactNode
  isMulti?: any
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
  type?: 'filled' | 'default'
}

const CreatableDropdownSelect: FC<Props> = ({
  options,
  onChange,
  placeholder,
  isMulti,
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
  type = 'default',
}) => {
  if (type === 'filled') {
    return (
      <Creatable
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
            borderRadius: 6,
          }),
          option: (provided) => ({
            ...provided,
            fontSize: 13,
          }),
          menuPortal: (provided) => ({
            ...provided,
            zIndex: 3,
          }),
        }}
        components={{
          IndicatorSeparator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-2 px-1 border-0')}
            />
          ),
          // ClearIndicator: undefined,
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} className='py-0' />,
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
      />
    )
  }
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
          <components.Input {...props} className={clsx(props.className, 'custom-dropdown-input')} />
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
    />
  )
}

export {CreatableDropdownSelect}
