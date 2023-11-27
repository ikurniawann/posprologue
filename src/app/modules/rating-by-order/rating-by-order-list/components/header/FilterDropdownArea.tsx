import clsx from 'clsx'
import {FC} from 'react'
import Select, {ActionMeta, components} from 'react-select'

type Props = {
  value: any
  placeholder?: string
  onChange?: (newValue: unknown, actionMeta: ActionMeta<unknown>) => void
  isMulti?: boolean
  isClearable?: boolean
  isDisabled?: boolean
  className?: string
  useBody?: boolean
  options?: Array<any>
}

const FilterDropdownArea: FC<Props> = ({
  value,
  placeholder,
  onChange,
  isMulti,
  isClearable,
  isDisabled,
  className,
  useBody,
  options,
}) => {
  return (
    <Select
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
        Input: (props) => <components.Input {...props} className='py-0' />,
      }}
      defaultValue={value}
      options={options}
      isMulti={isMulti}
      onChange={onChange}
      placeholder={<span className='custom-dropdown-placeholder fw-semibold'>{placeholder}</span>}
      value={value}
      isSearchable
      isClearable={isClearable}
      isDisabled={isDisabled}
      //   noOptionsMessage={noOptionsMessage}
      className={className}
      menuPortalTarget={useBody ? document.body : null}
    />
  )
}

export {FilterDropdownArea}
