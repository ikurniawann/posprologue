import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {ProductPriceListFilter} from './ProductPriceListFilter'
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
      <ProductPriceListFilter />
      <button className='btn btn-primary'>Submit</button>
    </div>
  )
}

export {ProductPriceListToolbar}
