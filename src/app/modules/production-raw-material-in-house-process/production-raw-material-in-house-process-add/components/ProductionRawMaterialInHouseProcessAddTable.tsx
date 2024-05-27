import {formatRupiah} from '@/app/utils'
import {FC} from 'react'
import {InHouse} from '../../core/_models'

interface Props {
  data: InHouse | undefined
}

const ProductionRawMaterialInHouseProcessAddTable: FC<Props> = ({data}) => {
  return (
    <div className='table-responsive'>
      <table
        className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
        id='production-raw-material-in-house-table'
      >
        <thead>
          <tr>
            <th>No</th>
            <th className='whitespace-nowrap'>Raw Material</th>
            <th className='whitespace-nowrap'>Target Quantity</th>
            <th className='whitespace-nowrap'>Target Amount</th>
            <th className='whitespace-nowrap'>Actual Quantity</th>
            <th className='whitespace-nowrap'>Actual Amount</th>
            <th className='whitespace-nowrap'>Outstanding Quantity</th>
            <th className='whitespace-nowrap'>Outstanding Amount</th>
          </tr>
        </thead>
        <tbody>
          {data && (
            <tr className='text-center'>
              <td className='w-50px'>{1}</td>
              <td className='w-225px'>{data?.raw_material_name}</td>
              <td className='w-225px'>{data?.target_qty}</td>
              <td className='w-225px'>{formatRupiah(data?.target_amount)}</td>
              <td className='w-225px'>{data?.actual_qty}</td>
              <td className='w-225px'>{formatRupiah(data?.actual_amount)}</td>
              <td className='w-225px'>{data?.outstanding_qty}</td>
              <td className='w-225px'>{formatRupiah(data?.outstanding_amount)}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default ProductionRawMaterialInHouseProcessAddTable
