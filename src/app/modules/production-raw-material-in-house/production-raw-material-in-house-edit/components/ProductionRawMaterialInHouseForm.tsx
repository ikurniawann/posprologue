import {mediaUpload} from '@/app/core/media/_requests'
import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {useEffect, useMemo, useState} from 'react'
import {useMutation, useQuery, useQueryClient} from 'react-query'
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
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilter as initialFilterEmployee} from '@/app/modules/human-resources/employee/core/_models'
import {getEmployees} from '@/app/modules/human-resources/employee/core/_requests'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import moment from 'moment'
import clsx from 'clsx'
import {
  createProductionInHouseRawMaterial,
  createProductionInHouseRawMaterialDetail,
  deleteProductionInHouseRawMaterialDetail,
  getProductionInHouseRawMaterialDetail,
  getProductionInHouseRawMaterialProductDetail,
  updateProductionInHouseRawMaterial,
  updateProductionInHouseRawMaterialDetail,
} from '../../core/_request'
import {
  initialFilterProductionDetails,
  ProductionRawMaterialInHouseDetailResponse,
  ProductionRawMaterialInHouseProductDetailResponse,
} from '../../core/_models'
import {capitalizeEachWord, formatRupiah} from '@/app/utils'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object().required('Outlet is required').typeError('Outlet is required'),
  pic: Yup.object().required('PIC is required').typeError('PIC is required'),
  priority: Yup.object().required('Priority is required').typeError('Priority is required'),
  date: Yup.string().required('Date is required').typeError('Date is required'),
  due_date: Yup.string()
    .required('Due Date is required')
    .typeError('Due Date is required')
    .test('is-after-date', 'Due date tidak boleh sebelum date', function (value) {
      const {date} = this.parent
      return moment(value).isSameOrAfter(moment(date))
    }),
  delivery_date: Yup.string()
    .required('Delivery Date is required')
    .typeError('Delivery Date is required')
    .test('is-after-date', 'Due date tidak boleh sebelum date', function (value) {
      const {date} = this.parent
      return moment(value).isSameOrAfter(moment(date))
    }),
  description: Yup.string().nullable().default(''),
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object()
        .required('Raw Material is required')
        .typeError('Raw Material is required'),
      // unit: Yup.object().required('Unit is required').typeError('Unit is required'),
      qty: Yup.number(),
    })
  ),
})

