import clsx from 'clsx'
import {FC, FocusEventHandler, Key, ReactNode} from 'react'
import {ActionMeta, GroupBase, OptionsOrGroups, components, Options} from 'react-select'
import Creatable from 'react-select/creatable'
import {AsyncPaginate, LoadOptions} from 'react-select-async-paginate'

export type OptionType = {
  label: string
  value: any
}

export type Additional = {
  page: number
}

const defaultAdditional: Additional = {
  page: 1,
}

type Props = {
  key?: Key | null | undefined
  options?: OptionsOrGroups<unknown, GroupBase<unknown>> | undefined
  onChange?: (newValue: unknown, actionMeta: ActionMeta<unknown>) => void
  placeholder?: ReactNode
  isMulti?: any
  isCreatable?: boolean
  onCreateOption?: (inputValue: string) => void | undefined
  value?: any
  isOptionDisabled?: (option: any, selectValue: Options<any>) => boolean
  isClearable?: boolean
  isDisabled?: boolean
  loadOptions: LoadOptions<OptionType, GroupBase<OptionType>, Additional>
  onBlur?: FocusEventHandler<HTMLInputElement>
  type?: 'normal' | 'filled'
  className?: string
}

const DropdownSelectAsyncPaginate: FC<Props> = ({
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
  loadOptions,
  onBlur,
  className,
  type = 'normal',
}) => {
  if (type === 'filled') {
    return (
      <AsyncPaginate
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-2 px-1 border-0')}
            />
          ),
          ClearIndicator: undefined,
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} />,
        }}
        defaultValue={value}
        isMulti={isMulti}
        onChange={onChange}
        placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
        value={value}
        isSearchable
        defaultOptions
        onBlur={onBlur}
        additional={defaultAdditional}
        isClearable={isClearable}
        loadOptions={loadOptions}
        isDisabled={isDisabled}
        className={className}
      />
    )
  }
  return (
    <AsyncPaginate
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
        Option: (props) => (
          <components.Option {...props} className={clsx(props.className, 'text-sm font-regular')} />
        ),
      }}
      defaultValue={value}
      isMulti={isMulti}
      onChange={onChange}
      placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
      value={value}
      isSearchable
      defaultOptions
      onBlur={onBlur}
      className={className}
      additional={defaultAdditional}
      isClearable={isClearable}
      loadOptions={loadOptions}
      isDisabled={isDisabled}
    />
  )
}

export {DropdownSelectAsyncPaginate}
