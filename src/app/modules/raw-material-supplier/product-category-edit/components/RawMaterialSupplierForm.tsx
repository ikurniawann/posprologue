import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { mediaUpload } from '@/app/core/media/_requests'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import {
  getProductCategoryById
} from '../../core/_requests'

const supplierScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  code_category: Yup.string().required('Kode tidak boleh kosong'),
  address: Yup.string().required('Address tidak boleh kosong'),
  email: Yup.string().required('Email tidak boleh kosong'),
  phone_number: Yup.string().required('Phone Number tidak boleh kosong'),
})

const supplierInitialValue = {
  name: '',
  code_category: '',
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

  const {data: response} = useQuery(
    `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
    () => {
      return getProductCategoryById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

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
    validationSchema: supplierScheme,
    initialValues: supplierInitialValue,
    onSubmit: (values) => {
      if (!id) {
        // createProductCategory(values)
        //   .then((data) => {
        //     navigate('/master-data/product/category/list')
        //   })
        //   .catch((err) => console.error(err))
        return
      }

      // updateProductCategory(id, values)
      //   .then((data) => {
      //     navigate('/master-data/product/category/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        name: data?.name || '',
        code_category: data?.code_category || '',
        address: '',
        email: '',
        phone_number: '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  const handleFileChange = async (event) => {
    const file = event.target.files[0]
    if (file) {
      try {
        setUploadLoading(true)
        const res = await mediaUpload(file)

        if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          // setSelectedFile({...selectedFile, preview: res?.data?.url})
          setFieldValue('image_thumbnail_url', res?.data?.url)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setUploadLoading(false)
      }
    } else {
      // setSelectedFile(null)
    }
  }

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
                  isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                  errorMessage={errors?.name}
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Code'
                  isValid={!(Boolean(errors?.code_category) && Boolean(touched.code_category))}
                  errorMessage={errors?.code_category}
                  value={values.code_category}
                  onChange={handleChange('code_category')}
                  onBlur={handleBlur('code_category')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Address'
                  isValid={!(Boolean(errors?.address) && Boolean(touched.address))}
                  errorMessage={errors?.address}
                  value={values.address}
                  onChange={handleChange('address')}
                  onBlur={handleBlur('address')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Email'
                  isValid={!(Boolean(errors?.email) && Boolean(touched.email))}
                  errorMessage={errors?.email}
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-12 mb-10'>
                <InputGroup
                  label='Phone Number'
                  isValid={!(Boolean(errors?.phone_number) && Boolean(touched.phone_number))}
                  errorMessage={errors?.phone_number}
                  value={values.phone_number}
                  onChange={handleChange('phone_number')}
                  onBlur={handleBlur('phone_number')}
                  readOnly={isReadOnly}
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
          {!isReadOnly && <button className='btn btn-primary'>Save Changes</button>}
        </div>
      </div>
    </form>
  )
}

export { RawMaterialSupplierForm }

