import { mediaUpload } from '@/app/core/media/_requests'
import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { FieldArray, FormikProvider, useFormik } from 'formik'
import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import ReactQuill from 'react-quill'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import * as Yup from 'yup'
// import {
//   createBmoProduct,
//   getBmoProductById,
//   updateBmoProduct,
// } from '../../core/_requests'
import { toast } from 'react-toastify'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { priorities } from '../../core/_dummy'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { BmoProductTable } from './BmoProductTable'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { createBomProduct } from '../../core/_request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const collectionScheme = Yup.object().shape({
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object()
        .required('Raw Material is required')
        .typeError('Raw Material is required'),
      qty: Yup.number().required('Quantity is required'),
    })
  ),
  hpp_before: Yup.number().required('HPP Before is required').default(0),
  hpp: Yup.number().required('HPP is required').default(0),
})

const collectionInitialValue = {
  hpp_before: 0,
  hpp: 0,
  raw_material: [
    {
      raw_material: null,
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
  ],
}

const BmoProductForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const queryClient = useQueryClient()

  const { pathname } = useLocation()
  const [param] = useSearchParams()
  console.log({ param: param.get('product_id') })
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  // const {data: response} = useQuery(
  //   `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
  //   () => {
  //     return getBmoProductById(id)
  //   },
  //   {
  //     cacheTime: 0,
  //     enabled: enabledQuery,
  //   }
  // )

  const { mutate: createProductBom, isLoading: createProductBomLoading } = useMutation(
    ['create-product-bom'],
    (data: any) => {
      return createBomProduct(data)
    },
    {
      onSuccess: (res: BaseResponse<any>) => {
        if (res?.response?.message_en === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Product BoM berhasil dibuat')
          navigate('/product/bill-of-material/list')
        }
      },
    }
  )

  const productBomForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      const body = {
        product_id: param?.get('product_id'),
        product_name: param?.get('product_name'),
        variant_sku: param?.get('sku'),
        variant_name: param?.get('variant_name'),
        details: values.raw_material.map((x: any) => ({
          raw_material_id: x.raw_material?.value,
          raw_material_name: x.raw_material?.label,
          raw_material_price: x.raw_material?.raw?.price || 0,
          unit_large_id: x?.raw_material?.raw?.large_unit_id,
          unit_large_name: x?.raw_material?.raw?.large_unit_name,
          unit_type: 'small',
          conversion: x?.raw_material?.raw?.conversion,
          quantity: Number(x.qty),
        })),
      }

      if (!id) {
        createProductBom(body)
        return
      }

      // updateBmoProduct(id, values)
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
  } = productBomForm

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

  const subTotal = useMemo(() => {
    const total = values?.raw_material?.reduce((sum, a) => {
      const price = (a?.raw_material as any)?.raw?.price || 0
      const sub = price * (a?.qty || 0)

      return sum + sub
    }, 0)

    return total
  }, [values?.raw_material])

  return (
    <FormikProvider value={productBomForm}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush shadow-wit-2 py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Bill of Materials</h2>
              </div>
            </div>
            <div className='card-body'>
              <BmoProductTable />
              <div className='row mt-5'>
                <div className='col-12 col-lg-6 mb-10'></div>
                {/* {isReadOnly && ( */}
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>HPP Before</label>
                  <InputGroup
                    disabled={true}
                    value={values.hpp_before}
                    type='number'
                    onChange={handleChange('hpp_before')}
                  />
                  <label className='form-label mt-3'>HPP</label>
                  <InputGroup
                    disabled={true}
                    value={subTotal}
                    type='number'
                    onChange={handleChange('hpp')}
                  />
                </div>
                {/* )} */}
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/product/bill-of-material/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <button
                className='btn btn-primary'
                disabled={uploadLoading || createProductBomLoading}
              >
                Save Changes
              </button>
            )}
          </div>
        </div>
      </form>
    </FormikProvider>
  )
}

export { BmoProductForm }
