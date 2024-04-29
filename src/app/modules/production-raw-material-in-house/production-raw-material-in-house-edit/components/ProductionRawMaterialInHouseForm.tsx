import {mediaUpload} from '@/app/core/media/_requests'
import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import ReactQuill from 'react-quill'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
// import {
//   createProductionRawMaterialInHouse,
//   getProductionRawMaterialInHouseById,
//   updateProductionRawMaterialInHouse,
// } from '../../core/_requests'
import {toast} from 'react-toastify'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {priorities} from '../../core/_dummy'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {ProductionRawMaterialInHouseFormTable} from './ProductionRawMaterialInHouseFormTable'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object().nullable(),
  pic: Yup.object().nullable(),
  priority: Yup.object().nullable(),
  date: Yup.string().nullable(),
  due_date: Yup.string().nullable(),
  delivery_date: Yup.string().nullable(),
  description: Yup.string().nullable(),
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object().nullable(),
      qty: Yup.number().nullable(),
    })
  ),
})

const collectionInitialValue = {
  outlet: null,
  pic: null,
  priority: null,
  date: null,
  due_date: null,
  delivery_date: null,
  description: '',
  raw_material: [
    {
      raw_material: null,
      qty: 0,
    },
  ],
}

const ProductionRawMaterialInHouseForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  // const {data: response} = useQuery(
  //   `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
  //   () => {
  //     return getProductionRawMaterialInHouseById(id)
  //   },
  //   {
  //     cacheTime: 0,
  //     enabled: enabledQuery,
  //   }
  // )

  const productionRawMaterialInHouseForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      if (!id) {
        // createProductionRawMaterialInHouse(values)
        //   .then((data) => {
        //     toast.success('Collection berhasil dibuat')
        //     navigate('/master-data/product/collection/list')
        //   })
        //   .catch((err) => console.error(err))
        // return
      }

      // updateProductionRawMaterialInHouse(id, values)
      //   .then((data) => {
      //     toast.success('Collection berhasil diubah')
      //     navigate('/master-data/product/collection/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = productionRawMaterialInHouseForm

  // useEffect(() => {
  //   if (response) {
  //     const data = response?.response?.data
  //     setValues({
  //       name: data?.name || '',
  //       code_collection: data?.code_collection || '',
  //       image_thumbnail_url: data?.image_thumbnail_url || '',
  //       description: data?.description || '',
  //     })
  //   }
  // }, [response])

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
    <FormikProvider value={productionRawMaterialInHouseForm}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush shadow-wit-2 py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Product Information</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Outlet</label>
                  <DropdownSelect placeholder='Select Outlet' />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>PIC</label>
                  <DropdownSelect placeholder='Select PIC' />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 mb-10'>
                  <label className='form-label'>Priority</label>
                  <DropdownSelect
                    placeholder='Select Priority'
                    options={priorities.map((x) => ({label: x, value: x}))}
                  />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Date</label>
                  <SingleDatePicker />
                </div>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Due Date</label>
                  <SingleDatePicker />
                </div>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Delivery Date</label>
                  <SingleDatePicker />
                </div>
              </div>
            </div>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Raw Material List</h2>
              </div>
            </div>
            <div className='card-body'>
              <ProductionRawMaterialInHouseFormTable />
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/master-data/product/collection/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <button className='btn btn-primary' disabled={uploadLoading}>
                Save Changes
              </button>
            )}
          </div>
        </div>
      </form>
    </FormikProvider>
  )
}

export {ProductionRawMaterialInHouseForm}
