import {mediaUpload} from '@/app/core/media/_requests'
import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import ReactQuill from 'react-quill'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
// import {
//   createBmoRawMaterial,
//   getBmoRawMaterialById,
//   updateBmoRawMaterial,
// } from '../../core/_requests'
import {toast} from 'react-toastify'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {priorities} from '../../core/_dummy'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {BmoRawMaterialTable} from './BmoRawMaterialTable'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'

const collectionScheme = Yup.object().shape({
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object().nullable(),
      qty: Yup.number().nullable(),
    })
  ),
  hpp_before: Yup.number(),
  hpp: Yup.number(),
})

const collectionInitialValue = {
  hpp_before: 0,
  hpp: 0,
  raw_material: [
    {
      raw_material: {
        name: 'Arabika 1',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
    {
      raw_material: {
        name: 'Arabika 2',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
  ],
}

const BmoRawMaterialForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  // const {data: response} = useQuery(
  //   `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
  //   () => {
  //     return getBmoRawMaterialById(id)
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
        // createBmoRawMaterial(values)
        //   .then((data) => {
        //     toast.success('Collection berhasil dibuat')
        //     navigate('/master-data/product/collection/list')
        //   })
        //   .catch((err) => console.error(err))
        // return
      }

      // updateBmoRawMaterial(id, values)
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

  // useEffect(() => {
  //   if (location?.pathname?.includes('/detail')) {
  //     setIsReadOnly(true)
  //   }
  // }, [location])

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
                <h2>Bill of Material</h2>
              </div>
            </div>
            <div className='card-body'>
              <BmoRawMaterialTable />
              <div className='row mt-5'>
                <div className='col-12 col-lg-6 mb-10'></div>
                {/* {isReadOnly && ( */}
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>HPP Before</label>
                  <InputGroup disabled={isReadOnly} value={'2'} />
                  <label className='form-label mt-3'>HPP</label>
                  <InputGroup disabled={isReadOnly} value={'15.000.000'} />
                </div>
                {/* )} */}
              </div>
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

export {BmoRawMaterialForm}
