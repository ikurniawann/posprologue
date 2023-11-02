import {initialFilterUnit} from '@/app/modules/raw-material/core/_models'
import {getRawMaterialUnits} from '@/app/modules/raw-material/core/_requests'
import {useEffect, useState} from 'react'
import Select from 'react-select'

const RawMaterialSellPriceCell = () => {
  const [options, setOptions] = useState<any[]>([])
  const [selectedOption, setSelectedOption] = useState<any>({})
  const fetchOptions = async () => {
    const response = await getRawMaterialUnits(initialFilterUnit)
    const optionsData = response?.response?.data?.map((item) => ({
      label: item.name,
      value: item.guid,
    }))
    if (optionsData) {
      setOptions(optionsData)
      if (optionsData.length > 0) {
        setSelectedOption(optionsData[0])
      }
    }
  }

  useEffect(() => {
    fetchOptions()
  }, [])

  const handleOptionChange = (selected: any) => {
    setSelectedOption(selected)
  }

  return (
    <div className='h-100 min-w-200px'>
      <div className='d-flex align-items-center h-100 gap-2'>
        <div className='d-flex w-75'>
          <input
            type='text'
            className='form-control py-2 w-25'
            value={'Rp.'}
            style={{borderRadius: '5px 0 0 5px'}}
            disabled
          />
          <input
            type='number'
            className='form-control py-2 border-start-0'
            style={{borderRadius: '0 5px 5px 0'}}
          />
        </div>
        <Select
          options={options}
          value={selectedOption}
          styles={{control: (base) => ({...base, width: '100px'})}}
          onChange={handleOptionChange}
        />
      </div>
      <span className='text-danger' style={{fontSize: 10}}>
        Harga belum ditentukan
      </span>
    </div>
  )
}

export {RawMaterialSellPriceCell}
