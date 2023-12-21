import { useSwal } from '@/app/core/SwalProvider'
import { FieldArrayRenderProps, useFormikContext } from 'formik'
import { uniqueId } from 'lodash'
import { FC, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useRawMaterialForm } from '../../core/RawMaterialFormProvider'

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

  return (
    <>
      <tr key={x.id}>
        <td>{i + 1}</td>
        <td className='min-w-150px'>{x.raw_material?.label}</td>
        <td className='min-w-200px'>
          {x &&
            x?.raw_material &&
            x?.raw_material?.category &&
            `${x?.raw_material?.category?.name}`}
        </td>
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>{`${x.quantity_request}`}</div>
              <div className='w-175px'>{x.unit?.label}</div>
            </div>
          </>
        </td>
        <td className='min-w-150px w-300px'>
          <>
            <div className='row'>
              <div className='w-125px'>{`${x.quantity_transfer}`}</div>
              <div className='w-175px'>{x.unit?.label}</div>
            </div>
          </>
        </td>
        {/* {!isReadOnly && (
          <td className='text-start w-125px'>
            <button
              className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-5'
              onClick={handleDeleteDetail}
            >
              <KTIcon iconName='trash' className='fs-3 text-danger' />
            </button>
          </td>
        )} */}
      </tr>
    </>
  )
}

export { RowItem }

