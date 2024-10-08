import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelectBody} from '@/_metronic/partials/content/dropdown-select/DropdownSelectBody'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useSwal} from '@/app/core/SwalProvider'
import {FieldArrayRenderProps, useFormikContext} from 'formik'
import {uniqueId} from 'lodash'
import {FC, useMemo, useState} from 'react'
import {useParams} from 'react-router-dom'
import {DropdownRawMaterialPriceHasMapping} from './DropdownRawMaterialPriceHasMapping'
import {useRawMaterialForm} from '@/app/modules/store-request-approval/core/RawMaterialFormProvider'

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
  index: number
}
const RowItem: FC<Props> = ({isReadOnly, arrayHelpers, index}) => {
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

  console.log({x})

  return (
    <>
      <tr key={x.id}>
        <td>{i + 1}</td>
        <td className='min-w-150px'>
          {isReadOnly ? (
            x.raw_material?.label
          ) : (
            <DropdownRawMaterialPriceHasMapping
              // key={JSON.stringify(transferDropdownSourceFormValue)}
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
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>
                {isReadOnly ? (
                  `${x?.raw_material?.qty_before} ${x?.raw_material?.unit_name}`
                ) : (
                  <InputGroup
                    placeholder='Qty'
                    value={values.details[i].quantity}
                    onChange={handleChange(`details.[${i}].quantity`)}
                    readOnly={!Boolean(x.raw_material)}
                  />
                )}
              </div>
            </div>
          </>
        </td>
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>
                {isReadOnly ? (
                  `${x?.raw_material?.qty_after} ${x?.raw_material?.unit_name}`
                ) : (
                  <InputGroup
                    placeholder='Qty'
                    value={values.details[i].quantity}
                    onChange={handleChange(`details.[${i}].quantity`)}
                    readOnly={!Boolean(x.raw_material)}
                  />
                )}
              </div>
            </div>
          </>
        </td>
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>
                {isReadOnly ? (
                  `${x?.raw_material?.qty_difference} ${x?.raw_material?.unit_name}`
                ) : (
                  <InputGroup
                    placeholder='Qty'
                    value={values.details[i].quantity}
                    onChange={handleChange(`details.[${i}].quantity`)}
                    readOnly={!Boolean(x.raw_material)}
                  />
                )}
              </div>
            </div>
          </>
        </td>
        {!isReadOnly && (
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
