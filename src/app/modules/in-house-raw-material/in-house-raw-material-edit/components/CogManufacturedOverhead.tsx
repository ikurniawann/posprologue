import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {formatRupiah} from '@/app/utils'
import {FieldArray, useFormikContext} from 'formik'
import {lazy, useEffect, useMemo, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'
import DropdownRawMaterial from './DropdownRawMaterial'
import clsx from 'clsx'
import {KTIcon} from '@/_metronic/helpers'
import RawMaterialRowForm from './RawMaterialRowForm'
import {getRawMaterialBomByRawMaterialId} from '../../core/_request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import DropdownOverhead from './DropdownOverhead'

const RawMaterialRow = lazy(() => import('./RawMaterialRow'))

const CogManufacturedOverhead = () => {
  const form = useFormikContext<any>()
  const {values, errors, handleBlur, handleChange, setFieldValue} = form
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/in-house-raw-material/detail')
  }, [pathname])

  const {hpp_status} = values

  const show = useMemo(() => {
    return hpp_status === 'average-of-overall-composition'
  }, [hpp_status])

  return (
    <>
      <table
        className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
        id='production-raw-material-in-house-table'
      >
        <thead>
          <tr>
            <th className='w-40px'>No</th>
            <th>Name</th>
            <th className='w-150px'>Cost</th>
            {!isReadOnly && <th className='w-100px'>Action</th>}
          </tr>
        </thead>
        <tbody>
          <FieldArray
            name='overhead'
            render={({push, remove}) => (
              <>
                <AverageForm
                  onSubmit={(values) => {
                    // setFieldValue('averages', [...(values.averages || []), values])
                    push(values)
                  }}
                />
                {values.overhead?.length === 0 && (
                  <tr>
                    <td colSpan={isReadOnly ? 3 : 4} align='center'>
                      No Data
                    </td>
                  </tr>
                )}
                {values.overhead?.map((raw, index) => {
                  return (
                    <tr>
                      <td>{index + 1}</td>
                      <td>{raw?.overhead?.label || ''}</td>
                      <td>{formatRupiah(raw?.cost || 0)}</td>
                      <td>
                        <button
                          type='button'
                          className='btn btn-danger'
                          onClick={() => {
                            const copyDeleted = values.overheadDeleted?.slice(0) || []
                            copyDeleted.push(raw)
                            setFieldValue('overheadDeleted', copyDeleted)
                            remove(index)
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </>
            )}
          />
        </tbody>
      </table>
    </>
  )
}

type Props = {
  onSubmit: (values: any) => void
}

const AverageForm = ({onSubmit}: Props) => {
  const [form, setForm] = useState({
    overhead: null,
    cost: '',
  } as any)

  return (
    <tr>
      <td className='w-50' colSpan={2}>
        <DropdownOverhead
          value={form.overhead}
          onChange={(newValue: any) => {
            setForm({...form, overhead: newValue})
          }}
        />
      </td>
      <td className='w-50'>
        <div className='d-flex flex-row gap-3'>
          <div className='d-flex w-100'>
            <div className='input-group'>
              <input
                type='text'
                className={clsx('form-control', {
                  // 'is-invalid': Boolean(errors?.details?.[index]?.quantity),
                })}
                aria-label='Quantity'
                aria-describedby='qty'
                disabled={!Boolean(form?.overhead)}
                // onBlur={handleBlur(`raw_material.[${index}].qty`)}
                // value={(values?.raw_material?.[index]?.qty || '')?.toString()}
                value={form.cost}
                onChange={(e) => {
                  try {
                    parseInt(e.target.value)
                    setForm({...form, cost: e.target.value})
                  } catch (error) {}
                }}
              />
            </div>
          </div>
        </div>
      </td>
      <td>
        <button
          className='btn btn-primary w-100'
          type='button'
          onClick={() => {
            // handle push
            if (!form.overhead || !form.cost) {
              return
            }
            // push({
            //   __isNew__: true,
            //   raw_material: form.raw_material,
            //   qty: form.quantity,
            // })
            onSubmit({__isNew__: true, ...form})
            setForm({overhead: null, cost: ''})
          }}
        >
          Add
        </button>
      </td>
    </tr>
  )
}

export default CogManufacturedOverhead
