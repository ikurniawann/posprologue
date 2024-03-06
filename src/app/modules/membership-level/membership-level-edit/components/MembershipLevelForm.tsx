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
import { createMembershipLevel, getMembershipLevelById, updateMembershipLevel } from '../../core/_requests'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { toast } from 'react-toastify'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { formatRupiah, removeDots } from '@/app/utils'

const customerScheme = Yup.object().shape({
  level_name: Yup.string().required('Name tidak boleh kosong'),
  level_description: Yup.string().required('Description tidak boleh kosong'),
  level_membership_order: Yup.string().required('Level membership order tidak boleh kosong'),
})

const customerInitialValue = {
  level_name: '',
  level_description: '',
  target_amount: 0,
  target_transaction: 0,
  image_url: '',
  level_membership_order: 1
}

const MembershipLevelForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.MEMBERSHIP_LIST}-membership-${id}`,
    () => {
      return getMembershipLevelById(id)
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
    validationSchema: customerScheme,
    initialValues: customerInitialValue,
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

      if (!id) {
        createMembershipLevel(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/membership-level/list')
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

      updateMembershipLevel(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/crm/membership-level/list')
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

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(values.target_amount?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [values.target_amount])

  const handleAmount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
    if (isNaN(value)) {
      value = 0
    }
    let price = value
    if (!price) {
      price = 0
    }

    setValues({ ...values, target_amount: price })
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        level_name: data?.level_name || '',
        level_description: data?.level_description || '',
        target_amount: data?.target_amount || 0,
        target_transaction: data?.target_transaction || 0,
        image_url: data?.image_url || '',
        level_membership_order: data?.level_membership_order || 1
      })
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

  const { getInputProps } = useDropzone({ onDrop })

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
                <div className='card-title'>
                  <h2>Membership Picture</h2>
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
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Name'
                      isValid={!Boolean(errors?.level_name)}
                      errorMessage={errors?.level_name}
                      value={values.level_name}
                      onChange={handleChange('level_name')}
                      onBlur={handleBlur('level_name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputTextAreaGroup
                      label='Description'
                      isValid={!Boolean(errors?.level_description)}
                      errorMessage={errors?.level_description}
                      disabled={isReadOnly}
                      value={values.level_description}
                      onBlur={handleBlur('level_description')}
                      onChange={(e: any) => setValues({ ...values, level_description: e.target.value })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Target Transaksi'
                      isValid={!Boolean(errors?.target_amount)}
                      value={getValue}
                      onChange={handleAmount}
                      readOnly={isReadOnly}
                      required={false} />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Target Quantity'
                      type='number'
                      isValid={!Boolean(errors?.target_transaction)}
                      value={values.target_transaction}
                      onChange={handleChange('target_transaction')}
                      readOnly={isReadOnly}
                      required={false} />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Level Membership Order'
                      type='number'
                      errorMessage={errors?.level_membership_order}
                      isValid={!Boolean(errors?.level_membership_order)}
                      value={values.level_membership_order}
                      onChange={handleChange('level_membership_order')}
                      onBlur={handleBlur('level_membership_order')}
                      readOnly={isReadOnly}/>
                  </div>
                </div>
              </div>
            </div>
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/crm/membership-level/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button
                  className='btn btn-primary'
                  type='submit'>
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

export { MembershipLevelForm }
