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
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {
  createBomRawMaterial,
  createRawMaterialBomDetail,
  deleteRawMaterialBomDetail,
  getBomRawMaterial,
  updateBomRawMaterial,
  updateRawMaterialBomDetail,
} from '../../core/_request'
import {BomRawMaterialDetailResponse} from '../../core/_models'
import {formatIntl, formatRupiah} from '@/app/utils'
import {useAuth} from '@/app/modules/auth'

const collectionScheme = Yup.object().shape({
  raw_material_id: Yup.string().notRequired(),
  raw_material_name: Yup.string().notRequired(),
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
  raw_material_id: '',
  raw_material_name: '',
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

const BmoRawMaterialForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const queryClient = useQueryClient()
  const {currentUser} = useAuth()

  const {pathname} = useLocation()
  const [param] = useSearchParams()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/bill-of-material/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  const {data: productData} = useQuery<BomRawMaterialDetailResponse>(
    `${QUERIES.RAW_MATERIAL_BOM_LIST}-${id}`,
    () => {
      return getBomRawMaterial(id || '')
    },
    {enabled: enabledQuery}
  )

  const {mutate: createRawMaterialBom, isLoading: createRawMaterialBomLoading} = useMutation(
    ['create-raw-material-bom'],
    (data: any) => {
      return createBomRawMaterial(data)
    },
    {
      onSuccess: (res: BaseResponse<any>) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Raw Material BoM berhasil dibuat')
          navigate('/raw-material/bill-of-material/list')
        }
      },
    }
  )

  const {mutate: updateRawMaterialBom, isLoading: updateRawMaterialBomLoading} = useMutation(
    ['update-raw-material-bom'],
    (data: any) => {
      return updateBomRawMaterial(data.id, data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Product BoM berhasil diubah')
          navigate('/raw-material/bill-of-material/list')
        }
      },
      onError: (err) => {
        console.error(err)
      },
    }
  )

  const productionRawMaterialInHouseForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: async (values: any) => {
      const body: any = {
        outlet_id: currentUser?.detail_data?.outlet?.guid,
        raw_material_id: values?.raw_material_id || param?.get('raw_material_id'),
        // raw_material_name: values?.raw_material_name || param?.get('raw_material_name'),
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
        createRawMaterialBom(body)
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
            raw_material_bom_guid: raw?.guid,
            // unit_large_id: raw.raw_material?.raw?.large_unit_id,
            // unit_large_name: raw.raw_material?.raw?.large_unit_name,
            // guid: raw.guid,
            quantity: Number(raw?.qty),
            // unit_type: 'small',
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
          createRawMaterialBomDetail({
            id_raw_material_bom: id,
            details: toCreate,
          })
        )
      }

      if (toDelete?.length) {
        promises.push(deleteRawMaterialBomDetail(id, {delete: toDelete}))
      }

      promises.push(updateRawMaterialBomDetail(id, {update: toUpdate}))

      try {
        await Promise.all(promises)
        updateRawMaterialBom(body)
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
  } = productionRawMaterialInHouseForm

  useEffect(() => {
    if (productData?.response?.data) {
      const data = productData?.response?.data

      setValues({
        raw_material_id: data?.raw_material_id || '',
        raw_material_name: data?.name || '',
        hpp_before: data?.hpp_before || 0,
        raw_material:
          data?.raw_material_bom_details?.map((x) => ({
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
    <FormikProvider value={productionRawMaterialInHouseForm}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='row'>
            <div className='col-12 col-lg-8'>
              <div className='card card-flush shadow-wit-2 py-4'>
                <div className='card-header'>
                  <div className='card-title'>
                    <h2>Bill of Material</h2>
                  </div>
                </div>
                <div className='card-body'>
                  <BmoRawMaterialTable data={productData?.response?.data} />
                </div>
              </div>
            </div>
            <div className='col-12 col-lg-4'>
              <div className='card card-flush shadow-wit-2 p-5'>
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
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/raw-material/bill-of-material/list'>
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
