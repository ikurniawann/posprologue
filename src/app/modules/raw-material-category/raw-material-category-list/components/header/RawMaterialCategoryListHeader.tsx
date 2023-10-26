import {useState} from 'react'
import {RawMaterialCategoryListSearchComponent} from './RawMaterialCategoryListSearchComponent'
import {RawMaterialCategoryListToolbar} from './RawMaterialCategoryListToolbar'

const RawMaterialCategoryListHeader = () => {
  const [searchName, setSearchName] = useState('')
  // Handler function to update the search name
  const handleSearchNameChange = (value) => {
    setSearchName(value)
  }
  return (
    <div className='card-header border-0 pt-6'>
      <RawMaterialCategoryListSearchComponent
        searchName={searchName}
        onSearchNameChange={handleSearchNameChange}
      />
      <div className='card-toolbar'>
        <RawMaterialCategoryListToolbar
          searchName={searchName}
          onSearchNameChange={handleSearchNameChange}
        />
      </div>
    </div>
  )
}

export {RawMaterialCategoryListHeader}
