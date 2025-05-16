import { isNotEmpty } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { useProductPrice } from '@/app/modules/product-price/core/PriceProvider'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { useListView } from '../core/ListViewProvider'
import { useQueryRequest } from '../core/QueryRequestProvider'
import { useQueryResponse } from '../core/QueryResponseProvider'
import { TableGroup } from '../core/_models'
import { createTableGroup, updateTableGroup } from '../core/_requests'

type Props = {
  isLoading?: boolean
  data?: TableGroup
}

const tableGroupScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  status: Yup.string().nullable().default(''),
})

const tableGroupInitialValue = {
  name: '',
  status: '',
  outlet_guid: '',
}

const SetupTableGroupModalForm: React.FC<Props> = ({data}) => {
 const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {itemId, setItemId, itemIdForUpdate, outletGuid} = useListView()
 console.log("outletGuid", outletGuid)
  const {selectedOutlet, itemSku} = useProductPrice()
  const {refetch} = useQueryResponse()
  const {state, updateState} = useQueryRequest()

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = useFormik({
    validationSchema: tableGroupScheme,
    initialValues: tableGroupInitialValue,
    onSubmit: (values) => {
      console.log('values', values)
      if (!data) {

        createTableGroup(values)
          .then((data) => {
            toast.success('Table Group berhasil dibuat')
            // navigate(`/master-data/outlet/printer/${id}`)
            refetch()
            setItemId!(undefined!)
          })
          .catch((err) => console.error(err))
        return
      }

      updateTableGroup(data.guid ?? '', values)
        .then((data) => {
          toast.success('Table Group berhasil diubah')
          // navigate(`/master-data/outlet/printer/${id}`)
          refetch()
          setItemId!(undefined!)
        })
        .catch((err) => console.error(err))
    },
  })

  const handleChangeForm = (field: string, data: any) => (e: any) => {
    setFieldValue(field, e.target.checked ? 'active' : 'nonactive')
  }

  useEffect(() => {
    if (data) {
      setValues({
        name: data?.name || '',
        status: data?.status || '',
        outlet_guid: outletGuid || '',
      })

      if (itemIdForUpdate === 1) {
        setIsReadOnly(false)
      } else {
        setIsReadOnly(true)
      }
    } else {
      setValues({
        name: '',
        status: '',
        outlet_guid: outletGuid || '',
      })
    }
  }, [])

  // useEffect(() => {
    // if (selectedOutlet) {
    //   updateState({
    //     ...state,
    //     filter: {
    //       ...state.filter,
    //       set_outlet_id: Boolean(selectedOutlet?.value),
    //       outlet_id_value: selectedOutlet?.value,
    //     },
    //   })
    // }
  // }, [selectedOutlet])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10 py-4'>
        <div className='row'>
          <div className='col-lg-6'>
            <InputGroup
              label='Name'
              isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
              errorMessage={errors?.name}
              value={values.name}
              onChange={handleChange('name')}
              onBlur={handleBlur('name')}
              disabled={isReadOnly}
            />
          </div>
          <div className='col-lg-6'>
          <label className='form-label'>Status</label>
            <Toggle
              id={`status`}
              checked={values.status.toLowerCase() === 'active'}
              disabled={isReadOnly}
              onChange={handleChangeForm('status', values.status)}
            />
          </div>
        </div>
        <div className='card-footer'>
          <div className='d-flex justify-content-end'>
            <div onClick={() => setItemId!(undefined!)} className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </div>
            {!isReadOnly && <button className='btn btn-primary'>Save Changes</button>}
          </div>
        </div>
      </div>
    </form>
  )
}

export { SetupTableGroupModalForm }

