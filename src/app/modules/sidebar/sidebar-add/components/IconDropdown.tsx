import {KTIcon} from '@/_metronic/helpers'
import clsx from 'clsx'
import {FC} from 'react'
import Select, {components, createFilter} from 'react-select'
import MenuList from './MenuList'

type Props = {
  options?: any[]
  onChange?: (value: any) => void
  value?: any
  isClearable?: boolean
  isDisabled?: boolean
  isValid?: boolean
  errorMessage?: string
}

const IconDropdown: FC<Props> = ({
  options,
  onChange,
  value,
  isClearable,
  isDisabled,
  isValid,
  errorMessage,
}) => {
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
          Option: (props) => {
            return (
              <components.Option
                {...props}
                className={clsx(props.className, 'd-flex flex-row align-items-center gap-2')}
              >
                {props.data?.type === 'metronic' ? (
                  <KTIcon iconName={props.label} className='fs-2' />
                ) : (
                  <i className={clsx('bi fs-3', props.label)}></i>
                )}{' '}
                {props.label}
              </components.Option>
            )
          },
          MenuList,
        }}
        options={options}
        onChange={onChange}
        placeholder={<span className='custom-dropdown-placeholder fw-semibold'>Select Icon</span>}
        value={value}
        isClearable={isClearable}
        isDisabled={isDisabled}
        filterOption={createFilter({ignoreAccents: false})}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </>
  )
}

export {IconDropdown}
