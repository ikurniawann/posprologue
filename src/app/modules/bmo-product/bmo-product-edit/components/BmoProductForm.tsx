import {mediaUpload} from '@/app/core/media/_requests'
import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {useEffect, useMemo, useState} from 'react'
import {useMutation, useQuery, useQueryClient} from 'react-query'
import ReactQuill from 'react-quill'
import {Link, useLocation, useNavigate, useParams, useSearchParams} from 'react-router-dom'
import * as Yup from 'yup'
// import {
//   createBmoProduct,
//   getBmoProductById,
//   updateBmoProduct,
// } from '../../core/_requests'
import {toast} from 'react-toastify'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {priorities} from '../../core/_dummy'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {BmoProductTable} from './BmoProductTable'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {
  createBomProduct,
  createBomProductDetail,
  deleteBomProductDetail,
  getBomProduct,
  updateBomProduct,
  updateBomProductDetail,
} from '../../core/_request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BomProductDetailResponse} from '../../core/_models'
import {formatIntl} from '@/app/utils'
import {useAuth} from '@/app/modules/auth'

const collectionScheme = Yup.object().shape({
  product_id: Yup.string().notRequired(),
  product_name: Yup.string().notRequired(),
  variant_id: Yup.string().notRequired(),
  variant_name: Yup.string().notRequired(),
  sku: Yup.string().notRequired(),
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

const collectionInitialValue: any = {
  product_id: '',
  product_name: '',
  variant_id: '',
  sku: '',
  variant_name: '',
  hpp_before: 0,
  hpp: 0,
  raw_material: [
    {
      __isNew__: true,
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
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const queryClient = useQueryClient()
  const {currentUser} = useAuth()

  const {pathname} = useLocation()
  const [param] = useSearchParams()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  const {data: productData} = useQuery<BomProductDetailResponse>(
    `${QUERIES.PRODUCT_BOM_LIST}-${id}`,
    () => {
      return getBomProduct(id || '')
    },
    {enabled: enabledQuery}
  )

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

  const {mutate: createProductBom, isLoading: createProductBomLoading} = useMutation(
    ['create-product-bom'],
    (data: any) => {
      return createBomProduct(data)
    },
    {
      onSuccess: (res: BaseResponse<any>) => {
        console.log({res})
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Product BoM berhasil dibuat')
          navigate('/product/bill-of-material/list')
        }
      },
    }
  )

  const {mutate: updateProductBom, isLoading: updateProductBomLoading} = useMutation(
    ['update-product-bom'],
    (data: any) => {
      return updateBomProduct(data.id, data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Product BoM berhasil diubah')
          navigate('/product/bill-of-material/list')
        }
      },
      onError: (err) => {
        console.error(err)
      },
    }
  )

  const productBomForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: async (values) => {
      const body: any = {
        outlet_id: currentUser?.detail_data?.outlet?.guid,
        product_id: values?.product_id || param?.get('product_id'),
        // product_name: values?.product_name || param?.get('product_name'),
        variant_id: values?.variant_id || param?.get('variant_id'),
        // variant_sku: values?.sku || param?.get('sku'),
        // variant_name: values?.variant_name || param?.get('variant_name'),
        details: values.raw_material.map((x: any) => ({
          raw_material_id: x.raw_material?.value,
          // raw_material_name: x.raw_material?.label,
          // raw_material_price: x.raw_material?.raw?.price || 0,
          // unit_large_id: x?.raw_material?.raw?.large_unit_id,
          // unit_large_name: x?.raw_material?.raw?.large_unit_name,
          // unit_type: 'small',
          // conversion: x?.raw_material?.raw?.conversion,
          quantity: Number(x.qty),
        })),
      }

      if (!id) {
        createProductBom(body)
        return
      }

      body.id = id

      const toCreate: any[] = [],
        toUpdate: any[] = [],
        toDelete: any[] = []
      for (let raw of values?.raw_material) {
        // check if there is a new item
        if (raw?.__isNew__) {
          toCreate.push({
            raw_material_id: raw?.raw_material?.value,
            // raw_material_name: raw?.raw_material?.label,
            // raw_material_price: raw?.raw_material?.raw?.price,
            quantity: Number(raw?.qty),
            // unit_type: 'small',
            // unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            // unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            // conversion: raw?.raw_material?.raw?.conversion,
          })
        } else {
          toUpdate.push({
            // load data from get by id parent details (to ensure previous data like total_bom still exist)
            // ...raw?.from_details,
            // ...raw?.raw_material?.raw,
            raw_material_id: raw?.raw_material?.value,
            product_bom_guid: raw?.guid,
            // unit_large_id: raw.raw_material?.raw?.large_unit_id,
            // unit_large_name: raw.raw_material?.raw?.large_unit_name,
            // guid: raw.guid,
            quantity: Number(raw?.qty),
          })
        }
      }

      if (values?.deleted) {
        for (let deleted of values.deleted) {
          toDelete.push(deleted?.guid)
        }
      }

      const promises: any = []

      if (toCreate?.length) {
        promises.push(
          createBomProductDetail({
            id_product_bom: id,
            details: toCreate,
          })
        )
      }

      if (toDelete?.length) {
        promises.push(deleteBomProductDetail(id, {delete: toDelete}))
      }

      promises.push(updateBomProductDetail(id, {update: toUpdate}))

      try {
        await Promise.all(promises)
        updateProductBom(body)
      } catch (err) {
        console.log(err)
      }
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

  useEffect(() => {
    if (productData?.response?.data) {
      const data = productData?.response?.data

      setValues({
        product_id: data?.product_id || '',
        product_name: data?.product_name || '',
        variant_id: data?.product_variant_id || '',
        variant_name: data?.product_variant_name || '',
        sku: data?.product_variant_sku || '',
        hpp_before: data?.hpp_before || 0,
        raw_material:
          data?.product_bom_details?.map((x) => ({
            qty: x.quantity,
            guid: x.guid,
            raw_material: {
              label: x.raw_material_name,
              value: x.raw_material_id,
              raw: {
                ...x,
                large_unit_id: x.unit_large_id,
                large_unit_name: x.unit_large_name,
                unit_type: x.unit_type,
                price: x.raw_material_price || 0,
              },
            },
          })) || collectionInitialValue.raw_material,
      })
    }
  }, [productData])

  // useEffect(() => {
  //   if (location?.pathname?.includes('/detail')) {
  //     setIsReadOnly(true)
  //   }
  // }, [location])

  const subTotal = useMemo(() => {
    const total =
      values?.raw_material?.reduce((sum, a) => {
        const price = (a?.raw_material as any)?.raw?.price || 0
        const sub = price * (a?.qty || 0)

        return sum + sub
      }, 0) || 0
    console.log({total})

    return total
  }, [values?.raw_material])

  return (
    <FormikProvider value={productBomForm}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='row'>
            <div className='col-12 col-lg-8'>
              <div className='card card-flush shadow-wit-2 py-4'>
                <div className='card-header'>
                  <div className='card-title'>
                    <h2>Bill of Materials</h2>
                  </div>
                </div>
                <div className='card-body'>
                  <BmoProductTable />
                </div>
              </div>
            </div>
            <div className='col-12 col-lg-4'>
              <div className='card card-flush shadow-wit-2'>
                <div className='p-5'>
                  {/* <div className='col-12 col-lg-6 mb-10'></div> */}
                  {/* {isReadOnly && ( */}
                  <label className='form-label'>HPP Before</label>
                  <InputGroup
                    disabled={true}
                    value={formatIntl({num: values.hpp_before, fraction: 2})}
                    // type='number'
                    // onChange={handleChange('hpp_before')}
                  />
                  <label className='form-label mt-3'>HPP</label>
                  <InputGroup
                    disabled={true}
                    value={formatIntl({num: subTotal, fraction: 2})}
                    // type='number'
                    // onChange={handleChange('hpp')}
                  />
                  {/* )} */}
                </div>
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

export {BmoProductForm}