const collectionInitialValue = {
  outlet: null,
  pic: null,
  priority: null,
  date: moment(),
  due_date: moment(),
  delivery_date: moment(),
  description: '',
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

const ProductionRawMaterialInHouseForm = () => {
  const location = useLocation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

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

  const productionDetailsRequest = useMemo(() => {
    if (!id) {
      return null
    }
    return {
      ...initialFilterProductionDetails,
      set_id_production_raw_material_in_house: true,
      id_production_raw_material_in_house: id,
    }
  }, [id])

  const {data: productionData} = useQuery<ProductionRawMaterialInHouseDetailResponse>(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE}-${id}`,
    () => {
      return getProductionInHouseRawMaterialDetail(id || '')
    },
    {enabled: enabledQuery}
  )

  // const { data: productionDetailData } = useQuery<ProductionRawMaterialInHouseProductDetailResponse>(
  //   `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_DETAIL}-${id}`,
  //   () => {
  //     return getProductionInHouseRawMaterialProductDetail(productionDetailsRequest)
  //   },
  //   { enabled: enabledQuery && Boolean(productionDetailsRequest) }
  // )

  const {mutate: createProduction, isLoading: createProductionLoading} = useMutation(
    ['create-production'],
    (data: any) => {
      return createProductionInHouseRawMaterial(data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Production In House Raw Material berhasil dibuat')
          navigate('/raw-material/production-raw-material-in-house/list')
        }
      },
      onError: (err) => {
        console.error(err)
      },
    }
  )

  const {mutate: updateProduction, isLoading: updateProductionLoading} = useMutation(
    ['update-production'],
    (data: any) => {
      return updateProductionInHouseRawMaterial(data.id, data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Production In House Raw Material berhasil diubah')
          navigate('/raw-material/production-raw-material-in-house/list')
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
    isInitialValid: false,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      const body: any = {
        outlet_id: values?.outlet?.value,
        outlet_name: values?.outlet?.label,
        pic_id: values?.pic?.value,
        pic_name: values?.pic?.label,
        date_in_house: values?.date?.toISOString(),
        due_date: values?.due_date?.toISOString(),
        delivery_date: values?.delivery_date?.toISOString(),
        remarks: values?.description,
        status_production: 'draft',
        status_priority: values?.priority?.value,
        details: values?.raw_material?.map((raw: any) => {
          return {
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            unit_type: 'small',
            unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            target_qty: Number(raw?.qty),
            conversion: raw?.raw_material?.raw?.conversion,
          }
        }),
      }

      if (!id) {
        body.details = values?.raw_material?.map((raw: any) => {
          return {
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            unit_type: 'small',
            unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            target_qty: Number(raw?.qty),
            conversion: raw?.raw_material?.raw?.conversion,
            outstanding_qty: Number(raw?.qty),
          }
        })
        createProduction(body)
        return
      }

      body.details = []
      body.id = id

      const toCreate: any[] = [],
        toUpdate: any[] = [],
        toDelete: any[] = []
      for (let raw of values?.raw_material) {
        // check if there is a new item
        if (raw?.__isNew__) {
          toCreate.push({
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            target_qty: Number(raw?.qty),
            outstanding_qty: Number(raw?.qty),
            unit_type: 'small',
            unit_large_id: raw.raw_material?.raw?.large_unit_id,
            unit_large_name: raw.raw_material?.raw?.large_unit_name,
            conversion: raw.raw_material?.raw?.conversion,
          })
        } else {
          toUpdate.push({
            // load data from get by id parent details (to ensure previous data like total_bom still exist)
            ...raw?.from_details,
            ...raw?.raw_material?.raw,
            production_detail_guid: raw?.guid,
            unit_large_id: raw.raw_material?.raw?.large_unit_id,
            unit_large_name: raw.raw_material?.raw?.large_unit_name,
            // guid: raw.guid,
            target_qty: Number(raw?.qty),
            outstanding_qty: Number(raw?.qty),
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
          createProductionInHouseRawMaterialDetail({
            id_production_raw_material_in_house: id,
            details: toCreate,
          })
        )
      }

      if (toDelete?.length) {
        promises.push(deleteProductionInHouseRawMaterialDetail({delete: toDelete}))
      }

      promises.push(updateProductionInHouseRawMaterialDetail({update: toUpdate}))

      try {
        await Promise.all(promises)
        updateProduction(body)
      } catch (err) {
        console.log(err)
      }
    },
  })

  const {values, errors, handleSubmit, setValues, setFieldValue} = productionRawMaterialInHouseForm

  useEffect(() => {
    if (productionData?.response?.data) {
      const data = productionData?.response?.data
      setValues({
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        pic: {label: data?.pic_name, value: data?.pic_id},
        priority: {
          label: capitalizeEachWord(data?.status_priority || ''),
          value: data?.status_priority,
        },
        date: moment(data?.date_in_house),
        due_date: moment(data?.due_date),
        delivery_date: moment(data?.delivery_date),
        description: data?.remarks || '',
        status: data?.status_production,
        raw_material: data?.production_details?.map((x) => ({
          parent_guid: x.id_production_raw_material_in_house,
          guid: x.guid,
          from_details: x,
          raw_material: {
            raw: {...x, large_unit_id: x.unit_large_id, large_unit_name: x.unit_large_name},
            label: x.raw_material_name,
            value: x.raw_material_id,
          },
          qty: x.target_qty,
        })),
      })
    }
  }, [productionData])

  // useEffect(() => {
  //   if (productionDetailData?.response?.data) {
  //     console.log({ data: productionDetailData?.response?.data })
  //     setFieldValue(
  //       'raw_material',
  //       productionDetailData?.response?.data.map((x) => {
  //         return {
  //           guid: x.guid,
  //           raw_material: {
  //             raw: { ...x, large_unit_id: x.unit_large_id, large_unit_name: x.unit_large_name },
  //             label: x.raw_material_name,
  //             value: x.raw_material_id,
  //           },
  //           qty: x.target_qty,
  //         }
  //       })
  //     )
  //   }
  // }, [productionDetailData])

  const loadOutlet: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterOutlet = {
        ...initialFilterOutlet,
        filter: {
          ...initialFilterOutlet.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
          // job_level: 'Job 1',
          // job_level: item?.level?.guid,
        })) || []

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadPic: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterEmployee = {
        ...initialFilterEmployee,
        filter: {
          ...initialFilterEmployee.filter,
          set_fullname: Boolean(inputValue),
          fullname: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getEmployees(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
        // job_level: 'Job 1',
        // job_level: item?.level?.guid,
      }))

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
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
                  <DropdownSelectAsyncPaginate
                    placeholder='Select Outlet'
                    isDisabled={isReadOnly}
                    loadOptions={loadOutlet}
                    value={values.outlet}
                    onChange={(newValue) => setFieldValue('outlet', newValue)}
                  />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>PIC</label>
                  <DropdownSelectAsyncPaginate
                    placeholder='Select PIC'
                    isDisabled={isReadOnly}
                    loadOptions={loadPic}
                    value={values.pic}
                    onChange={(newValue) => setFieldValue('pic', newValue)}
                  />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 mb-10'>
                  <label className='form-label'>Priority</label>
                  <DropdownSelect
                    placeholder='Select Priority'
                    options={priorities.map((x) => ({label: x, value: x.toLowerCase()}))}
                    isDisabled={isReadOnly}
                    value={values.priority}
                    onChange={(newValue: any) => setFieldValue('priority', newValue)}
                  />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Date</label>
                  <SingleDatePicker
                    disabled={isReadOnly}
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    minDate={new Date()}
                    onCallback={(date) => {
                      setFieldValue('date', date)
                    }}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            disabled: isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.date
                            ? moment(values.date).format('DD MMMM yyyy')
                            : moment().local().format('DD MMMM yyyy')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          disabled={isReadOnly}
                        />
                      </div>
                    }
                  />
                </div>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Due Date</label>
                  <SingleDatePicker
                    disabled={isReadOnly || !Boolean(values.date)}
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    minDate={values.date}
                    onCallback={(date) => {
                      productionRawMaterialInHouseForm.setFieldValue('due_date', date)
                    }}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            disabled: isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.due_date
                            ? moment(values.due_date).format('DD MMMM yyyy')
                            : moment().local().format('DD MMMM yyyy')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          disabled={isReadOnly}
                        />
                      </div>
                    }
                  />
                  <span className='text-danger'>{errors?.due_date?.toString()}</span>
                </div>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Delivery Date</label>
                  <SingleDatePicker
                    disabled={isReadOnly || !Boolean(values.date)}
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    minDate={values.date.format('MM/DD/yyyy HH:mm')}
                    onCallback={(date) => {
                      setFieldValue('delivery_date', date)
                    }}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            disabled: isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.delivery_date
                            ? moment(values.delivery_date).format('DD MMMM yyyy')
                            : moment().local().format('DD MMMM yyyy')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                          readOnly={isReadOnly}
                          disabled={isReadOnly}
                        />
                      </div>
                    }
                  />
                  <span className='text-danger'>{errors?.delivery_date?.toString()}</span>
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
              <div className='row mt-5'>
                <div className='col-12 mb-10'>
                  <label className='form-label'>Description</label>
                  <InputTextAreaGroup
                    disabled={isReadOnly}
                    value={values.description}
                    onChange={(e) => setFieldValue('description', e.target.value)}
                  />
                </div>
                {isReadOnly && (
                  <div className='col-12 col-lg-6 mb-10'>
                    <label className='form-label'>Total Items</label>
                    <InputGroup disabled={isReadOnly} value={values.raw_material?.length || 0} />
                    <label className='form-label mt-3'>Subtotal</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(productionData?.response?.data?.subtotal || 0)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/raw-material/production-raw-material-in-house/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <button
                className='btn btn-primary'
                disabled={createProductionLoading || !productionRawMaterialInHouseForm.isValid}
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

export {ProductionRawMaterialInHouseForm}
