import { FC, useEffect, useState } from 'react'
import Select from 'react-select'
import { ProductPriceCellItem } from '../../components/price/ProductPriceCellItem'
import { InitialStockRawMaterial } from '../../../core/_models'
import { getRawMaterialUnits } from '@/app/modules/raw-material/core/_requests'
import { initialFilterUnit } from '@/app/modules/raw-material/core/_models'


type Props = {
  index?: number,
  raw_material?: InitialStockRawMaterial,
}

const InitialStockRawMaterialSellPriceCell: FC<Props> = ({index, raw_material}) => {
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
        <ProductPriceCellItem 
        index={index}
        raw_material={raw_material}/>
        {/* <Select
          className='h-100'
          options={options}
          value={selectedOption}
          styles={{ control: (base) => ({ ...base, width: '100px' }) }}
          onChange={handleOptionChange}
        /> */}
      </div>
    </div>
  )
}

export { InitialStockRawMaterialSellPriceCell }
