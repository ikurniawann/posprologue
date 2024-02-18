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
import { FC, useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { Link, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createJournal } from '../../core/_requests'
import { DropdownOutlet } from './DropdownOutlet'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { DropdownTags } from './DropdownTags'
import { createMasterData } from '@/app/core/master-data/_requests'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'

const optionsJournalType = [
  { value: 'Beginning Balance', label: 'Beginning Balance' },
  { value: 'Journal Entry', label: 'Journal Entry' },
  { value: 'Expenses', label: 'Expenses' },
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

const ResetPointForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()
  const [thumbnailPreviewImages, setThumbnailPreviewImages] = useState<any>([])
  const [thumbnailImages, setThumbnailImages] = useState<any>([])
  const [isLoading, setLoading] = useState<boolean>(false)
  const { swal } = useSwal()
  const navigate = useNavigate()
  const [accounts, setAccounts] = useState<any>([])
  const { currentUser } = useAuth()
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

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
              <div className='col-6 mb-10'>
                <label className='required form-label'>Reset Period Date</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(start) => {
                      setValues({ ...values, journal_date: moment(start).format('yyyy-MM-DD') })
                    }}
                    placeholder='Select Journal Date'
                  />
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        {isView !== 'true' && (
          <div className='d-flex justify-content-end'>
            <Link to='/'>
                    <a href='#' className='btn btn-light me-5'>
                      Cancel
                    </a>
                  </Link>
            <button
              className='btn btn-outline btn-outline-danger btn-outline-default me-5'
              disabled={isLoading && !validationSum}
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
                      // handleSubmit()
                    }
                  })
              }}
            >
              Reset Point (Manually)
            </button>
            <button
              className='btn btn-primary'
              disabled={isLoading && !validationSum}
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

export { ResetPointForm }

