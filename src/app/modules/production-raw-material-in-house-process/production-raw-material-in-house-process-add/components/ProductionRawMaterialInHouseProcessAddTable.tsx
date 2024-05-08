import {formatRupiah} from '@/app/utils'
import {useFormikContext} from 'formik'

const ProductionRawMaterialInHouseProcessAddTable = () => {
  const form = useFormikContext<any>()

  return (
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
        {form?.values?.raw_material?.map((raw, index) => (
          <tr className='text-center'>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-225px'>{raw.raw_material?.name}</td>

            <td className='w-225px'>{`${raw.target}/${raw.raw_material?.unit}`}</td>
            <td className='w-225px'>{formatRupiah(raw.amount)}</td>
            <td className='w-225px'>0</td>
            <td className='w-225px'>0</td>
            <td className='w-225px'>{raw.outstanding_qty}</td>
            <td className='w-225px'>{raw.outstanding_amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ProductionRawMaterialInHouseProcessAddTable
