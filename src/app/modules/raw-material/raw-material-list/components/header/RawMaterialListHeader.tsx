import {useState} from 'react'
import {RawMaterialListSearchComponent} from './RawMaterialListSearchComponent'
import {RawMaterialListToolbar} from './RawMaterialListToolbar'

const RawMaterialListHeader = () => {
  const [searchName, setSearchName] = useState('')
  // Handler function to update the search name
  const handleSearchNameChange = (value) => {
    setSearchName(value)
  }
  return (
    <div className='card-header border-0 pt-6'>
      <RawMaterialListSearchComponent
        searchName={searchName}
        onSearchNameChange={handleSearchNameChange}
      />
      <div className='card-toolbar'>
        <RawMaterialListToolbar
          searchName={searchName}
          onSearchNameChange={handleSearchNameChange}
        />
      </div>
    </div>
  )
}

export {RawMaterialListHeader}
