import clsx from 'clsx'
import Select, {components} from 'react-select'

const FilterDropdownSupplier = () => {
  return (
    <Select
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
        Placeholder: (props) => (
          <components.Placeholder {...props} className={clsx(props.className)} />
        ),
        SelectContainer: (props) => (
          <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
        ),
        Input: (props) => <components.Input {...props} />,
      }}
      //   value={value}
      //   onChange={onChange}
      //   isDisabled={isDisabled}
      placeholder='Select supplier'
      //   options={options}
      //   onBlur={onBlur}
    />
  )
}

export {FilterDropdownSupplier}
