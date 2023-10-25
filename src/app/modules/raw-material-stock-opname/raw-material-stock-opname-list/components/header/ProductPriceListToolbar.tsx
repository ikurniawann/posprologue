import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import clsx from 'clsx'

const ProductPriceListToolbar = () => {
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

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
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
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
        }}
        options={outlets}
        className='min-w-300px me-5'
        placeholder='Select Outlet'
        // value={value}
        // onChange={onChange}
        // isDisabled={isDisabled}
        // placeholder='Tipe fasilitas'
        // options={options}
        // onBlur={onBlur}
      />
      <button className='btn btn-primary btn-sm me-5' type='button'>
          Download
        </button>
      <button className='btn btn-primary btn-sm me-5' type='button'>
          Submit
        </button>
    </div>
  )
}

export {ProductPriceListToolbar}
