import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelectBody} from '@/_metronic/partials/content/dropdown-select/DropdownSelectBody'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useSwal} from '@/app/core/SwalProvider'
import {FieldArrayRenderProps, useFormikContext} from 'formik'
import {uniqueId} from 'lodash'
import {FC, useMemo, useState} from 'react'
import {useParams} from 'react-router-dom'
import {useRawMaterialForm} from '../../core/RawMaterialFormProvider'
import {DropdownRawMaterialPriceHasMapping} from './DropdownRawMaterialPriceHasMapping'
import {formatRupiah} from '@/app/utils'

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
  index: number
  data: any
}
const RowItem: FC<Props> = ({isReadOnly, arrayHelpers, index, data}) => {
  const {values, handleChange, handleBlur, touched, errors, setFieldValue} = useFormikContext<any>()
  const [unit, setUnit] = useState<any>([])

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'unit') {
      arrayHelpers.replace(i, {
        ...x,
        unit: value,
      })
    }
  }

  const x = useMemo(() => {
    return values.details?.[index]
  }, [values])
  const i = useMemo(() => index, [])

  const {id} = useParams()
  const {swal} = useSwal()
  const {toDelete, setToDelete} = useRawMaterialForm()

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
        id: uniqueId(''),
        raw_material: undefined,
        category: '',
        quantity: 0,
        unit: undefined,
        type: '',
      })
    }
    arrayHelpers.remove(i)
  }

  // quantity_request

  return (
    <>
      <tr key={x.id}>
        <td>{i + 1}</td>
        <td className='min-w-150px'>
          {data?.status_transfer === 'Request' || isReadOnly ? (
            x.raw_material?.label
          ) : (
            <DropdownRawMaterialPriceHasMapping
              isClearable={false}
              currentValue={x.raw_material}
              onValueChange={(newValue) => {
                if (newValue) {
                  arrayHelpers.replace(i, {
                    ...x,
                    raw_material: newValue,
                    category: x?.category || '',
                    quantity: x?.quantity || 0,
                    unit: x?.unit || null,
                    type: x?.type || '',
                  })

                  let tmpUnit: any = []
                  if (newValue && newValue.large_unit_id) {
                    tmpUnit.push({
                      label: newValue.large_unit_name,
                      value: newValue.large_unit_id,
                      other: 'large',
                    })
                  }
                  if (
                    newValue &&
                    newValue.small_unit_id &&
                    tmpUnit.find((item) => newValue.small_unit_id !== item.value)
                  ) {
                    tmpUnit.push({
                      label: newValue.small_unit_name,
                      value: newValue.small_unit_id,
                      other: 'small',
                    })
                  }
                  setUnit(tmpUnit)
                } else {
                  arrayHelpers.replace(i, {
                    ...x,
                    raw_material: newValue,
                    category: '',
                    quantity: 0,
                    unit: null,
                    type: '',
                  })
                }
              }}
            />
          )}
        </td>
        {/* <td className='min-w-200px'>
          {x &&
            x?.raw_material &&
            x?.raw_material?.category &&
            `${x?.raw_material?.category?.name}`}
        </td> */}
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>
                {`${formatRupiah(x.quantity_request)}`}&nbsp;{x.unit?.label}
              </div>
            </div>
          </>
        </td>
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px '>
                {isReadOnly ? (
                  `${formatRupiah(x.quantity_transfer)} ${x.unit?.label}`
                ) : (
                  <InputGroup
                    placeholder='Qty'
                    value={values.details[i].quantity_transfer}
                    onChange={(e) => {
                      let qty = parseInt(e.target.value ?? '0')
                      if (qty > x.quantity_request) {
                        qty = x.quantity_request
                      }

                      if (isNaN(qty)) {
                        qty = 0
                      }

                      setFieldValue(`details.[${i}].quantity_transfer`, qty)
                    }}
                    readOnly={!Boolean(x.raw_material)}
                  />
                )}
              </div>
              <div className='w-175px align-self-center'>
                {data?.status_transfer === 'Request' || isReadOnly ? null : (
                  <DropdownSelectBody
                    options={unit}
                    value={x.unit || undefined}
                    onChange={onChangeSelected('unit')}
                    placeholder='Select Unit'
                    // isDisabled={!Boolean(x.raw_material)}
                    isDisabled
                  />
                )}
              </div>
            </div>
          </>
        </td>
        {data?.status_transfer !== 'Request' && !isReadOnly && (
          <td className='text-start w-125px'>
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
