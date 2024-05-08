import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {formatRupiah} from '@/app/utils'
import {FieldArray, useFormikContext} from 'formik'
import {useMemo} from 'react'
import {useLocation} from 'react-router-dom'
import {billOfMaterialDummy, dummyLainLain} from '../../core/_dummy'

const TableRawMaterialList = ({form}) => {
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

const TableBillOfMaterial = () => {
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
        {billOfMaterialDummy.map((raw, index) => (
          <tr>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-225px'>{raw.name}</td>
            <td className='w-225px'>
              {raw.qty} {raw.unit}
            </td>
            <td className='w-225px'>{formatRupiah(raw.price)}</td>
            <td className='w-225px'>{formatRupiah(raw.subtotal)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const TableOverhead = () => {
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
        {billOfMaterialDummy.map((raw, index) => (
          <tr>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-50'>{raw.name}</td>
            <td className='w-225px'>{formatRupiah(raw.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const TableLainLain = () => {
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
        {dummyLainLain.map((raw, index) => (
          <tr>
            <td className='w-50px'>{index + 1}</td>
            <td className='w-225px'>{raw.name}</td>
            <td className='w-225px'>{formatRupiah(raw.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const ProductionRawMaterialInHouseProcessFormTable = () => {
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
            <TableRawMaterialList form={form} />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableBillOfMaterial />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableOverhead />
          </div>
        </div>
        <div className='col-12'>
          <div className='table-responsive'>
            <TableLainLain />
          </div>
        </div>
      </div>
    </>
  )
}

export {ProductionRawMaterialInHouseProcessFormTable}
