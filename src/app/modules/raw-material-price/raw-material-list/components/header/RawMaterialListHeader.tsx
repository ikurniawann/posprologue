import {useState} from 'react'
import {RawMaterialListSearchComponent} from './RawMaterialListSearchComponent'
import {RawMaterialListToolbar} from './RawMaterialListToolbar'

const RawMaterialListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <RawMaterialListSearchComponent />
      <div className='card-toolbar'>
        <RawMaterialListToolbar />
      </div>
    </div>
  )
}

export {RawMaterialListHeader}
