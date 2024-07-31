import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import DropdownRawMaterialActivePrice from '@/app/modules/bmo-product/bmo-product-edit/components/DropdownRawMaterialActivePrice'
import DropdownRawMaterial from '@/app/modules/production-raw-material-in-house/production-raw-material-in-house-edit/components/DropdownRawMaterial'
import {formatIntl, formatRupiah} from '@/app/utils'
import clsx from 'clsx'
import {FieldArray, useFormikContext} from 'formik'
import {useMemo} from 'react'
import {useLocation, useSearchParams} from 'react-router-dom'
import {BmoRawMaterial} from '../../core/_models'

type Props = {
  data?: BmoRawMaterial
}

const BmoRawMaterialTable = ({data}: Props) => {
  const form = useFormikContext<any>()
  const {handleBlur, values, errors} = form
  const [param] = useSearchParams()
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  const subTotal = useMemo(() => {
    const total =
      values?.raw_material?.reduce((sum, a) => {
        const price = (a?.raw_material as any)?.raw?.price || 0
        const sub = price * (a?.qty || 0)

        return sum + sub
      }, 0) || 0

    return total
  }, [values?.raw_material])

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
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {form?.values?.raw_material?.map((raw, index) => {
                  console.log({raw})
                  const price = raw?.raw_material?.raw?.price || 0
                  const sub = price * (raw?.qty || 0)
                  return (
                    <tr>
                      <td className='w-70px'>{index + 1}</td>
                      <td>
                        <DropdownRawMaterialActivePrice
                          currentId={data?.raw_material_id || param?.get('raw_material_id')}
                          value={raw?.raw_material}
                          onChange={(newValue: any) =>
                            form.setFieldValue(`raw_material.${index}.raw_material`, newValue)
                          }
                        />
                      </td>
                      <td className='w-100px text-right'>{formatIntl({num: price})}</td>
                      <td className='w-150px'>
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
                                value={(values?.raw_material?.[index]?.qty || '').toString()}
                                onChange={(e) =>
                                  form.setFieldValue(`raw_material.${index}.qty`, e.target.value)
                                }
                              />
                              <span className='input-group-text' style={{fontSize: 12}} id='qty'>
                                {raw?.raw_material?.raw?.large_unit_name || 'unit'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className='w-125px text-right'>{formatIntl({num: sub, fraction: 2})}</td>
                      <td
                        className='w-100px'
                        style={{maxWidth: 'max-content', whiteSpace: 'nowrap'}}
                      >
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
                {/* <tr className='bg-light-success fw-bold'>
                  <td colSpan={3} align='center'>
                    <span>Total Bill of Material</span>
                  </td>
                  <td>{formatRupiah(subTotal)}</td>
                  <td></td>
                </tr> */}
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

export {BmoRawMaterialTable}
