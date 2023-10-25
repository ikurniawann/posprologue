import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import clsx from 'clsx'
import {FC, useEffect, useState} from 'react'
import Select, {components} from 'react-select'

const ProductPriceListOutlet: FC = () => {
  const [outlets, setOutlets] = useState<any>([])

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
      <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
            py: '5px inherit',
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-1 px-1 border-0')}
            />
          ),
          Placeholder: (props) => (
            <components.Placeholder {...props} className={clsx(props.className)} />
          ),
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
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
  )
}

export {ProductPriceListOutlet}
