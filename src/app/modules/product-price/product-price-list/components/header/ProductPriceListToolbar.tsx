import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import clsx from 'clsx'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import {useListView} from '../../../core/ListViewProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {ProductPriceListFilter} from './ProductPriceListFilter'

const ProductPriceListToolbar = () => {
  const {state, updateState} = useQueryRequest()
  const [selectedOutlet, setSelectedOutlet] = useState<any>()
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
      <ProductPriceListFilter />
      <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
          menu: (provided) => ({
            ...provided,
            zIndex: 4,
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
        options={outlets}
        className='min-w-300px'
        placeholder='Select Outlet'
        value={selectedOutlet}
        onChange={(newValue) => {
          setSelectedOutlet(newValue)
        }}
      />
      <button
        className='btn btn-primary btn-sm ms-3'
        type='button'
        onClick={() => {
          updateState({filter: {...state.filter, outlet_id: selectedOutlet?.value}, ...updateState})
        }}
      >
        Search
      </button>
      <button
        className='btn btn-light-primary btn-sm ms-3'
        disabled
        type='button'
        // onClick={() => {
        //   updateState({filter: {...state.filter, outlet_id: selectedOutlet?.value}, ...updateState})
        // }}
      >
        Submit Price
      </button>
    </div>
  )
}

export {ProductPriceListToolbar}
