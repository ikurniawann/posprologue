import { useStockOpnameDetail } from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'
import { RawMaterialStockOpname } from '@/app/modules/raw-material-stock-opname/core/_models'
import {initialFilterUnit} from '@/app/modules/raw-material/core/_models'
import {getRawMaterialUnits} from '@/app/modules/raw-material/core/_requests'
import {FC, PropsWithChildren, useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import Select from 'react-select'
import { HeaderProps } from 'react-table'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<RawMaterialStockOpname>>
}

const RawMaterialStockOpnameDetailReasonCell: FC<Props> = ({
  className,
  title,
  tableProps
}) => {
  const {updateStockOpnameDetail} = useStockOpnameDetail()
  const {id} = useParams()

  const handleChangeReason = (e: any) => {
    updateStockOpnameDetail(tableProps.data[tableProps.row.index], "reason", e.target.value, id ? "edit" : "add")
  }

  return (
    <div className='h-100 min-w-200px w-250px'>
      <div className='d-flex align-items-center h-100 gap-2'>
        <div className="input-group">
          <input value={tableProps.data[tableProps.row.index]?.reason} onChange={handleChangeReason} type="text" className="form-control w-150px" placeholder="" aria-label="" aria-describedby="basic-addon2" />
        </div>
      </div>
      {/* <span className='text-danger' style={{fontSize: 10}}>
        Harga belum ditentukan
      </span> */}
    </div>
  )
}

export {RawMaterialStockOpnameDetailReasonCell}
