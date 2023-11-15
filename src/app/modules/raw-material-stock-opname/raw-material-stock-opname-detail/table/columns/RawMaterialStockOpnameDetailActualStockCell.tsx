import {initialFilterUnit} from '@/app/modules/raw-material/core/_models'
import {getRawMaterialUnits} from '@/app/modules/raw-material/core/_requests'
import {useEffect, useState} from 'react'
import Select from 'react-select'

const dummyUnitOptions = [
  {
    label: "Small",
    value: "small"
  },
  {
    label: "Large",
    value: "large"
  }
]

const RawMaterialStockOpnameDetailActualStockCell = () => {
  const [options, setOptions] = useState<any[]>(dummyUnitOptions)
  const [selectedOption, setSelectedOption] = useState<any>({
    label: "Small",
    value: 'small'
  })

  const handleOptionChange = (selected: any) => {
    setSelectedOption(selected)
  }

  return (
    <div className='h-100 min-w-200px w-250px'>
      <div className='d-flex align-items-center h-100 gap-2'>
        <div className='d-flex w-75'>
          <input
            type='number'
            className='form-control py-2'
            style={{borderRadius: '5px'}}
          />
        </div>
        <Select
          options={options}
          value={selectedOption}
          styles={{control: (base) => ({...base, width: '100px'})}}
          onChange={handleOptionChange}
        />
      </div>
      {/* <span className='text-danger' style={{fontSize: 10}}>
        Harga belum ditentukan
      </span> */}
    </div>
  )
}

export {RawMaterialStockOpnameDetailActualStockCell}
