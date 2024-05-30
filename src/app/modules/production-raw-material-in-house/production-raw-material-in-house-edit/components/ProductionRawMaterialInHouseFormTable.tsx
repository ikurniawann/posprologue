import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { formatRupiah } from '@/app/utils'
import { FieldArray, useFormikContext } from 'formik'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DropdownRawMaterial from './DropdownRawMaterial'
import clsx from 'clsx'
import { KTIcon } from '@/_metronic/helpers'

const ProductionRawMaterialInHouseFormTable = () => {
  const form = useFormikContext<any>()
  const { values, errors, handleBlur, handleChange } = form
  const { pathname } = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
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
                <th>No</th>
                <th className='whitespace-nowrap'>Raw Material</th>
                <th className='whitespace-nowrap'>Price</th>
                <th className='whitespace-nowrap'>Target Quantity</th>
                <th className='whitespace-nowrap'>Target Amount</th>
                <th className='whitespace-nowrap'>Outstanding Quantity</th>
                <th className='whitespace-nowrap'>Outstanding Amount</th>
                <th className='whitespace-nowrap'>Status Proses</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {form?.values?.raw_material?.map((raw, index) => {
                console.log({ raw })
                return (
                  <tr>
                    <td>{index + 1}</td>
                    <td className='w-225px whitespace-nowrap'>{raw.raw_material?.label}</td>
                    <td className='w-225px'>
                      {formatRupiah(raw.raw_material?.raw?.total_cost || 0)}
                    </td>
                    <td className='w-225px'>{`${formatRupiah(
                      raw.raw_material?.raw?.target_qty || 0
                    )}/${raw.raw_material?.raw?.unit_large_name}`}</td>
                    <td className='w-225px'>{`${formatRupiah(
                      raw.raw_material?.raw?.target_amount || 0
                    )}`}</td>
                    <td className='w-225px'>{`${formatRupiah(
                      raw.raw_material?.raw?.outstanding_qty || 0
                    )}/${raw.raw_material?.raw?.unit_large_name}`}</td>
                    <td className='w-225px'>{`${formatRupiah(
                      raw.raw_material?.raw?.outstanding_amount || 0
                    )}`}</td>
                    <td className='w-225px'>{`${raw.raw_material?.raw?.process_name || '-'}`}</td>
                    <td>
                      {isDraft && (
                        <Link
                          to={`/raw-material/production-raw-material-in-house-process/add/${raw.parent_guid}/${raw.guid}`}
                          className='link-primary'
                        >
                          <button type='button' className='btn btn-primary'>
                            Process
                          </button>
                        </Link>
                      )}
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
        render={({ push, remove }) => (
          <>
            <table
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
              id='production-raw-material-in-house-table'
            >
              <thead>
                <tr>
                  <th>No</th>
                  <th>Raw Material</th>
                  <th>Target Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {values?.raw_material?.map((raw, index) => {
                  console.log({ raw })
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
                    <tr>
                      <td>{index + 1}</td>
                      <td className='w-300px'>
                        <DropdownRawMaterial
                          value={raw?.raw_material}
                          onChange={(newValue: any) =>
                            form.setFieldValue(`raw_material.${index}.raw_material`, newValue)
                          }
                        />
                      </td>
                      <td className='w-225px'>
                        <div className='d-flex flex-row gap-3'>
                          <div className='d-flex'>
                            <div className='input-group'>
                              <input
                                type='text'
                                className={clsx('form-control', {
                                  'is-invalid': Boolean(errors?.details?.[index]?.quantity),
                                })}
                                aria-label='Quantity'
                                aria-describedby='qty'
                                disabled={!Boolean(raw?.raw_material)}
                                onBlur={handleBlur(`raw_material.[${index}].qty`)}
                                value={(values?.raw_material?.[index]?.qty || '')?.toString()}
                                onChange={(e) =>
                                  form.setFieldValue(`raw_material.${index}.qty`, e.target.value)
                                }
                              />
                              <span className='input-group-text' style={{ fontSize: 12 }} id='qty'>
                                {raw?.raw_material?.raw?.large_unit_name || 'unit'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ maxWidth: 'max-content' }}>
                        <button
                          type='button'
                          className='btn btn-danger'
                          onClick={() => {
                            const copyDeleted = values.deleted?.slice(0) || []

                            copyDeleted.push(raw)
                            form.setFieldValue('deleted', copyDeleted)
                            remove(index)
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <button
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
            </button>
          </>
        )}
      />
    </>
  )
}

export { ProductionRawMaterialInHouseFormTable }
