import clsx from 'clsx'
import { FC } from 'react'
import Select, { components } from 'react-select'

type Props = {
  currentValue: any
  onChange: (value: any) => void
}

const statuses = [
  // {label: 'Draft Request', value: 'draft request'},
  {label: 'Waiting For Approval', value: 'waiting for approval'},
  {label: 'Approved', value: 'approved'},
  // {label: 'In Process', value: 'in process'},
  {label: 'Finished', value: 'finished'},
  {label: 'Rejected', value: 'rejected'},
]

const FilterDropdownStatus: FC<Props> = ({currentValue, onChange}) => {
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
      value={currentValue}
      onChange={onChange}
      isMulti
      //   isDisabled={isDisabled}
      placeholder='Select status'
      options={statuses}
      //   onBlur={onBlur}
    />
  )
}

export { FilterDropdownStatus }

