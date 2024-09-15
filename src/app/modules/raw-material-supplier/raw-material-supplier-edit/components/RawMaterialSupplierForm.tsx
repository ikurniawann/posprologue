import { isNotEmpty } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { isAxiosError } from 'axios'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { createSupplier, updateSupplier } from '../../core/_requests'

const supplierScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  code_supplier: Yup.string().required('Kode tidak boleh kosong'),
  address: Yup.string().required('Address tidak boleh kosong'),
  email: Yup.string().required('Email tidak boleh kosong'),
  phone_number: Yup.string().required('Phone Number tidak boleh kosong'),
})

const supplierInitialValue = {
  name: '',
  code_supplier: '',
  address: '',
  email: '',
  phone_number: '',
}

const RawMaterialSupplierForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)
  const {data, refetch} = useDetailResponse()

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    setFieldValue,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: supplierScheme,
    initialValues: supplierInitialValue,
    onSubmit: (values) => {
      if (!id) {
        const body = {
          code_supplier: values.code_supplier,
          name: values.name,
          address: values.address,
          email: values.email,
          phone_number: values.phone_number,
          long: null,
          lat: null,
        }

        createSupplier(body)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/raw-material/purchase-order/supplier/list')
              return
            }

            toast.error(data?.response?.message_en)
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              console.error(err)
              toast.error(err?.response?.data?.response?.message_en)
            }
          })
        return
      }

      const body = {
        code_supplier: values.code_supplier,
        name: values.name,
        address: values.address,
        email: values.email,
        phone_number: values.phone_number,
        long: null,
        lat: null,
      }

      updateSupplier(id, body)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/raw-material/purchase-order/supplier/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => {
          if (isAxiosError(err)) {
            console.error(err)
            toast.error(err?.response?.data?.response?.message_en)
          }
        })
    },
  })

  useEffect(() => {
    if (id && data) {
      setValues({
        name: data?.name || '',
        code_supplier: data?.code_supplier || '',
        address: data?.address || '',
        email: data?.email || '',
        phone_number: data?.phone_number || '',
      })
    }
  }, [id, data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Name'
                  placeholder='Name'
                  isValid={!Boolean(errors?.name)}
                  errorMessage={touched?.name ? errors?.name?.toString() : ''}
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={true}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Code'
                  placeholder='Code'
                  isValid={!Boolean(errors?.code_supplier)}
                  errorMessage={touched?.code_supplier ? errors?.code_supplier?.toString() : ''}
                  value={values.code_supplier}
                  onChange={handleChange('code_supplier')}
                  onBlur={handleBlur('code_supplier')}
                  readOnly={isReadOnly}
                  required={true}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Address'
                  placeholder='Address'
                  isValid={!Boolean(errors?.address)}
                  errorMessage={touched?.address ? errors?.address?.toString() : ''}
                  value={values.address}
                  onChange={handleChange('address')}
                  onBlur={handleBlur('address')}
                  readOnly={isReadOnly}
                  required={true}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Email'
                  placeholder='Email'
                  isValid={!Boolean(errors?.email)}
                  errorMessage={touched?.email ? errors?.email?.toString() : ''}
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  readOnly={isReadOnly}
                  required={true}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-12 mb-10'>
                <InputGroup
                  label='Phone Number'
                  placeholder='Phone Number'
                  isValid={!Boolean(errors?.phone_number)}
                  errorMessage={touched?.phone_number ? errors?.phone_number?.toString() : ''}
                  value={values.phone_number}
                  onChange={handleChange('phone_number')}
                  onBlur={handleBlur('phone_number')}
                  readOnly={isReadOnly}
                  required={true}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-end'>
          <Link to='/raw-material/purchase-order/supplier/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!isReadOnly && (
            <button type='submit' className='btn btn-primary' disabled={!isValid}>
              Save Changes
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export { RawMaterialSupplierForm }

