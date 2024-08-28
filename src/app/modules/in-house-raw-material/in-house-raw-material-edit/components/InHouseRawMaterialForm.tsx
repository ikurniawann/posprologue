import {mediaUpload} from '@/app/core/media/_requests'
import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {useEffect, useMemo, useState} from 'react'
import {useMutation, useQuery, useQueryClient} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {toast} from 'react-toastify'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {priorities} from '../../core/_dummy'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {InHouseRawMaterialFormTable} from './InHouseRawMaterialFormTable'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilter as initialFilterEmployee} from '@/app/modules/human-resources/employee/core/_models'
import {getEmployees} from '@/app/modules/human-resources/employee/core/_requests'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import moment from 'moment'
import clsx from 'clsx'
import {
  createBom,
  createDetailInHouse,
  createInHouse,
  createOverhead,
  deleteBom,
  deleteDetailInHouse,
  deleteOverhead,
  getInHouse,
  updateBom,
  updateDetailInHouse,
  updateInHouse,
  updateOverhead,
} from '../../core/_request'
import {
  initialFilterProductionDetails,
  InHouseRawMaterialDetailResponse,
  InHouseRawMaterialProductDetailResponse,
} from '../../core/_models'
import {capitalizeEachWord, formatRupiah} from '@/app/utils'
import CogManufactured, {hppStatuses} from './CogManufactured'
import {useAuth} from '@/app/modules/auth'
import {useSwal} from '@/app/core/SwalProvider'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object().required('Outlet is required').typeError('Outlet is required'),
  pic: Yup.object().required('PIC is required').typeError('PIC is required'),
  date: Yup.string().required('Date is required').typeError('Date is required'),
  due_date: Yup.string()
    .required('Due Date is required')
    .typeError('Due Date is required')
    .test('is-after-date', 'Due date tidak boleh sebelum date', function (value) {
      const {date} = this.parent
      return moment(value).isSameOrAfter(moment(date))
    }),
  // delivery_date: Yup.string()
  //   .required('Delivery Date is required')
  //   .typeError('Delivery Date is required')
  //   .test('is-after-date', 'Due date tidak boleh sebelum date', function (value) {
  //     const {date} = this.parent
  //     return moment(value).isSameOrAfter(moment(date))
  //   }),
  description: Yup.string().nullable().default(''),
  total_cost_custom: Yup.string().default('').nullable(),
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
  hpp_status: 'composition',
  description: '',
  averages: [],
  overhead: [],
  total_cost_custom: '',
  raw_material: [
    // {
    //   raw_material: null,
    //   qty: 0,
    //   target: 1000,
    //   amount: 13250000,
    //   outstanding_qty: 0,
    //   outstanding_amount: 0,
    //   status: '',
    // },
  ],
}

