import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {formatIntl, formatRupiah} from '@/app/utils'
import {FieldArray, useFormikContext} from 'formik'
import {lazy, useMemo} from 'react'
import {Link, useLocation} from 'react-router-dom'
import DropdownRawMaterial from './DropdownRawMaterial'
import clsx from 'clsx'
import {KTIcon} from '@/_metronic/helpers'
import RawMaterialRowForm from './RawMaterialRowForm'
import RawMaterialRow from './RawMaterialRow'

const InHouseRawMaterialFormTable = () => {
  const form = useFormikContext<any>()
  const {values, errors, handleBlur, handleChange} = form
  const {pathname} = useLocation()

  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/in-house-raw-material/detail')
  }, [pathname])

  const isDraft = useMemo(() => {
    return values?.status?.toLowerCase() === 'draft'
  }, [values])

  if (isReadOnly) {
    return (
      <>
        <div className='table-responsive'>
          <table
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            id='production-raw-material-in-house-table'
          >
            <thead>
              <tr>
                <th className='w-40px'>No</th>
                <th className='whitespace-nowrap'>Raw Material</th>
                <th className='whitespace-nowrap'>Price</th>
                <th className='whitespace-nowrap'>BOM</th>
                <th className='whitespace-nowrap'>Overhead</th>
                <th className='whitespace-nowrap'>Quantity</th>
                <th className='whitespace-nowrap'>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {form?.values?.raw_material?.map((raw, index) => {
                let overhead = 0
                if (values?.overhead?.length) {
                  const totalOverhead = values?.overhead?.reduce((sum, item) => {
                    sum += Number(item?.cost || '0')

                    return sum
                  }, 0)

                  const totalQtyRawMaterial = values?.raw_material?.reduce((sum, item) => {
                    sum += Number(item?.qty || '0')

                    return sum
                  }, 0)

                  const calculatedOverhead = totalOverhead / totalQtyRawMaterial

                  // overhead = Math.round(calculatedOverhead)
                  overhead = calculatedOverhead
                  console.log({overhead})
                }
                return (
                  <tr>
                    <td>{index + 1}</td>
                    <td className='w-225px whitespace-nowrap'>{raw.raw_material?.label}</td>
                    <td className='w-225px whitespace-nowrap'>
                      {formatRupiah(raw.raw_material?.raw?.price || 0)}
                    </td>
                    <td className='w-225px'>{formatRupiah(raw.raw_material?.raw?.bom || 0)}</td>
                    <td className='w-225px'>{formatIntl({num: overhead || 0})}</td>
                    <td className='w-225px'>{`${formatRupiah(raw.raw_material?.raw?.qty || 0)} ${
                      raw.raw_material?.raw?.unit_large_name
                    }`}</td>
                    <td className='w-225px'>
                      {formatRupiah(raw.raw_material?.raw?.subtotal || 0)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </>
    )
  }

  return (
    <>
      <FieldArray
        name='raw_material'
        render={({push, remove}) => (
          <>
            <table
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
              id='production-raw-material-in-house-table'
            >
              <thead>
                <tr>
                  <th>No</th>
                  <th>Raw Material</th>
                  <th>Price</th>
                  <th>Composition</th>
                  <th>Overhead</th>
                  <th>Target Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <RawMaterialRowForm push={push} />
                {values?.raw_material?.map((raw, index) => {
                  const unitOpts: any[] = []
                  if (raw?.raw_material?.raw) {
                    unitOpts.push({
                      value: raw?.raw_material?.raw?.['large_unit_id'],
                      label: raw?.raw_material?.raw?.['large_unit_name'],
                    })
                    unitOpts.push({
                      value: raw?.raw_material?.raw?.['small_unit_id'],
                      label: raw?.raw_material?.raw?.['small_unit_name'],
                    })
                  }
                  return (
                    <RawMaterialRow
                      raw={raw}
                      remove={remove}
                      index={index}
                      key={`raw-material-${index}`}
                    />
                  )
                })}
              </tbody>
            </table>
            {/* <button
              type='button'
              className='btn btn-primary'
              onClick={() =>
                push({
                  __isNew__: true,
                  raw_material: null,
                  qty: 0,
                })
              }
            >
              Add Raw Material
            </button> */}
          </>
        )}
      />
    </>
  )
}

export {InHouseRawMaterialFormTable}
