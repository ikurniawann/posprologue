import {formatRupiah} from '@/app/utils'
import {useFormikContext} from 'formik'
import {FC, useMemo} from 'react'
import {useLocation} from 'react-router-dom'
import {billOfMaterialDummy, dummyLainLain} from '../../core/_dummy'
import {InHouseProcessResponse} from '../../core/_models'

interface Props {
  data?: InHouseProcessResponse
}

const TableRawMaterialList = ({data}) => {
  console.log(data)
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
        <tr className='text-center'>
          <td className='w-50px'>{1}</td>
          <td className='w-225px'>{data?.raw_material_name}</td>
          <td className='w-225px'>{`${data?.target_qty}/${data?.unit_large_name}`}</td>
          <td className='w-225px'>{formatRupiah(data?.target_amount || 0)}</td>
          <td className='w-225px'>{`${data?.actual_amount}/${data?.unit_large_name}`}</td>
          <td className='w-225px'>{formatRupiah(data?.actual_amount || 0)}</td>
          <td className='w-225px'>{`${data?.outstanding_qty}/${data?.unit_large_name}`}</td>
          <td className='w-225px'>{formatRupiah(data?.outstanding_amount || 0)}</td>
        </tr>
      </tbody>
    </table>
  )
}

const TableBillOfMaterial = ({data}) => {
  return (
    <table
      className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
      id='production-raw-material-in-house-table'
    >
      <thead>
        <tr>
          <th>No</th>
          <th className='whitespace-nowrap'>Raw Material</th>
          <th className='whitespace-nowrap'>Quantity</th>
          <th className='whitespace-nowrap'>Price</th>
          <th className='whitespace-nowrap'>Subtotal</th>
        </tr>
      </thead>
      <tbody>
        {data?.production_bom.map((raw, index) => (
          <tr key={raw.guid}>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-225px'>{raw.raw_material_name}</td>
            <td className='w-225px'>
              {raw.qty_requirement} {raw.unit_large_name}
            </td>
            <td className='w-225px'>{formatRupiah(raw.raw_material_price)}</td>
            <td className='w-225px'>{formatRupiah(raw.subtotal_requirement)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const TableOverhead = ({data}) => {
  return (
    <table
      className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
      id='production-raw-material-in-house-table'
    >
      <thead>
        <tr>
          <th>No</th>
          <th className='whitespace-nowrap'>Overhead</th>
          <th className='whitespace-nowrap'>Price</th>
        </tr>
      </thead>
      <tbody>
        {data?.production_overhead.map((overhead, index) => (
          <tr key={overhead.guid}>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-50'>{overhead.overhead_name}</td>
            <td className='w-225px'>{formatRupiah(overhead.total_overhead_cost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const TableLainLain = ({data}) => {
  return (
    <table
      className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
      id='production-raw-material-in-house-table'
    >
      <thead>
        <tr>
          <th>No</th>
          <th className='whitespace-nowrap'>Overead</th>
          <th className='whitespace-nowrap'>Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className='w-50px'>{1}</td>
          <td className='w-225px'>Biaya Lain-Lain</td>
          <td className='w-225px'>{formatRupiah(data?.total_cost_overhead || 0)}</td>
        </tr>
      </tbody>
    </table>
  )
}

const ProductionRawMaterialInHouseProcessFormTable: FC<Props> = ({data}) => {
  const form = useFormikContext<any>()
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  return (
    <>
      <div className='row g-5'>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableRawMaterialList data={data} />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableBillOfMaterial data={data} />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableOverhead data={data} />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableLainLain data={data} />
          </div>
        </div>
      </div>
    </>
  )
}

export {ProductionRawMaterialInHouseProcessFormTable}
