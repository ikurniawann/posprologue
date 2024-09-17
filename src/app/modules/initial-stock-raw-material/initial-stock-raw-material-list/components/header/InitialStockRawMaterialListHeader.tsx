import {useState} from 'react'
import { InitialStockRawMaterialListSearchComponent } from './InitialStockRawMaterialListSearchComponent'
import { InitialStockRawMaterialListToolbar } from './InitialStockRawMaterialListToolbar'

const InitialStockRawMaterialListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <InitialStockRawMaterialListSearchComponent />
      <div className='card-toolbar'>
        <InitialStockRawMaterialListToolbar />
      </div>
    </div>
  )
}

export {InitialStockRawMaterialListHeader}
