import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import clsx from 'clsx'
import {FC, useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import {useProductStock} from '../../../core/StockProvider'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'

const ProductPriceListOutlet: FC = () => {
  const {selectedOutlet, setSelectedOutlet} = useProductStock()
  return (
    <div className='card-title'>
      <FilterDropdownOutlet
        currentValue={selectedOutlet}
        onValueChange={(newValue) => {
          setSelectedOutlet(newValue)
        }}
      />
    </div>
  )
}

export {ProductPriceListOutlet}
