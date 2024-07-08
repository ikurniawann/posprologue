/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {KTIcon, useDebounce} from '../../../../../../_metronic/helpers'

const ProductListScanComponent = () => {
  // const {updateState} = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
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

  const [selectedOption, setSelectedOption] = useState('option1');

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const getLabelStyle = (option) => ({
    backgroundColor: selectedOption === option ? '#d3d3d3' : 'white',
    borderColor: '#d3d3d3',
    color: selectedOption === option ? '#212529' : '#212529'
  });
  
  return (
    <div className='card-title'>
      {/* begin::Search */}
      <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
      <input
        type="radio"
        className="btn-check"
        name="options"
        id="option1"
        value="option1"
        checked={selectedOption === 'option1'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'option1'? 'btn-outline-primary text-primary' : ''}`} htmlFor="option1" style={getLabelStyle('option1')}>Category</label>

      <input
        type="radio"
        className="btn-check"
        name="options"
        id="option2"
        value="option2"
        checked={selectedOption === 'option2'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'option2'? 'btn-outline-primary text-primary' : ''}`} htmlFor="option2" style={getLabelStyle('option2')}>Collection</label>

      <input
        type="radio"
        className="btn-check"
        name="options"
        id="option3"
        value="option3"
        checked={selectedOption === 'option3'}
        onChange={handleOptionChange}
      />
      <label className={`btn btn-outline btn-outline btn-outline-default ${selectedOption === 'option3'? 'btn-outline-primary text-primary' : ''}`} htmlFor="option3" style={getLabelStyle('option3')}>Tags</label>
    </div>
      {/* end::Search */}
    </div>
  )
}

export {ProductListScanComponent}
