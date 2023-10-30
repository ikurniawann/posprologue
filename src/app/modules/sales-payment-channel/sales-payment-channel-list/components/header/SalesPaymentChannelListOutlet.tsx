import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import clsx from 'clsx'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'

const SalesPaymentChannelListOutlet = () => {
  const [outlets, setOutlets] = useState<Array<any>>([])

  const fetchOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(
          (res?.response?.data || []).map((x) => ({
            label: x.name,
            value: x.guid,
          }))
        )
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchOutlets()
  }, [])

  return (
    <div className='card-title'>
      <div className='d-flex align-items-center position-relative my-1'>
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
                className={clsx(
                  props.className,
                  'form-select form-select-solid py-2 px-1 border-0'
                )}
              />
            ),
            Placeholder: (props) => (
              <components.Placeholder {...props} className={clsx(props.className)} />
            ),
            SelectContainer: (props) => (
              <components.SelectContainer
                {...props}
                className={clsx(props.className, 'border-0')}
              />
            ),
            Input: (props) => <components.Input {...props} />,
            Option: (props) => (
              <components.Option
                {...props}
                className={clsx(props.className, 'text-sm font-regular')}
              />
            ),
          }}
          options={outlets}
          isMulti
          className='min-w-300px'
          placeholder='Select Outlet'
          // value={value}
          // onChange={onChange}
          // isDisabled={isDisabled}
          // placeholder='Tipe fasilitas'
          // options={options}
          // onBlur={onBlur}
        />
      </div>
    </div>
  )
}

export {SalesPaymentChannelListOutlet}
