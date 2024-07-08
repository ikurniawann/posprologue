import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {initialFilterEmployee} from '@/app/core/employee/_model'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilterOutlet, initialFilterSupplier} from '@/app/modules/outlet/core/_models'
import {FormikProvider, useFormik} from 'formik'
import moment from 'moment'
import {useEffect, useMemo} from 'react'
import {useMutation, useQuery, useQueryClient} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {InHouseProcessDetailResponse} from '../../core/_models'
import {getEmployees, getInHouseProcess, updateInHouseProcess} from '../../core/_request'
import {ProductionRawMaterialInHouseProcessFormTable} from './ProductionRawMaterialInHouseProcessFormTable'
import {getSupplierDropdown} from '@/app/core/master-data/supplier/_requests'
import clsx from 'clsx'
import {toast} from 'react-toastify'
import {formatRupiah} from '@/app/utils'
import {RESP} from '@/_metronic/helpers/network/network-consts'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('Outlet is required')
    .typeError('Outlet is required'),
  supplier: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('Supplier is required')
    .typeError('Supplier is required'),
  pic: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('PIC processing is required')
    .typeError('PIC processing is required'),
  start_date: Yup.date().required('Start date is required'),
  due_date: Yup.date().required('Due date is required'),
  duration: Yup.number().required('Duration is required'),
  status_process: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('Status is required')
    .typeError('Status is required'),
  remarks: Yup.string().nullable(),
  process_name: Yup.string().nullable(),
})

const collectionInitialValue = {
  outlet: null,
  supplier: null,
  pic: null,
  start_date: moment(),
  due_date: moment(),
  duration: 0,
  status_process: 'in process', // Should be one of "in process", "partial", "finished"
  remarks: '',
  process_name: '',
}

const ProductionRawMaterialInHouseProcessForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house-process/detail')
  }, [pathname])

  const {data: processData} = useQuery<InHouseProcessDetailResponse>(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS}-${id}`,
    () => {
      return getInHouseProcess(id || '')
    },
    {enabled: enabledQuery}
  )

  const {mutate: updateProcess, isLoading: updateProductionLoading} = useMutation(
    ['update-process'],
    (data: any) => {
      return updateInHouseProcess(id || '', data) // Use id directly in the function call
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          toast.success('Production In House Process Raw Material berhasil diubah')
          navigate('/raw-material/production-raw-material-in-house-process/list')
        }
      },
      onError: (err) => {
        console.error(err)
      },
    }
  )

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

  const loadSupplier: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterSupplier = {
        ...initialFilterSupplier,
        filter: {
          ...initialFilterSupplier.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getSupplierDropdown(requestBody)

      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const processForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    validateOnChange: true,
    onSubmit: (values: any) => {
      if (id) {
        let body: any = {
          outlet_id: values?.outlet?.value,
          outlet_name: values?.outlet?.label,
          supplier_id: values?.supplier?.value,
          supplier_name: values?.supplier?.label,
          pic_processing_id: values?.pic?.value,
          pic_processing_name: values?.pic?.label,
          start_date: moment(values?.start_date).format('YYYY-MM-DDTHH:mm:ss[Z]'),
          due_date: moment(values?.due_date).format('YYYY-MM-DDTHH:mm:ss[Z]'),
          duration: values?.duration,
          status_process: values?.status_process?.value,
          remarks: values?.remarks || '',
        }

        try {
          updateProcess(body)
        } catch (error) {
          console.error(error)
        }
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
  } = processForm

  useEffect(() => {
    if (processData?.response?.data) {
      const data = processData?.response?.data
      setValues({
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        supplier: {label: data?.supplier_name, value: data?.supplier_id},
        pic: {label: data?.pic_processing_name, value: data?.pic_processing_id},
        start_date: moment(data?.start_date),
        due_date: moment(data?.due_date),
        duration: data?.duration,
        status_process: {label: data?.status_process, value: data?.status_process},
        remarks: data?.remarks || '',
        process_name: data?.process_name || '',
      })
    }
  }, [processData])

  return (
    <FormikProvider value={processForm}>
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
                  <label className='form-label'>PIC Process</label>
                  <DropdownSelectAsyncPaginate
                    placeholder='Select PIC'
                    isDisabled={isReadOnly}
                    loadOptions={loadPic}
                    value={values.pic}
                    onChange={(newValue) => setFieldValue('pic', newValue)}
                  />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Supplier</label>
                  <DropdownSelectAsyncPaginate
                    placeholder='Select PIC'
                    isDisabled={isReadOnly}
                    loadOptions={loadSupplier}
                    value={values.supplier}
                    onChange={(newValue) => setFieldValue('pic', newValue)}
                  />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Production Number</label>
                  <InputGroup disabled={isReadOnly} value={'-'} />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 mb-10'>
                  <label className='form-label'>Priority</label>
                  <DropdownSelect
                    placeholder='Select Priority'
                    options={[
                      {value: 'in process', label: 'in process'},
                      {value: 'partial', label: 'partial'},
                      {value: 'finished', label: 'finished'},
                    ]}
                    value={values.status_process}
                    onChange={(newValue) => setFieldValue('status_process', newValue)}
                    isDisabled={isReadOnly}
                  />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 col-md-6 mb-10'>
                  <label className='form-label'>Due Date</label>
                  <SingleDatePicker
                    disabled={isReadOnly}
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    minDate={new Date()}
                    onCallback={(date) => {
                      setFieldValue('due_date', date)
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
                </div>
                <div className='col-12 col-md-6 mb-10'>
                  <label className='form-label'>Delivery Date</label>
                  <SingleDatePicker
                    disabled={isReadOnly}
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    minDate={new Date()}
                    onCallback={(date) => {
                      setFieldValue('start_date', date)
                    }}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            disabled: isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.start_date
                            ? moment(values.start_date).format('DD MMMM yyyy')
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
              </div>
              <div className='row'>
                <div className='col-lg-6 col-12 '>
                  <label className='form-label'>Production Process Number</label>
                  <InputGroup disabled={isReadOnly} value={'-'} />
                </div>
                <div className='col-lg-6 col-12'>
                  <label className='form-label'>Process</label>
                  <InputGroup disabled={isReadOnly} value={values.process_name} />
                </div>
              </div>
            </div>
            <div className='card-body'>
              <ProductionRawMaterialInHouseProcessFormTable data={processData?.response?.data} />
            </div>
            <div className='card-body'>
              <div className='row mt-5 justify-content-end align-items-end'>
                {isReadOnly && (
                  <div className='col-12 col-lg-6 mb-10'>
                    <label className='form-label'>Total Bill of Material</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(processData?.response?.data?.total_cost_bom || 0)}
                    />
                    <label className='form-label'>Total Overhead</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(processData?.response?.data?.total_cost_overhead || 0)}
                    />
                    <label className='form-label'>Total Biaya Lain-lain</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(processData?.response?.data?.total_cost_custom || 0)}
                    />
                    <label className='form-label mt-3'>Grandtotal</label>
                    <InputGroup
                      disabled={isReadOnly}
                      value={formatRupiah(processData?.response?.data?.total_cost || 0)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end'>
            <Link to='/raw-material/production-raw-material-in-house-process/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <button className='btn btn-primary' disabled={updateProductionLoading}>
                Save Changes
              </button>
            )}
          </div>
        </div>
      </form>
    </FormikProvider>
  )
}

export default ProductionRawMaterialInHouseProcessForm
