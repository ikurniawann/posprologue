import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { mediaUpload } from '@/app/core/media/_requests'
import { useFormik } from 'formik'
import { useCallback, useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { createVoucherCategory, getVoucherCategoryById, updateVoucherCategory } from '../../core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

const voucherCategoryScheme = Yup.object().shape({
  name: Yup.string().required('Name tidak boleh kosong'),
})

const voucherCategoryInitialValue = {
  name: '',
  description: '',
  image_url: '',
  platform: '',
  status: true
}

const typeValue = [
  {value: 'pos', label: 'POS'},
  {value: 'mobile', label: 'Mobile'},
]

const VoucherCategoryForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.VOUCHER_CATEGORY_LIST}-voucher-category-${id}`,
    () => {
      return getVoucherCategoryById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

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
    validationSchema: voucherCategoryScheme,
    initialValues: voucherCategoryInitialValue,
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
        createVoucherCategory(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/voucher/category/list')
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

      updateVoucherCategory(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/crm/voucher/category/list')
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

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        name: data?.name || '',
        description: data?.description || '',
        image_url: data?.image_url || '',
        platform: data?.platform || 'POS',
        status: data?.status || false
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
                  <h2>Category Picture</h2>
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
                      accept='.jpg, .png, .jpeg'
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
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='form-label'>Platform</label>
                    <DropdownSelect
                      options={typeValue}
                      placeholder='Type Value'
                      isValid={!Boolean(errors?.platform)}
                      errorMessage={errors?.platform?.toString()}
                      isDisabled={isReadOnly}
                      value={
                        values.platform
                          ? {label: values.platform, value: values.platform}
                          : {label: 'POS', value: 'POS'}
                      }
                      onChange={(e: any) => setValues({...values, platform: e.label})}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputTextAreaGroup
                      label='Description'
                      required={false}
                      disabled={isReadOnly}
                      value={values.description}
                      onChange={(e: any) => setValues({ ...values, description: e.target.value })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className={'required form-label'}>Status</label>
                    <div className='switch switch-icon'>
                      <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
                        <input
                          className='form-check-input'
                          type='checkbox'
                          name='layout-builder[layout][aside][minimize]'
                          checked={values.status}
                          onChange={() => setValues({ ...values, status: !values.status })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/sales-marketing/voucherCategory/list'>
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

export { VoucherCategoryForm }
