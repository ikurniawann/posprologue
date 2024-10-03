import {useStockOpnameDetail} from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'
import {
  RawMaterialStockOpname,
  RawMaterialStockOpnameDetail,
} from '@/app/modules/raw-material-stock-opname/core/_models'
import {initialFilterUnit} from '@/app/modules/raw-material/core/_models'
import {getRawMaterialUnits} from '@/app/modules/raw-material/core/_requests'
import {FC, PropsWithChildren, useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Select from 'react-select'
import {HeaderProps} from 'react-table'

const dummyUnitOptions = [
  {
    label: 'Small',
    value: 'small',
  },
  {
    label: 'Large',
    value: 'large',
  },
]

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<RawMaterialStockOpname>>
}

const RawMaterialStockOpnameDetailActualStockCell: FC<Props> = ({className, title, tableProps}) => {
  const {id} = useParams()
  const {updateStockOpnameDetail, stockOpnameData, setInitialUnitForEdit} = useStockOpnameDetail()
  const [options, setOptions] = useState<any[]>([
    {
      label: tableProps.data[tableProps.row.index]?.small_unit_name,
      value: tableProps.data[tableProps.row.index]?.small_unit_id,
      type: 'small',
    },
    {
      label: tableProps.data[tableProps.row.index]?.large_unit_name,
      value: tableProps.data[tableProps.row.index]?.large_unit_id,
      type: 'large',
    },
  ])
  const [selectedOption, setSelectedOption] = useState<any>({
    label: tableProps.data[tableProps.row.index]?.small_unit_name,
    value: tableProps.data[tableProps.row.index]?.small_unit_id,
    type: 'small',
  })

  const handleOptionChange = (selected: any) => {
    setSelectedOption(selected)
    updateStockOpnameDetail(
      tableProps.data[tableProps.row.index],
      'unit_type',
      selected,
      id ? 'edit' : 'add'
    )
  }

  const handleQuantityChange = (e: any) => {
    updateStockOpnameDetail(
      tableProps.data[tableProps.row.index],
      'qty_after',
      e.target.value,
      id ? 'edit' : 'add'
    )
  }

  useEffect(() => {
    if (id) {
      const stockOpnameDataDetail = stockOpnameData?.find(
        (item: RawMaterialStockOpnameDetail) =>
          item.raw_material_id === tableProps.data[tableProps.row.index].guid
      )
      setOptions([
        {
          label: tableProps.data[tableProps.row.index]?.unit_name_selected,
          value: tableProps.data[tableProps.row.index]?.unit_id_selected,
          type: tableProps.data[tableProps.row.index]?.unit_type_selected,
        },
        {
          label: tableProps.data[tableProps.row.index]?.unit_name,
          value: tableProps.data[tableProps.row.index]?.unit_id,
          type: tableProps.data[tableProps.row.index]?.unit_type,
        },
      ])
      setSelectedOption({
        label: tableProps.data[tableProps.row.index]?.unit_name_selected,
        value: tableProps.data[tableProps.row.index]?.unit_id_selected,
        type: tableProps.data[tableProps.row.index]?.unit_type_selected,
      })
      // updateStockOpnameDetail(
      //   tableProps.data[tableProps.row.index],
      //   'qty_after',
      //   stockOpnameDataDetail?.qty_after,
      //   id ? 'edit' : 'add'
      // )
      setTimeout(() => {
        setInitialUnitForEdit()
      }, 500)
    }
  }, [id])

  return (
    <div className='h-100 min-w-200px w-250px'>
      <div className='d-flex align-items-center h-100 gap-2'>
        <div className='d-flex w-75'>
          <input
            type='number'
            className='form-control py-2'
            style={{borderRadius: '5px'}}
            onChange={handleQuantityChange}
            value={tableProps.data[tableProps.row.index]?.qty_after}
          />
        </div>
        <Select
          options={options}
          value={selectedOption}
          styles={{control: (base) => ({...base, width: '100px'})}}
          onChange={handleOptionChange}
          menuPortalTarget={document.body}
        />
      </div>
      {/* <span className='text-danger' style={{fontSize: 10}}>
        Harga belum ditentukan
      </span> */}
    </div>
  )
}

export {RawMaterialStockOpnameDetailActualStockCell}
