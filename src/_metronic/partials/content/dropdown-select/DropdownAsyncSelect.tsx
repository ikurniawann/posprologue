import clsx from 'clsx'
import {FC, ReactNode} from 'react'
import Select, {ActionMeta, GroupBase, OptionsOrGroups, components, Options} from 'react-select'
import AsyncSelect from 'react-select/async'
import Creatable from 'react-select/creatable'

type Props = {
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
  loadOptions?: any
}

const DropdownAsyncSelect: FC<Props> = ({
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
        isMulti={isMulti}
        options={options}
        onChange={onChange}
        onCreateOption={onCreateOption}
        placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
        value={value}
        isOptionDisabled={isOptionDisabled}
        isClearable={isClearable}
        isDisabled={isDisabled}
      />
    )
  }

  return (
    <AsyncSelect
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
      isMulti={isMulti}
      onChange={onChange}
      placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
      value={value}
      isSearchable
      cacheOptions
      defaultOptions
      isClearable={isClearable}
      loadOptions={loadOptions}
      isDisabled={isDisabled}
    />
  )
}

export {DropdownAsyncSelect}
