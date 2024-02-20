import { KTIcon } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { useSwal } from '@/app/core/SwalProvider'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { mediaUpload } from '@/app/core/media/_requests'
import { useAuth } from '@/app/modules/auth'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { useFormik } from 'formik'
import moment from 'moment'
import { FC, useCallback, useEffect, useRef, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createJournal } from '../../core/_requests'
import { DropdownOutlet } from './DropdownOutlet'
import { JournalEntryFormAddtionalData } from './JournalEntryFormAddtionalData'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { DropdownTags } from './DropdownTags'
import { createMasterData } from '@/app/core/master-data/_requests'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { JournalEntryFormBeginningBalance } from './JournalEntryFormBeginningBalance'
import { useBeginningBalance } from '../../core/BeginningBalanceProvider'

const optionsJournalType = [
  { value: 'Beginning Balance', label: 'Beginning Balance' },
  { value: 'Journal Entry', label: 'Journal Entry' },
  // { value: 'Expenses', label: 'Expenses' },
]

const journalScheme = Yup.object().shape({
  outlet_id: Yup.string().required('Outlet tidak boleh kosong'),
  journal_date: Yup.string().required('Journal date tidak boleh kosong'),
})

const journalInitialValue = {
  brand_id: '',
  outlet_id: '',
  outlet_name: '',
  journal_tag_id: null,
  journal_type: 'Journal Entry',
  journal_date: moment().format('yyyy-MM-DD'),
  document_reference: '',
  memo: '',
  detail: [
    {
      account_id: '',
      debit: 0,
      credit: 0,
      remarks: '',
    },
  ],
  file_upload: [
    {
      file_url: '',
      file_name: '',
      file_extension: '', // JPEG, PNG, SVG, GIF, PDF, MOV, etc
    },
  ],
}

const JournalEntryForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const { accountCurrents, setAccountCurrents } = useBeginningBalance()
  const date = new Date()
  const [thumbnailPreviewImages, setThumbnailPreviewImages] = useState<any>([])
  const [thumbnailImages, setThumbnailImages] = useState<any>([])
  const [isLoading, setLoading] = useState<boolean>(false)
  const { swal } = useSwal()
  const navigate = useNavigate()
  const [accounts, setAccounts] = useState<any>([])
  const { currentUser } = useAuth()
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const dateRef = useRef<any>()

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues, setFieldValue, touched } = useFormik({
    validationSchema: journalScheme,
    initialValues: journalInitialValue,
    onSubmit: async (values) => {
      setLoading(true)
      if (thumbnailImages) {
        let datas = [
          {
            file_url: '',
            file_name: '',
            file_extension: '',
          },
        ]
        datas = []
        // Use for await...of to iterate over the response body
        for await (const file of thumbnailImages) {
          const preview = file as File
          let data = await mediaUpload(preview)
          const item = data.data.url!
          const newItem = {
            file_url: item,
            file_name: preview.name.replaceAll('.' + preview.name.split('.').pop() ?? '', ''),
            file_extension: preview.name.split('.').pop() ?? '',
          }

          const newDatas = [...datas, newItem]
          datas = newDatas
        }

        values.file_upload = [...values.file_upload, ...datas]
      }
      values.file_upload = values.file_upload?.filter((file_upload) => file_upload.file_url)

      const formattedDateTime = moment(values.journal_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'
      values.brand_id = currentUser?.detail_data?.outlet?.brand_id ?? ''
      values.journal_tag_id = (values?.journal_tag_id as any)?.value
      values.journal_date = formattedDateTime
      values.detail = values.detail.filter((detail) => detail.account_id)
      createJournal(values)
        .then((data) => {
          setLoading(false)
          if (data?.response?.code === RESP.SUCCESS) {
            // setSelectedOutlet(null)
            setValues(journalInitialValue)
            setAccounts([])
            setThumbnailImages([])
            setThumbnailPreviewImages([])

            swal?.fire({
              title: 'Congratulations, the transaction was successfully made!',
              icon: 'success',
              buttonsStyling: false,
              confirmButtonText: 'Ok',
              customClass: {
                confirmButton: 'btn fw-bold btn-success',
              },
            })
            .then(async () => {
              navigate(0)
            })
            return
          }
          toast.error(data?.response?.message_en)
          // navigate('/finance-of-accounting/journal-history/list')
        })
        .catch((err) => {
          setLoading(false)
          console.error(err)
        })
    },
  })

  const sumDebit = values.detail.reduce(
    (accumulator, currentValue) => accumulator + currentValue.debit,
    0
  )
  const sumCredit = values.detail.reduce(
    (accumulator, currentValue) => accumulator + currentValue.credit,
    0
  )
  const validationSum = sumCredit === sumDebit || values.journal_type === 'Beginning Balance'
  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const { getInputProps } = useDropzone({
    onDrop,
  })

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
    setThumbnailPreviewImages(arrFiles)
    setThumbnailImages(acceptedFiles)
  }

  useEffect(() => {
    setValues({ ...values, detail: accountCurrents })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountCurrents])

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General Information</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6'>
                <DropdownOutlet
                  label='Outlet'
                  currentValue={selectedOutlet}
                  onValueChange={(newValue) => {
                    setSelectedOutlet(newValue)
                    setValues({
                      ...values,
                      outlet_name: newValue && newValue.label,
                      outlet_id: newValue && newValue.value,
                    })
                  }}
                  onBlur={handleBlur('outlet_id')}
                  errorMessage={touched?.outlet_id ? errors?.outlet_id?.toString() : ''}
                  isValid={!Boolean(errors.outlet_id)}
                  isDisabled={false}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Journal Date</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    pickerRef={dateRef}
                    // startDate={moment().local().format('MM/DD/yyyy')}
                    onCallback={(start) => {
                      if (moment(start).isSame(moment().startOf('month'), 'month')) {
                        setValues({ ...values, journal_date: moment(start).format('yyyy-MM-DD') })
                      } else {
                        dateRef.current.setStartDate(moment(values.journal_date).local().format('MM/DD/yyyy'))
                        dateRef.current.setEndDate(moment(values.journal_date).local().format('MM/DD/yyyy'))
                      }
                    }}
                    placeholder='Select Journal Date'
                  />
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
              </div>
              <div className='col-6 mb-10'>
                <label className='form-label required'>Journal Type</label>
                <DropdownSelect
                  options={optionsJournalType}
                  placeholder='Select Journal Type'
                  isValid={!Boolean(errors?.journal_type)}
                  errorMessage={errors?.journal_type}
                  value={
                    values.journal_type
                      ? {
                        label:
                          values?.journal_type?.charAt(0)?.toUpperCase() +
                          values?.journal_type?.slice(1),
                        value: values.journal_type,
                      }
                      : null
                  }
                  onChange={(e: any) => {
                    if (values.journal_type === 'Beginning Balance') {
                      setAccountCurrents([])
                    }

                    setValues({ ...values, journal_type: e.value })
                  }}
                />
              </div>
              <div className='col-6 mb-10'>
                <DropdownTags
                  label='Cash Flow Tag'
                  currentValue={values?.journal_tag_id}
                  onValueChange={(newValue) => setFieldValue('journal_tag_id', newValue)}
                  onCreateOption={(inputValue) => {
                    const body = {
                      parent_id: '',
                      category: 'Journal Tag',
                      value: inputValue,
                    }
                    createMasterData(body).then(async () => {
                      setValues({ ...values, journal_type: values.journal_type })
                    })
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        {values.journal_type === 'Beginning Balance' && <JournalEntryFormBeginningBalance
          currents={accounts}
          journalType={values.journal_type}
          onChange={(value: any) => {
            setValues({ ...values, detail: value })
          }}
        />}
        {values.journal_type !== 'Beginning Balance' && <JournalEntryFormAddtionalData
          currents={accounts}
          journalType={values.journal_type}
          onChange={(value: any) => {
            const regex = /\W/g
            const parsedList = value?.map((item) => (
              {
                ...item,
                debit: item?.debit ?
                  Number(item.debit.replaceAll('.','a').replace(regex, '').replaceAll('a','.')):
                  0,
                credit: item?.credit ?
                  Number(item.credit.replaceAll('.','a').replace(regex, '').replaceAll('a','.')):
                  0,
              }
            )
            )
            setValues({ ...values, detail: parsedList })
          }}
        />}
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Additional Information</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6'>
                <div className='col-9 mb-10'>
                  <InputTextAreaGroup
                    label='Description'
                    required={false}
                    value={values.memo}
                    onChange={handleChange('memo')}
                  />
                </div>
              </div>
              <div className='col-4'>
                <div className='row col-12 mb-5'>
                  <div className='col-6 d-flex flex-column'>
                    <label className='form-label'>Total Debit</label>
                    <IntlProvider locale='id'>
                      <FormattedNumber value={sumDebit || 0} />
                    </IntlProvider>
                  </div>
                  <div className='col-6 d-flex flex-column'>
                    <label className='form-label'>Total Credit</label>
                    <IntlProvider locale='id'>
                      <FormattedNumber value={sumCredit || 0} />
                    </IntlProvider>
                  </div>
                </div>
                {!validationSum && (
                  <span className='text-danger mt-2'>
                    {'Please review the debit and credit values to ensure proper balancing'}
                  </span>
                )}
              </div>
              <div className='col-12 mb-10'>
                <div className='col-6'>
                  <div className='col-9'>
                    <InputGroup
                      label='Document Reference'
                      value={values.document_reference}
                      required={false}
                      onChange={handleChange('document_reference')}
                    />
                  </div>
                </div>
              </div>
              <div className='col-12'>
                <label className='form-label'>Media</label>
                <div className='card-body pt-0'>
                  <div className='fv-row mb-2 position-relative'>
                    <input
                      {...getInputProps()}
                      className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                      style={{ display: 'block' }}
                    />
                    <div className='dropzone' id='kt_ecommerce_add_product_media'>
                      {thumbnailPreviewImages?.length === 0 && (
                        <div className='dz-message needsclick'>
                          <i className='ki-duotone ki-file-up text-primary fs-3x'>
                            <span className='path1' />
                            <span className='path2' />
                          </i>
                          <div className='ms-4'>
                            <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                              Drop files here or click to upload.
                            </h3>
                            <span className='fs-7 fw-semibold text-gray-400'>
                              Upload up to 10 files
                            </span>
                          </div>
                        </div>
                      )}
                      {thumbnailPreviewImages?.length > 0 && (
                        <div className='row'>
                          {thumbnailPreviewImages?.map((file, index) => (
                            <div className='col-2' key={`file-${index}`}>
                              <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                <div className='ratio ratio-1x1 w-100'>
                                  {
                                    // eslint-disable-next-line jsx-a11y/alt-text
                                    <img src={file} className='rounded object-fit-cover' />
                                  }
                                </div>
                                <button
                                  className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                  data-kt-image-input-action='change'
                                  data-bs-toggle='tooltip'
                                  title='Change avatar'
                                  onClick={() => {
                                    const copyFiles = [...thumbnailImages]
                                    const copyPreviewFiles = [...thumbnailPreviewImages]
                                    setThumbnailPreviewImages(
                                      copyPreviewFiles.filter((_, i) => i !== index)
                                    )
                                    setThumbnailImages(copyFiles.filter((_, i) => i !== index))
                                  }}
                                >
                                  <KTIcon iconName='abstract-11' />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className='text-muted fs-7'>Set the product media gallery.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {isView !== 'true' && (
          <div className='d-flex justify-content-end'>
            <button
              className='btn btn-primary'
              disabled={(isLoading && !validationSum) || (sumDebit === 0 && sumCredit === 0)}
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
  )
}

export { JournalEntryForm }