const InHouseRawMaterialForm = () => {
  const location = useLocation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const {currentUser} = useAuth()
  const {swal} = useSwal()

  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/in-house-raw-material/detail')
  }, [pathname])

  // const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  // const {data: response} = useQuery(
  //   `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
  //   () => {
  //     return getInHouseRawMaterialById(id)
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

  const {data: productionData} = useQuery<InHouseRawMaterialDetailResponse>(
    `${QUERIES.IN_HOUSE_RAW_MATERIAL}-${id}`,
    () => {
      return getInHouse(id || '')
    },
    {enabled: enabledQuery}
  )

  // const { data: productionDetailData } = useQuery<InHouseRawMaterialProductDetailResponse>(
  //   `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_DETAIL}-${id}`,
  //   () => {
  //     return getProductionInHouseRawMaterialProductDetail(productionDetailsRequest)
  //   },
  //   { enabled: enabledQuery && Boolean(productionDetailsRequest) }
  // )

  const {mutate: createProduction, isLoading: createProductionLoading} = useMutation(
    ['create-production'],
    (data: any) => {
      return createInHouse(data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('In House Raw Material berhasil dibuat')
          navigate('/raw-material/in-house-raw-material/list')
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
      return updateInHouse(data.id, data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('In House Raw Material berhasil diubah')
          navigate('/raw-material/in-house-raw-material/list')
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
      // overhead
      const totalOverhead = values?.overhead?.reduce((sum, item) => {
        sum += Number(item?.cost || '0')

        return sum
      }, 0)

      const totalQtyRawMaterial = values?.raw_material?.reduce((sum, item) => {
        sum += Number(item?.qty || '0')

        return sum
      }, 0)

      const calculatedOverhead = totalOverhead / totalQtyRawMaterial
      const overhead = Math.round(calculatedOverhead)

      const body: any = {
        outlet_id: values?.outlet?.value,
        outlet_name: values?.outlet?.label,
        pic_id: values?.pic?.value,
        pic_name: values?.pic?.label,
        start_date: moment(values?.date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
        due_date: moment(values?.due_date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
        remarks: values?.description,
        status_po: 'draft',
        total_cost_custom: parseInt(values?.total_cost_custom) || 0,
        status_po_hpp: values?.hpp_status,
        details: values?.raw_material?.map((raw: any) => {
          let bom
          if (values?.hpp_status === hppStatuses.composition) {
            bom = raw?.raw_material?.raw?.bom
          } else {
            const totalAverages = values?.averages?.reduce((sum, x) => {
              sum += raw?.raw_material?.raw?.price * parseInt(raw?.quantity)
              return sum
            }, 0)

            const totalRawMaterial = values?.raw_material?.reduce((sum, x) => {
              sum += parseInt(x.qty)
              return sum
            }, 0)

            bom = totalAverages / totalRawMaterial
          }
          return {
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            unit_type: 'small',
            unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            qty: Number(raw?.qty),
            conversion: raw?.raw_material?.raw?.conversion,
            bom,
            overhead,
            price: raw?.raw_material?.raw?.price,
          }
        }),
        bom:
          values?.averages.map((x) => ({
            raw_material_id: x.raw_material?.value,
            raw_material_name: x.raw_material?.label,
            unit_large_id: x.raw_material?.raw?.large_unit_id,
            unit_large_name: x.raw_material?.raw?.large_unit_name,
            unit_type: 'small',
            conversion: x.raw_material?.raw?.conversion,
            price: x.raw_material?.raw?.price || 0,
            qty_requirement: parseInt(x.quantity || 0),
            qty_sent: 0,
            qty_outstanding: 0,
          })) || [],
        overhead: values?.overhead?.map((x) => {
          return {
            overhead_id: x.overhead?.value,
            overhead_name: x.overhead?.label,
            overhead_cost_perqty: overhead || 0,
            total_overhead_cost: parseInt(x.cost || 0),
          }
        }),
      }

      if (!id) {
        createProduction(body)

        return
      }

      const updateBody: any = {
        id,
        outlet_id: values?.outlet?.value,
        outlet_name: values?.outlet?.label,
        pic_id: values?.pic?.value,
        pic_name: values?.pic?.label,
        start_date: moment(values?.date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
        due_date: moment(values?.due_date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
        remarks: values?.description,
        status_po: 'draft',
        total_cost_custom: 0,
        status_po_hpp: values?.hpp_status,
        grandtotal: values?.grand_total,
      }

      // details
      const toCreate: any[] = [],
        toUpdate: any[] = [],
        toDelete: any[] = []
      for (let raw of values?.raw_material) {
        let bom
        if (values?.hpp_status === hppStatuses.composition) {
          bom = raw?.raw_material?.raw?.bom
        } else {
          const totalAverages = values?.averages?.reduce((sum, x) => {
            sum += raw?.raw_material?.raw?.price * parseInt(raw?.quantity)
            return sum
          }, 0)

          const totalRawMaterial = values?.raw_material?.reduce((sum, x) => {
            sum += parseInt(x.qty)
            return sum
          }, 0)

          bom = totalAverages / totalRawMaterial
        }
        // check if there is a new item
        if (raw?.__isNew__) {
          toCreate.push({
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            qty: Number(raw?.qty),
            unit_type: 'small',
            unit_large_id: raw.raw_material?.raw?.large_unit_id,
            unit_large_name: raw.raw_material?.raw?.large_unit_name,
            conversion: raw.raw_material?.raw?.conversion,
            bom,
            overhead,
          })
        } else {
          toUpdate.push({
            // load data from get by id parent details (to ensure previous data like total_bom still exist)
            ...raw?.from_details,
            ...raw?.raw_material?.raw,
            po_detail_guid: raw?.guid,
            unit_large_id: raw.raw_material?.raw?.large_unit_id,
            unit_large_name: raw.raw_material?.raw?.large_unit_name,
            // guid: raw.guid,
            qty: Number(raw?.qty),
            bom,
            overhead,
          })
        }
      }

      if (values?.deleted) {
        for (let deleted of values.deleted) {
          toDelete.push(deleted?.guid)
        }
      }

      const promises: any = []
      if (toCreate.length) {
        promises.push(createDetailInHouse({po_in_house_number: id, details: toCreate}))
      }

      if (toUpdate.length) {
        promises.push(updateDetailInHouse({update: toUpdate}))
      }

      if (toDelete.length) {
        promises.push(deleteDetailInHouse({delete: toDelete}))
      }

      // bom
      const toCreateBom: any[] = [],
        toUpdateBom: any[] = [],
        toDeleteBom: any[] = []
      for (let raw of values?.averages) {
        // check if there is a new item
        if (raw?.__isNew__) {
          toCreateBom.push({
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            unit_type: 'small',
            conversion: raw?.raw_material?.raw?.conversion,
            price: raw?.raw_material?.raw?.price || 0,
            qty_requirement: parseInt(raw?.quantity || 0),
            qty_sent: 0,
            qty_outstanding: 0,
          })
        } else {
          toUpdateBom.push({
            // load data from get by id parent details (to ensure previous data like total_bom still exist)
            ...raw?.from_details,
            ...raw?.overhead?.raw,
            po_detail_bom_guid: raw?.guid,
            raw_material_id: raw?.raw_material?.value,
            raw_material_name: raw?.raw_material?.label,
            unit_large_id: raw?.raw_material?.raw?.large_unit_id,
            unit_large_name: raw?.raw_material?.raw?.large_unit_name,
            unit_type: 'small',
            conversion: raw?.raw_material?.raw?.conversion,
            price: raw?.raw_material?.raw?.price || 0,
            qty_requirement: parseInt(raw?.quantity || 0),
            qty_sent: 0,
            qty_outstanding: 0,
          })
        }
      }

      if (values?.bomDeleted) {
        for (let deleted of values.bomDeleted) {
          toDeleteBom.push(deleted?.guid)
        }
      }

      console.log({toCreateBom, toUpdateBom, toDeleteBom})

      const promisesBom: any = []
      if (toCreateBom.length) {
        promisesBom.push(createBom({po_in_house_number: id, po_detail_bom: toCreateBom}))
      }

      if (toUpdateBom.length) {
        promisesBom.push(updateBom({update: toUpdateBom}))
      }

      if (toDeleteBom.length) {
        promisesBom.push(deleteBom({delete: toDeleteBom}))
      }

      // overhead
      const toCreateOverhead: any[] = [],
        toUpdateOverhead: any[] = [],
        toDeleteOverhead: any[] = []
      for (let raw of values?.overhead) {
        // check if there is a new item
        if (raw?.__isNew__) {
          toCreateOverhead.push({
            overhead_id: raw?.overhead?.value,
            overhead_name: raw?.overhead?.label,
            overhead_cost_perqty: overhead,
            total_overhead_cost: parseInt(raw.cost || '0'),
          })
        } else {
          toUpdateOverhead.push({
            // load data from get by id parent details (to ensure previous data like total_bom still exist)
            ...raw?.from_details,
            ...raw?.overhead?.raw,
            po_detail_overhead_id: raw?.guid,
            overhead_id: raw?.overhead?.value,
            overhead_name: raw?.overhead?.label,
            overhead_cost_perqty: overhead,
            total_overhead_cost: parseInt(raw?.cost || '0'),
          })
        }
      }

      if (values?.overheadDeleted) {
        for (let deleted of values.overheadDeleted) {
          toDeleteOverhead.push(deleted?.guid)
        }
      }

      const promisesOverhead: any = []
      if (toCreateOverhead.length) {
        promisesOverhead.push(
          createOverhead({po_in_house_number: id, po_detail_overhead: toCreateOverhead})
        )
      }

      if (toUpdateOverhead.length) {
        promisesOverhead.push(updateOverhead({update: toUpdateOverhead}))
      }

      if (toDeleteOverhead.length) {
        promisesOverhead.push(deleteOverhead({delete: toDeleteOverhead}))
      }

      console.log({toCreateBom, toUpdateBom, toDeleteBom})

      await Promise.all([...promises, ...promisesBom, ...promisesOverhead])

      updateProduction(updateBody)
      // console.log({updateBody, toCreate, toUpdate, toDelete})
      // console.log('overhead')
      // console.log({toCreateOverhead, toUpdateOverhead, toDeleteOverhead})
      // console.log('bom')
      // console.log({toCreateBom, toUpdateBom, toDeleteBom})
    },
  })

  const {values, errors, handleSubmit, setValues, setFieldValue, handleChange} =
    productionRawMaterialInHouseForm

  const updateStatusInHouse = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin mengubah status data ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya, ubah!',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-danger',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {
          // await deleteItem.mutateAsync()
          const updateBody: any = {
            id,
            outlet_id: values?.outlet?.value,
            outlet_name: values?.outlet?.label,
            pic_id: values?.pic?.value,
            pic_name: values?.pic?.label,
            start_date: moment(values?.date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
            due_date: moment(values?.due_date?.toISOString()).format('yyyy-MM-DD HH:mm:ss'),
            remarks: values?.description,
            status_po: 'finished',
            total_cost_custom: 0,
            status_po_hpp: values?.hpp_status,
            grandtotal: values?.grand_total,
          }
          updateProduction(updateBody)
        }
      })
  }

  useEffect(() => {
    if (!id && currentUser) {
      setFieldValue('outlet', {
        label: currentUser?.detail_data?.outlet?.name,
        value: currentUser?.detail_data?.outlet?.guid,
      })
    }
  }, [id, currentUser])

  useEffect(() => {
    if (productionData?.response?.data) {
      const data = productionData?.response?.data
      setValues({
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        pic: {label: data?.pic_name, value: data?.pic_id},
        date: moment(data?.start_date),
        due_date: moment(data?.due_date),
        description: data?.remarks || '',
        hpp_status: data?.status_po_hpp,
        grand_total: data?.grand_total,
        total_cost_custom: data?.total_cost_custom || 0,
        raw_material: data?.po_detail?.map((x) => ({
          // parent_guid: x.id_production_raw_material_in_house,
          guid: x.guid,
          from_details: x,
          raw_material: {
            raw: {...x, large_unit_id: x.unit_large_id, large_unit_name: x.unit_large_name},
            label: x.raw_material_name,
            value: x.raw_material_id,
          },
          qty: x.qty,
        })),
        /**
         * komposisi dia get dari bom nya raw material, setelah ke get dia langsung otomatis prepare buat baru,
         * jadi otomatis ke-delete ketika di update. supaya tidak membingungkan ketika hit update bom-nya,
         * soalnya terikat hpp_status.
         */
        averages:
          data?.status_po_hpp === hppStatuses.average || isReadOnly
            ? data?.po_detail_bom?.map((x) => ({
                guid: x.guid,
                from_details: x,
                raw_material: {
                  raw: {...x},
                  label: x.raw_material_name,
                  value: x.raw_material_id,
                },
                unit_large_name: x.unit_large_name,
                quantity: x.qty_requirement,
              }))
            : [],
        bomDeleted:
          data?.status_po_hpp === hppStatuses.composition
            ? data?.po_detail_bom?.map((x) => ({
                guid: x.guid,
                from_details: x,
                raw_material: {
                  raw: {...x},
                  label: x.raw_material_name,
                  value: x.raw_material_id,
                },
                unit_large_name: x.unit_large_name,
                quantity: x.qty_requirement,
              }))
            : [],
        overhead: data?.po_detail_overhead?.map((x) => ({
          guid: x.guid,
          from_details: x,
          overhead: {
            label: x.overhead_name,
            value: x.overhead_id,
          },
          cost: x.total_overhead_cost,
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
                    useBody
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
                    useBody
                    onChange={(newValue) => setFieldValue('pic', newValue)}
                  />
                </div>
              </div>
              {/* <div className='row'>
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
              </div> */}
              <div className='row'>
                <div className='col-12 col-md-4'>
                  <label className='form-label'>Start Date</label>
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
                {/* <div className='col-12 col-md-4'>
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
                </div> */}
              </div>
            </div>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Raw Material List</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <InHouseRawMaterialFormTable />
            </div>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Cost of Goods Manufactured</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <CogManufactured />
            </div>
            <div className='card-body pb-3'>
              <div className='row'>
                <div className='col-12'>
                  <label className='form-label'>Other Cost</label>
                  <InputGroup
                    placeholder='Other cost'
                    value={values.total_cost_custom}
                    disabled={isReadOnly}
                    onChange={(e) => {
                      try {
                        parseInt(e.target.value)
                        setFieldValue('total_cost_custom', e.target.value)
                      } catch (error) {}
                    }}
                  />
                </div>
              </div>
              <div className='row mt-5'>
                <div className='col-12'>
                  <label className='form-label'>Description</label>
                  <InputTextAreaGroup
                    disabled={isReadOnly}
                    value={values.description}
                    onChange={(e) => setFieldValue('description', e.target.value)}
                  />
                </div>
                {/* {isReadOnly && (
                  <div className='col-12 col-lg-6 mb-10'>
                    <label className='form-label'>Total Items</label>
                    <InputGroup disabled={isReadOnly} value={values.raw_material?.length || 0} />
                    <label className='form-label mt-3'>Subtotal</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(productionData?.response?.data?.subtotal || 0)}
                    />
                  </div>
                )} */}
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/raw-material/in-house-raw-material/list'>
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
            {isReadOnly && (
              <button
                className='btn btn-primary'
                disabled={createProductionLoading || !productionRawMaterialInHouseForm.isValid}
                onClick={updateStatusInHouse}
                type='button'
              >
                Update Status
              </button>
            )}
          </div>
        </div>
      </form>
    </FormikProvider>
  )
}

export {InHouseRawMaterialForm}
