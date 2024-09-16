import {isNotEmpty, KTIcon, QUERIES} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {initialFilterProvince} from '@/app/core/commons/province/_models'
import {getProvince} from '@/app/core/commons/province/_requests'
import {mediaUpload} from '@/app/core/media/_requests'
import {useFormik} from 'formik'
import moment from 'moment'
import {useCallback, useEffect, useMemo, useState} from 'react'
import {useDropzone} from 'react-dropzone'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {createVoucher, getVoucherById, updateVoucher} from '../../core/_requests'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import clsx from 'clsx'
import {Voucher} from '../../core/_models'
import {getVoucherCategorys} from '@/app/modules/voucher-category/core/_requests'
import {initialFilterVoucherCategory} from '@/app/modules/voucher-category/core/_models'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {VoucherTermConditionForm} from './VoucherTermConditionForm'
import {toast} from 'react-toastify'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {formatRupiah, removeDots} from '@/app/utils'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'

const voucherScheme = Yup.object().shape({
  voucher_category_id: Yup.string().required('Voucher Category tidak boleh kosong'),
  voucher_type: Yup.string().required('Voucher Type tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  code_voucher: Yup.string().required('Code Voucher tidak boleh kosong'),
  description: Yup.string().required('Description tidak boleh kosong'),
  type_value: Yup.string().required('Type Value tidak boleh kosong'),
  voucher_value: Yup.string().required('Voucher Value tidak boleh kosong'),
})

const voucherInitialValue: Voucher = {
  voucher_category_id: '',
  voucher_type: '',
  name: '',
  code_master: '',
  code_voucher: '',
  exchange_point: 0,
  image_url: '',
  description: '',
  start_claim_date: '2024-03-01T00:00:00Z',
  end_claim_date: '2024-03-30T23:59:59Z',
  expired_date: '2024-06-30T23:59:59Z',
  limit_user: 0,
  rule_days: [],
  rule_terms_condition: [],
  type_value: '',
  voucher_value: '',
  stock: 0,
  is_show: false,
  status: true,
  temp_outlet: [],
  outlet_id: [],
  add_outlet_id: [],
  remove_outlet_id: [],
}

const optionsVoucherType = [
  {value: 'Claim', label: 'Claim'},
  {value: 'Reward', label: 'Reward'},
]

const typeValue = [
  {value: 'Nominal', label: 'Nominal'},
  {value: 'Percentage', label: 'Percentage'},
  {value: 'Text', label: 'Text'},
]

const optionsRuleDays = [
  {value: 'Monday', label: 'Senin'},
  {value: 'Tuesday', label: 'Selasa'},
  {value: 'Wednesday', label: 'Rabu'},
  {value: 'Thursday', label: 'Kamis'},
  {value: 'Friday', label: "Jum'at"},
  {value: 'Saturday', label: 'Sabtu'},
  {value: 'Sunday', label: 'Minggu'},
]

const VoucherForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const [fromDate, setFromDate] = useState<moment.Moment>()
  const [toDate, setToDate] = useState<moment.Moment>()
  const [expiredDate, setExpiredDate] = useState<moment.Moment>()

  const [ruleTermsCondition, setRuleTermsCondition] = useState<any>([])

  const {data: response} = useQuery(
    `${QUERIES.VOUCHER_LIST}-voucher-${id}`,
    () => {
      return getVoucherById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadVoucherCategory = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterVoucherCategory
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue ? inputValue : ''
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getVoucherCategorys(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item?.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsVoucherCategory: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadVoucherCategory(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }
  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid || '',
          label: item.name || '',
          outlet_guid: item.guid || '',
          outlet: item?.name || '',
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsOutlet: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadOutlet(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const [selectedFile, setSelectedFile] = useState<any>()

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedFile({file, preview: e?.target?.result})
      }
      reader.readAsDataURL(file)
    } else {
      setSelectedFile(null)
    }
  }

  const isAllSelected = () => {
    const all_selected = (values.rule_days ?? []).length === 7

    return all_selected
  }

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues, setFieldValue} =
    useFormik({
      validationSchema: voucherScheme,
      initialValues: voucherInitialValue,
      onSubmit: async (values) => {
        if (selectedFile) {
          try {
            const preview = selectedFile.file
            const data = await mediaUpload(preview)
            values.image_url = data.data.url!
          } catch (error) {
            console.log(error)
          }
        }

        const start_init = moment().format('YYYY-MM-DD') + 'T00:00:00.000Z'
        const end_init = moment().format('YYYY-MM-DD') + 'T23:59:59.000Z'

        values.start_claim_date = fromDate
          ? fromDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]')
          : start_init
        values.end_claim_date = toDate
          ? toDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]')
          : end_init
        values.expired_date = expiredDate
          ? expiredDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]')
          : end_init

        values.outlet_id = values?.temp_outlet?.map((item: {outlet_guid: any}) => item.outlet_guid)
        const outlet_id = values?.outlet_data?.map((item) => item?.guid!)! ?? []
        const unique_add_outlet_guids = Array.from(
          new Set(values?.add_outlet_id?.map((item) => item))
        )
        const unique_remove_outlet_guids = Array.from(
          new Set(values?.remove_outlet_id?.map((item) => item))
        )
        const unique_outlet_id = Array.from(new Set(outlet_id))

        values.add_outlet_id = unique_add_outlet_guids
        values.remove_outlet_id =
          values?.temp_outlet?.length === 0 ? unique_outlet_id : unique_remove_outlet_guids
        // values.remove_outlet_id = unique_remove_outlet_guids.filter((item) => item !== '' && ([values?.add_outlet_id ?? []].length === 0 || (values?.add_outlet_id ?? []).find((itemAdd) => itemAdd !== item)))
        // values.remove_outlet_id = values?.temp_outlet?.length === 0? unique_outlet_id : unique_remove_outlet_guids.filter((item) => item !== '' && ([values?.add_outlet_id ?? []].length === 0 || (values?.add_outlet_id ?? []).find((itemAdd) => itemAdd !== item)))

        console.log(values)
        if (!id) {
          createVoucher(values)
            .then((data) => {
              if (data?.response?.code === RESP.SUCCESS) {
                navigate('/crm/voucher/list')
                return
              }

              toast.error(data?.response?.message_en)
            })
            .catch((err) => {
              console.error(err)
              toast.error(err?.response?.data?.message)
            })
          return
        }

        updateVoucher(id, values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/voucher/list')
              return
            }

            toast.error(data?.response?.message_en)
          })
          .catch((err) => {
            console.error(err)
            toast.error(err?.response?.data?.message)
          })
      },
    })

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(values.voucher_value?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [values.voucher_value])

  const handleAmount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
    if (isNaN(value)) {
      value = 0
    }
    let price = value
    if (!price) {
      price = 0
    }

    setValues({...values, voucher_value: price.toString()})
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        voucher_category_id: data?.voucher_category_id || '',
        voucher_category: data?.voucher_category,
        voucher_type: data?.voucher_type || '',
        name: data?.name || '',
        code_master: data?.code_master || '',
        code_voucher: data?.code_voucher || '',
        exchange_point: data?.exchange_point || 0,
        image_url: data?.image_url || '',
        description: data?.description || '',
        start_claim_date: data?.start_claim_date || '',
        end_claim_date: data?.end_claim_date || '',
        expired_date: data?.expired_date || '',
        limit_user: data?.limit_user || 0,
        rule_days: data?.rule_days || [],
        rule_terms_condition: data?.rule_terms_condition || [],
        type_value: data?.type_value || '',
        voucher_value: data?.voucher_value || '',
        stock: data?.stock || 0,
        is_show: data?.is_show,
        status: data?.status,
        outlet_data: data?.outlet_data || [],
        outlet_id: data?.outlet_data?.map((item) => item.guid!)!,
        temp_outlet: data?.outlet_data?.map((item) => ({
          value: item?.guid || '',
          label: item?.outlet_name || '',
          outlet_guid: item?.guid || '',
          outlet: item?.outlet_name || '',
        }))!,
        add_outlet_id: [],
        remove_outlet_id: [],
      })

      setRuleTermsCondition(data?.rule_terms_condition || [])

      if (data?.start_claim_date) {
        setFromDate(moment(data?.start_claim_date))
      }

      if (data?.end_claim_date) {
        setToDate(moment(data?.end_claim_date))
      }

      if (data?.expired_date) {
        setExpiredDate(moment(data?.expired_date))
      }
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const {getInputProps} = useDropzone({onDrop})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  return (
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title required'>
                  <h2>Picture</h2>
                </div>
              </div>
              <div className='card-body text-center pt-0'>
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      ".image-input-placeholder { background-image: url('assets/media/svg/files/blank-image.svg'); } [data-bs-theme=\"dark\"] .image-input-placeholder { background-image: url('assets/media/svg/files/blank-image-dark.svg'); }",
                  }}
                />
                <div
                  className='image-input image-input-empty image-input-outline image-input-placeholder mb-3'
                  data-kt-image-input='true'
                >
                  <div className='image-input-wrapper w-150px h-150px'>
                    {(selectedFile || values.image_url) && (
                      <div>
                        <img
                          src={selectedFile?.preview ?? values.image_url}
                          alt='Preview'
                          className=' w-150px h-150px'
                        />
                      </div>
                    )}
                  </div>

                  <label
                    className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                    data-kt-image-input-action='change'
                    data-bs-toggle='tooltip'
                    title='Change avatar'
                  >
                    <i className='ki-duotone ki-pencil fs-7'>
                      <span className='path1' />
                      <span className='path2' />
                    </i>
                    <input
                      type='file'
                      name='avatar'
                      accept='.png, .jpg, .jpeg'
                      disabled={isReadOnly}
                      onChange={handleFileChange}
                    />
                    <input type='hidden' name='avatar_remove' disabled={isReadOnly} />
                  </label>
                  <span
                    className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                    data-kt-image-input-action='cancel'
                    data-bs-toggle='tooltip'
                    title='Cancel avatar'
                  >
                    <i className='ki-duotone ki-cross fs-2'>
                      <span className='path1' />
                      <span className='path2' />
                    </i>
                  </span>
                  <span
                    className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                    data-kt-image-input-action='remove'
                    data-bs-toggle='tooltip'
                    title='Remove avatar'
                  >
                    <i className='ki-duotone ki-cross fs-2'>
                      <span className='path1' />
                      <span className='path2' />
                    </i>
                  </span>
                </div>
                <div className='text-muted fs-7'>
                  Set the category thumbnail image. Only *.png, *.jpg and *.jpeg image files are
                  accepted
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>General</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-4 mb-10'>
                    <label className='required form-label'>Voucher Category</label>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsVoucherCategory}
                      placeholder='Select Voucher Category'
                      isDisabled={isReadOnly}
                      value={
                        values.voucher_category
                          ? {
                              label: values.voucher_category?.name,
                              value: values.voucher_category?.guid,
                            }
                          : null
                      }
                      onChange={(e: any) =>
                        setValues({
                          ...values,
                          voucher_category: {guid: e.value, name: e.label},
                          voucher_category_id: e.value,
                        })
                      }
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='required form-label'>Voucher Type</label>
                    <DropdownSelect
                      options={optionsVoucherType}
                      placeholder='Voucher Type'
                      isValid={!Boolean(errors?.voucher_type)}
                      errorMessage={errors?.voucher_type}
                      isDisabled={isReadOnly}
                      value={
                        values.voucher_type
                          ? {label: values.voucher_type, value: values.voucher_type}
                          : null
                      }
                      onChange={(e: any) => setValues({...values, voucher_type: e.label})}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Name'
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='form-label'>Outlet</label>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsOutlet}
                      placeholder='Select Outlet'
                      isMulti
                      isDisabled={isReadOnly}
                      value={values?.temp_outlet}
                      isClearable
                      onChange={(e: any) => {
                        let addedList = e?.filter(
                          (elementParent: any) =>
                            !Boolean(
                              values?.temp_outlet?.find(
                                (element: any) => elementParent?.value === element?.value
                              )
                            )
                        )
                        let removedList = values?.temp_outlet?.filter(
                          (elementParent: any) =>
                            !Boolean(
                              e?.find((element: any) => elementParent?.value === element?.value)
                            )
                        )
                        // const outlet_id = values?.temp_outlet?.map((item: any) => item?.value) ?? []

                        addedList = addedList?.map((item: any) => item?.value)
                        removedList = removedList?.map((item: any) => item?.value)
                        console.log(
                          e?.length === 0
                            ? []
                            : [...(values?.remove_outlet_id ?? []), ...(removedList ?? [])]
                        )

                        setFieldValue('temp_outlet', e)
                        setFieldValue('add_outlet_id', [
                          ...(values?.add_outlet_id ?? []),
                          ...(addedList ?? []),
                        ])
                        setFieldValue(
                          'remove_outlet_id',
                          e?.length === 0
                            ? []
                            : [...(values?.remove_outlet_id ?? []), ...(removedList ?? [])]
                        )
                      }}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Code Master'
                      value={values.code_master}
                      onChange={handleChange('code_master')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Code Voucher'
                      isValid={!Boolean(errors?.code_voucher)}
                      errorMessage={errors?.code_voucher}
                      value={values.code_voucher}
                      onChange={handleChange('code_voucher')}
                      onBlur={handleBlur('code_voucher')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Exchange Point'
                      value={values.exchange_point}
                      onChange={handleChange('exchange_point')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputTextAreaGroup
                      label='Description'
                      isValid={!Boolean(errors?.description)}
                      errorMessage={errors?.description}
                      disabled={isReadOnly}
                      value={values.description}
                      onChange={(e: any) => setValues({...values, description: e.target.value})}
                    />
                  </div>
                  {/* <div className='col-4 mb-10'>
                    <label className='required form-label'>Exchange Type</label>
                    <DropdownSelect
                      options={exchangeType}
                      placeholder='Exchange Type'
                      isValid={!Boolean(errors?.type_value)}
                      errorMessage={errors?.voucher_type}
                      isDisabled={isReadOnly}
                      value={values.voucher_type ? { label: values.voucher_type, value: values.voucher_type } : null}
                      onChange={(e: any) => setValues({ ...values, voucher_type: e.label })}
                    />
                  </div> */}
                  <div className='col-4 mb-10'>
                    <label className='form-label'>Start Claim Date</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date From'
                        timePicker
                        onCallback={(start) => {
                          setFromDate(start)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span className={clsx('form-control w-100 pe-10')} style={{zIndex: 1}}>
                              {fromDate
                                ? fromDate.format('DD MMMM yyyy hh:mm A')
                                : moment().local().format('DD MMMM yyyy 00:00') + ' AM'}
                            </span>
                            <input
                              type='text'
                              className='position-absolute form-control w-100 h-100 pe-10'
                              style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                              readOnly={true}
                            />
                          </div>
                        }
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='form-label'>End Claim Date</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date To'
                        timePicker
                        onCallback={(to) => {
                          setToDate(to)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span className={clsx('form-control w-100 pe-10')} style={{zIndex: 1}}>
                              {toDate
                                ? toDate.format('DD MMMM yyyy hh:mm A')
                                : moment().local().format('DD MMMM yyyy 23:59') + ' PM'}
                            </span>
                            <input
                              type='text'
                              className='position-absolute form-control w-100 h-100 pe-10'
                              style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                              readOnly={true}
                            />
                          </div>
                        }
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='form-label'>Expired Date</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date To'
                        timePicker
                        onCallback={(to) => {
                          setExpiredDate(to)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span className={clsx('form-control w-100 pe-10')} style={{zIndex: 1}}>
                              {expiredDate
                                ? expiredDate.format('DD MMMM yyyy hh:mm A')
                                : moment().local().format('DD MMMM yyyy 23:59') + ' PM'}
                            </span>
                            <input
                              type='text'
                              className='position-absolute form-control w-100 h-100 pe-10'
                              style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                              readOnly={true}
                            />
                          </div>
                        }
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Limit User'
                      value={values.limit_user}
                      onChange={handleChange('limit_user')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Stock'
                      isValid={!Boolean(errors?.stock)}
                      errorMessage={errors?.stock}
                      value={values.stock}
                      onChange={handleChange('stock')}
                      onBlur={handleBlur('stock')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='form-label'>Type Value</label>
                    <DropdownSelect
                      options={typeValue}
                      placeholder='Type Value'
                      isValid={!Boolean(errors?.type_value)}
                      errorMessage={errors?.type_value}
                      isDisabled={isReadOnly}
                      value={
                        values.type_value
                          ? {label: values.type_value, value: values.type_value}
                          : null
                      }
                      onChange={(e: any) => setValues({...values, type_value: e.label})}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Voucher Value'
                      isValid={!Boolean(errors?.voucher_value)}
                      errorMessage={errors?.voucher_value}
                      value={values.type_value === 'Nominal' ? getValue : values.voucher_value}
                      onChange={
                        values.type_value === 'Nominal'
                          ? handleAmount
                          : handleChange('voucher_value')
                      }
                      onBlur={handleBlur('voucher_value')}
                    />
                  </div>
                  <div className='col-12 mb-10'>
                    <label className='form-label'>Rule Days</label>
                    <div className='form-check form-check-custom form-check-solid me-5'>
                      <>
                        <input
                          disabled={isReadOnly}
                          className='form-check-input'
                          type='checkbox'
                          checked={isAllSelected()}
                          onChange={() =>
                            isAllSelected()
                              ? setValues({...values, rule_days: []})
                              : setValues({
                                  ...values,
                                  rule_days: optionsRuleDays.map((item) => ({
                                    day: item.value,
                                  })),
                                })
                          }
                        />
                        <label className='form-check-label fw-bold me-3' htmlFor='inlineCheckbox1'>
                          All
                        </label>
                      </>
                      {optionsRuleDays.map((item) => {
                        const is_checked = Boolean(
                          values?.rule_days?.find((itemRule) => itemRule.day === item.value)
                        )

                        return (
                          <>
                            <input
                              disabled={isReadOnly}
                              className='form-check-input'
                              type='checkbox'
                              checked={is_checked}
                              onChange={() =>
                                setValues({
                                  ...values,
                                  // jika is checked true maka hapus checklist, jika is checked false maka add to checklist
                                  rule_days: is_checked
                                    ? values.rule_days?.filter(
                                        (itemRule) => itemRule.day !== item.value
                                      )
                                    : [...values.rule_days!, {day: item.value}],
                                })
                              }
                            />
                            <label
                              className='form-check-label fw-bold me-3'
                              htmlFor='inlineCheckbox1'
                            >
                              {item.label}
                            </label>
                          </>
                        )
                      })}
                    </div>
                  </div>
                  <div className='col-2 mb-10'>
                    <label className={'required form-label'}>Status</label>
                    <div className='switch switch-icon'>
                      <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
                        <input
                          disabled={isReadOnly}
                          className='form-check-input'
                          type='checkbox'
                          name='layout-builder[layout][aside][minimize]'
                          checked={values.status}
                          onChange={() => setValues({...values, status: !values.status})}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-2 mb-10'>
                    <label className={'required form-label'}>Show</label>
                    <div className='switch switch-icon'>
                      <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
                        <input
                          disabled={isReadOnly}
                          className='form-check-input'
                          type='checkbox'
                          name='layout-builder[layout][aside][minimize]'
                          checked={values.is_show}
                          onChange={() => setValues({...values, is_show: !values.is_show})}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-12 mb-10'>
              <VoucherTermConditionForm
                readOnly={isReadOnly}
                currents={ruleTermsCondition}
                onChange={(value: any) => {
                  setValues({...values, rule_terms_condition: value})
                }}
              />
            </div>
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/crm/voucher/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary' type='submit'>
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export {VoucherForm}
