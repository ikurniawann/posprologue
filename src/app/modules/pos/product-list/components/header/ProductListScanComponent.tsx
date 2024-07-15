/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {KTIcon, useDebounce} from '../../../../../../_metronic/helpers'
import { usePaymentContext } from '../../../core/PaymentProvider'

const ProductListScanComponent = () => {
  // const {updateState} = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const { setHeaderSelected } = usePaymentContext()
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 150)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        // updateState({search: debouncedSearchTerm, ...initialQueryState})
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  const [selectedOption, setSelectedOption] = useState('category');

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
    setHeaderSelected(e.target.value);
  };

  const getLabelStyle = (option) => ({
    backgroundColor: selectedOption === option ? '#d3d3d3' : 'white',
    borderColor: '#d3d3d3',
    color: selectedOption === option ? '#212529' : '#212529'
  });
  
  return (
    <div className='col-auto'>
      {/* begin::Search */}
      <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
      <input
        type="radio"
        className="btn-check"
        name="category"
        id="category"
        value="category"
        checked={selectedOption === 'category'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'category'? 'btn-outline-primary text-primary' : ''}`} htmlFor="category" style={getLabelStyle('category')}>Category</label>

      <input
        type="radio"
        className="btn-check"
        name="collection"
        id="collection"
        value="collection"
        checked={selectedOption === 'collection'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'collection'? 'btn-outline-primary text-primary' : ''}`} htmlFor="collection" style={getLabelStyle('collection')}>Collection</label>

      <input
        type="radio"
        className="btn-check"
        name="tags"
        id="tags"
        value="tags"
        checked={selectedOption === 'tags'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'tags'? 'btn-outline-primary text-primary' : ''}`} htmlFor="tags" style={getLabelStyle('tags')}>Tags</label>
    </div>
      {/* end::Search */}
    </div>
  )
}

export {ProductListScanComponent}
