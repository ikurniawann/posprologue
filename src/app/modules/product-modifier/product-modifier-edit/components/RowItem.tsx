import {useSwal} from '@/app/core/SwalProvider'
import {formatRupiah, removeDots} from '@/app/utils'
import {KTIcon} from '@/_metronic/helpers'
import clsx from 'clsx'
import {FieldArrayRenderProps, useFormikContext} from 'formik'
import {uniqueId} from 'lodash'
import {FC, useEffect, useMemo} from 'react'
import {useParams} from 'react-router-dom'
import {DropdownRawMaterial} from './DropdownRawMaterial'
import { useProductProviderForm } from '@/app/modules/product-modifier/core/ProductModifierFormProvider'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'

type ValueRange = {
  minimum: number,
  maximum: number
}

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
  index: number,
  valueRange: ValueRange,
  setIsMaxQtyValid: any
  isMaxQtyValid: any
}
const RowItem: FC<Props> = ({isReadOnly, arrayHelpers, index, valueRange, setIsMaxQtyValid, isMaxQtyValid}) => {
  const {values, handleChange, handleBlur, touched, errors, setFieldValue} = useFormikContext<any>()

  const x = useMemo(() => {
    return values.details?.[index]
  }, [values])
  const i = useMemo(() => index, [])

  const {id} = useParams()
  const {swal} = useSwal()
  const {toDelete, setToDelete} = useProductProviderForm()

  const handleDeleteDetail = () => {
    if (id) {
      swal
        ?.fire({
          html: 'Apakah anda yakin ingin menghapus data ini?',
          icon: 'warning',
          buttonsStyling: false,
          confirmButtonText: 'Ya, hapus!',
          cancelButtonText: 'Tidak, batal',
          showCancelButton: true,
          customClass: {
            confirmButton: 'btn fw-bold btn-danger',
            cancelButton: 'btn fw-bold btn-active-light-primary',
          },
        })
        .then(async (value) => {
          if (value.isConfirmed) {
            const copyDeleted = toDelete.slice(0)
            copyDeleted.push(x.id)
            setToDelete(copyDeleted)
            deleteDetail()
          }
        })

      return
    }

    deleteDetail()
  }

  const deleteDetail = () => {
    if (values.details.length === 1) {
      arrayHelpers.push({
        name: '',
        min_quantity: 0,
        max_quantity: 0,
        price: 0,
        sold_out: false,
        active: false,
        action: 'create'
      })
    }
    arrayHelpers.replace(i, {
      guid: x.guid,
      name: x.name,
      min_quantity: x.min_quantity,
      max_quantity: x.max_quantity,
      price: x.price,
      sold_out: x.sold_out,
      active: x.active,
      action: 'delete'
    })
  }

  useEffect(() => {
    const listItem = isMaxQtyValid
    if (!listItem.find((item) => item.index === i)) {
      setIsMaxQtyValid((prevState) => ([
        ...prevState,
        {
          index: i,
          valid: values.details[i].max_quantity <= valueRange.maximum
        }
      ]))
    } else {
      setIsMaxQtyValid(listItem.map((item, index) => {
        if (index === i) {
          return {
            index: i,
            valid: values.details[i].max_quantity <= valueRange.maximum
          }
        } else {
          return item
        }
      }))
    }
  }, [values.details[i].max_quantity])

  return (
    <>
      <tr key={x.id}>
        <td>{i + 1}</td>
        <td className='min-w-150px'>
          {isReadOnly ? (
            `${x.name}`
          ) : (
            <>
              <div className='d-flex'>
                <div className='input-group'>
                  <input
                    type='text'
                    className={clsx('form-control', {
                      'is-invalid': Boolean(errors?.details?.[i]?.name),
                    })}
                    aria-label='Name'
                    aria-describedby='name'
                    onBlur={handleBlur(`details.[${i}].name`)}
                    value={values.details[i].name}
                    onChange={handleChange(`details.[${i}].name`)}
                  />
                </div>
              </div>
              <span className='text-danger mt-1'>{errors?.details?.[i]?.name}</span>
            </>
          )}
        </td>
        <td className='min-w-200px'>
          {isReadOnly ? (
            `${x.min_quantity}`
          ) : (
            <>
              <div className='d-flex'>
                <div className='input-group'>
                  <input
                    type='text'
                    className={clsx('form-control', {
                      'is-invalid': Boolean(errors?.details?.[i]?.min_quantity),
                    })}
                    aria-label='Minimum Quantity'
                    aria-describedby='min_quantity'
                    // onBlur={handleBlur(`details.[${i}].min_quantity`)}
                    value={formatRupiah(values.details[i].min_quantity) || ''}
                    onChange={(e) => {
                      try {
                        const numberQty = parseInt(removeDots(e.target.value?.toString()))
                        setFieldValue(`details.[${i}].min_quantity`, isNaN(numberQty) ? '' : numberQty)
                      } catch (error) {
                        setFieldValue(`details.[${i}].min_quantity`, '')
                      }
                    }}
                  />
                </div>
              </div>
              <span className='text-danger mt-1'>{errors?.details?.[i]?.min_quantity}</span>
            </>
          )}
        </td>
        <td className='min-w-200px'>
          {isReadOnly ? (
            `${x.max_quantity}`
          ) : (
            <>
              <div className='d-flex'>
                <div className='input-group'>
                  <input
                    type='text'
                    name={`details.[${i}].max_quantity`}
                    className={clsx('form-control', {
                      'is-invalid': Boolean(errors?.details?.[i]?.max_quantity) || values.details[i].max_quantity > valueRange.maximum
                    })}
                    aria-label='Maximum Quantity'
                    aria-describedby='max_quantity'
                    onBlur={handleBlur(`details.[${i}].max_quantity`)}
                    value={formatRupiah(values.details[i].max_quantity) || ''}
                    onChange={(e) => {
                      try {
                        const numberQty = parseInt(removeDots(e.target.value?.toString()))
                        setFieldValue(`details.[${i}].max_quantity`, isNaN(numberQty) ? '' : numberQty)
                      } catch (error) {
                        setFieldValue(`details.[${i}].max_quantity`, '')
                      }
                    }}
                  />
                </div>
              </div>
              <span className='text-danger mt-1'>{errors?.details?.[i]?.max_quantity}</span>
              {
                values.details[i].max_quantity > valueRange.maximum && (
                  <span className='text-danger mt-1'>Max Quantity tidak boleh lebih besar dari Max quantity di atas</span>
                )
              }
            </>
          )}
        </td>
        <td className='min-w-200px'>
          {isReadOnly ? (
            `${formatRupiah(x.price)}/${x?.raw_material?.unit_large_name}`
          ) : (
            <div className='d-flex'>
              <div className='input-group'>
                <input
                  type='text'
                  className={clsx('form-control', {
                    'is-invalid': Boolean(errors?.details?.[i]?.price),
                  })}
                  aria-label='Price'
                  aria-describedby='price'
                  onBlur={handleBlur(`details.[${i}].price`)}
                  value={formatRupiah(values.details[i].price) || ''}
                  onChange={(e) => {
                    try {
                      const numberPrice = parseInt(removeDots(e.target.value?.toString()))
                      setFieldValue(`details.[${i}].price`, isNaN(numberPrice) ? '' : numberPrice)
                    } catch (error) {
                      setFieldValue(`details.[${i}].price`, '')
                    }
                  }}
                />
                <span className='text-danger mt-1'>{errors?.details?.[i]?.price}</span>
              </div>
            </div>
          )}
        </td>
        <td className='min-w-200px'>
          {isReadOnly ? (
            `${x.sold_out}`
          ) : (
            <div className='d-flex'>
              <div className='input-group'>
                <Toggle
                  id={`sold_out_${i}`}
                  checked={values.details[i].sold_out}
                  onChange={handleChange(`details.[${i}].sold_out`)}
                />
              </div>
            </div>
          )}
        </td>
        <td className='min-w-200px'>
          {isReadOnly ? (
            `${x.active}`
          ) : (
            <div className='d-flex'>
              <div className='input-group'>
                <Toggle
                  id={`active_${i}`}
                  checked={values.details[i].active}
                  onChange={handleChange(`details.[${i}].active`)}
                />
              </div>
            </div>
          )}
        </td>
        {!isReadOnly && (
          <td className='w-125px'>
            <button
              className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-5'
              onClick={handleDeleteDetail}
            >
              <KTIcon iconName='trash' className='fs-3 text-danger' />
            </button>
          </td>
        )}
      </tr>
    </>
  )
}

export {RowItem}
