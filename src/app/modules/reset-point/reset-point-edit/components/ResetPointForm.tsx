import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { mediaUpload } from '@/app/core/media/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { useFormik } from 'formik'
import moment from 'moment'
import { useCallback, useEffect, useMemo, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createResetPoint, getResetPointById, updateResetPoint } from '../../core/_requests'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { toast } from 'react-toastify'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { formatRupiah, removeDots } from '@/app/utils'
import { useSwal } from '@/app/core/SwalProvider'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import clsx from 'clsx'
import { Moment } from 'moment'

const resetDateScheme = Yup.object().shape({
  reset_date: Yup.string().required('Reset Date tidak boleh kosong'),
})

const resetDateInitialValue = {
  reset_date: moment().format('yyyy-MM-DD HH:mm'),
}

const ResetPointForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isLoading, setLoading] = useState<boolean>(false)
  const { swal } = useSwal()
  const [resetDate, setResetDate] = useState<Moment>()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.MEMBERSHIP_LIST}-membership-${id}`,
    () => {
      return getResetPointById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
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
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadOutlet(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadProvince = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.provinsi_id,
          label: item.name,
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

  const loadOptionsProvince: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadProvince(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadCity = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterCity
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.city_id,
          label: item.name,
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

  const loadOptionsCity: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadCity(q, page)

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
        setSelectedFile({ file, preview: e?.target?.result })
      }
      reader.readAsDataURL(file)
    } else {
      setSelectedFile(null)
    }
  }

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: resetDateScheme,
    initialValues: resetDateInitialValue,
    onSubmit: async (values) => {

      const reset_date_init = moment().format('YYYY-MM-DDTHH:mm') + ':00.000Z'

      const reset_date = resetDate ? resetDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]') : reset_date_init

      values.reset_date = reset_date
      
      if (!id) {
        createResetPoint(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/rule/reset-point/list')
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

      updateResetPoint(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/crm/rule/reset-point/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => {
          console.error(err)
          toast.error(err?.response?.data?.message)
        }
        )
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        reset_date: moment(data?.reset_date).format('yyyy-MM-DD HH:mm') || '',
      })
      setResetDate(moment(data?.reset_date))
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>General</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                <div className='col-6 mb-10'>
                <label className='required form-label'>Reset Period Date</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    startDate={moment().format('MM/DD/yyyy HH:mm')}
                    timePicker
                    onCallback={(start) => {
                      setResetDate(start)
                      setValues({ ...values, reset_date: moment(start).format('yyyy-MM-DD HH:mm')})
                    }}
                    placeholder='Select Journal Date'
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10')}
                          style={{ zIndex: 1 }}
                        >
                          {resetDate
                            ? resetDate.format('MM/DD/yyyy HH:mm')
                            : moment().local().format('MM/DD/yyyy HH:mm')}
                        </span>
                        <input
                          type='text'
                          className='position-absolute form-control w-100 h-100 pe-10'
                          style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                          readOnly={true}
                        />
                      </div>
                    }
                  />
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
              </div>
                </div>
              </div>
            </div>
            {!isReadOnly && (
          <div className='d-flex justify-content-end'>
            <Link to='/'>
                    <a href='#' className='btn btn-light me-5'>
                      Cancel
                    </a>
                  </Link>
            <button
              className='btn btn-outline btn-outline-danger btn-outline-default me-5'
              disabled={isLoading}
              type='button'
              onClick={() => {
                swal
                  ?.fire({
                    titleText: 'Confirmation',
                    html: 'Are you sure reset point?',
                    icon: 'warning',
                    buttonsStyling: false,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    showCancelButton: true,
                    customClass: {
                      confirmButton: 'btn fw-bold btn-danger',
                      cancelButton: 'btn fw-bold btn-active-light-primary',
                    },
                  })
                  .then(async (value) => {
                    if (value.isConfirmed) {
                      handleSubmit()
                    }
                  })
              }}
            >
              Reset Point (Manually)
            </button>
            <button
              className='btn btn-primary'
              disabled={isLoading}
              type='button'
              onClick={() => {
                swal
                  ?.fire({
                    titleText: 'Confirmation',
                    html: 'Kindly review and confirm your data entry ,please ensure meticulous attention to detail and confidence in the accuracy of the information submitted into the system',
                    icon: 'warning',
                    buttonsStyling: false,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    showCancelButton: true,
                    customClass: {
                      confirmButton: 'btn fw-bold btn-danger',
                      cancelButton: 'btn fw-bold btn-active-light-primary',
                    },
                  })
                  .then(async (value) => {
                    if (value.isConfirmed) {
                      handleSubmit()
                    }
                  })
              }}
            >
              Save
            </button>
          </div>
        )}
          </div>
        </form>
      </div>
    </div>
  )
}

export { ResetPointForm }
