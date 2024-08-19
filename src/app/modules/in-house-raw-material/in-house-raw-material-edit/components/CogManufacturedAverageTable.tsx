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

const CogManufacturedAverageTable = () => {
  const form = useFormikContext<any>()
  const {values, errors, handleBlur, handleChange, setFieldValue} = form
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/in-house-raw-material/detail')
  }, [pathname])

  return (
    <>
      <table
        className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
        id='production-raw-material-in-house-table'
      >
        <thead>
          <tr>
            <th className='w-40px'>No</th>
            <th>Raw Material</th>
            <th className='w-150px'>Quantity</th>
            <th className='w-150px'>Subtotal</th>
            {!isReadOnly && <th className='w-100px'>Action</th>}
          </tr>
        </thead>
        <tbody>
          <FieldArray
            name='averages'
            render={({push, remove}) => (
              <>
                <AverageForm
                  onSubmit={(values) => {
                    // setFieldValue('averages', [...(values.averages || []), values])
                    push(values)
                  }}
                />
                {values.averages?.map((raw, index) => {
                  const subtotal = (raw?.quantity || 0) * (raw?.raw_material?.raw?.price || 0)
                  return (
                    <tr>
                      <td>{index + 1}</td>
                      <td>{raw?.raw_material?.label || ''}</td>
                      <td>
                        {raw?.quantity || ''} {raw?.unit_large_name || ''}
                      </td>
                      <td>{formatRupiah(subtotal || 0)}</td>
                      {!isReadOnly && (
                        <td>
                          <button
                            type='button'
                            className='btn btn-danger'
                            onClick={() => {
                              const copyDeleted = values.bomDeleted?.slice(0) || []
                              copyDeleted.push(raw)
                              setFieldValue('bomDeleted', copyDeleted)
                              remove(index)
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      )}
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
    raw_material: null,
    quantity: '',
  } as any)
  return (
    <tr>
      <td></td>
      <td className='w-50'>
        <DropdownRawMaterial
          value={form.raw_material}
          onChange={(newValue: any) => {
            setForm({...form, raw_material: newValue})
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
                disabled={!Boolean(form?.raw_material)}
                // onBlur={handleBlur(`raw_material.[${index}].qty`)}
                // value={(values?.raw_material?.[index]?.qty || '')?.toString()}
                value={form.quantity}
                onChange={(e) => {
                  try {
                    parseInt(e.target.value)
                    setForm({...form, quantity: e.target.value})
                  } catch (error) {}
                }}
              />
              <span className='input-group-text' style={{fontSize: 12}} id='qty'>
                {form?.raw_material?.raw?.large_unit_name || 'unit'}
              </span>
            </div>
          </div>
        </div>
      </td>
      <td></td>
      <td>
        <button
          className='btn btn-primary w-100'
          type='button'
          onClick={() => {
            // handle push
            if (!form.raw_material || !form.quantity) {
              return
            }
            // push({
            //   __isNew__: true,
            //   raw_material: form.raw_material,
            //   qty: form.quantity,
            // })
            onSubmit({__isNew__: true, ...form})
            setForm({raw_material: null, quantity: ''})
          }}
        >
          Add
        </button>
      </td>
    </tr>
  )
}

export default CogManufacturedAverageTable
