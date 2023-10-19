import { isNotEmpty, KTCard, KTIcon, KTSVG, QUERIES, toAbsoluteUrl } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useCallback, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createCms, getCmsById, updateCms } from '../../core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { useDropzone } from 'react-dropzone'
import { getProvince } from '@/app/core/commons/province/_requests'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { mediaUpload } from '@/app/core/media/_requests'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import ReactQuill from 'react-quill'
import { OptionType } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'

const cmsScheme = Yup.object().shape({
  tags: Yup.array().min(1, 'Tag tidak boleh kosong'),
  content: Yup.string().nullable().default(''),
  title: Yup.string().required('Title produk tidak boleh kosong'),
  status_post: Yup.string().required('Status post produk tidak boleh kosong'),
  category: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Kategori tidak boleh kosong')
})

type CmsInitialValue = {
  platform_type: string
  category: any[]
  title: string
  content: string
  status_post: string
  tags: any[]
  thumbnail_image: any[]
  file_upload: any[]
}

const cmsInitialValue : CmsInitialValue = {
  platform_type: 'mobile-app', // ENUM {all, web-app, mobile-app}
  category: [], // GUID(s) of masterdata_value, category : CMS Category
  title: '',
  content: '',
  status_post: '', // ENUM {draft, published}
  thumbnail_image: [
    ''
  ],
  tags: [], // GUID(s) of masterdata_value, category : CMS Tags
  file_upload: [
  ]
}

const optionsStatus = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
]

const CmsForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])
  const [tags, setTags] = useState<any>([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)


  const { data: response } = useQuery(
    `${QUERIES.CMS_LIST}-cms-${id}`,
    () => {
      return getCmsById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadTags = async (inputValue?: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'CMS Tags'
      const data = await getMasterDataDropdown(requestBody);
      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      setTags(options)
      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadCategory = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'CMS Category'
      const data = await getMasterDataDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const [selectedFile, setSelectedFile] = useState<any>();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedFile({ file, preview: e?.target?.result });
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
    }
  };

  const { handleChange, handleBlur, values, errors, handleSubmit, setFieldValue, setValues, touched } = useFormik({
    validationSchema: cmsScheme,
    initialValues: cmsInitialValue,
    onSubmit: async (values) => {

      if (selectedFile) {
        try {
          const preview = selectedFile.file;
          const data = await mediaUpload(preview);
          // values.profile_picture = data.data.url!;
        } catch (error) {
          console.log(error);
        }
      }

      if (!id) {
        createCms(values)
          .then((data) => {
            navigate('/sales-marketing/cms/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateCms(id, values)
        .then((data) => {
          navigate('/sales-marketing/cms/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        platform_type: 'mobile-app',
        category: data?.category || [],
        title: data?.title || '',
        content: data?.content || '',
        status_post: data?.status_post || 'published',
        thumbnail_image: data?.thumbnail_image || [],
        tags: data?.tags?.map((x) => ({label: x, value: x})) || [], // GUID(s) of masterdata_value, category : CMS Tags
        file_upload: data?.file_upload || []
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    loadTags();
  }, [])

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
                    <label className='required form-label'>Category</label>
                    <DropdownAsyncSelect
                      loadOptions={loadCategory}
                      placeholder='Select Category'
                      isValid={!Boolean(errors?.category)}
                      errorMessage={errors?.category?.toString()}
                      isMulti
                      isDisabled={isReadOnly}
                      value={values.category}
                      onChange={(newValue) => setFieldValue('category', newValue)}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Title'
                      isValid={!Boolean(errors?.title)}
                      errorMessage={errors?.title}
                      value={values.title}
                      onChange={handleChange('title')}
                      onBlur={handleBlur('title')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                  <label className='required form-label'>Content</label>
                  <ReactQuill
                    theme='snow'
                    value={values.content}
                    onChange={handleChange('content')}
                    // onBlur={handleBlur('description')}
                  />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Status Post</label>
                    <DropdownSelect
                      options={optionsStatus}
                      placeholder='Select Status Post'
                      isValid={!Boolean(errors?.status_post)}
                      errorMessage={errors?.status_post}
                      isDisabled={isReadOnly}
                      value={values.status_post ? { label: values.status_post.slice(0, 1).toUpperCase() + values.status_post.slice(1, values.status_post.length), value: values.status_post } : null}
                      onChange={(e: any) => setValues({ ...values, status_post: e.value })}
                    />
                  </div>
                  <div className='col-6'>
                    <label className='form-label'>Thumbnail Image</label>
                    <div className='card-body pt-0'>
                      <div className='fv-row mb-2 position-relative'>
                        <input
                          {...getInputProps()}
                          className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                          style={{ display: 'block' }}
                        />
                        <div className='dropzone' id='kt_ecommerce_add_product_media'>
                          {files?.length === 0 && (
                            <div className='dz-message needsclick'>
                              <i className='ki-duotone ki-file-up text-primary fs-3x'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              <div className='ms-4'>
                                <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                  Drop files here or click to upload.
                                </h3>
                                <span className='fs-7 fw-semibold text-gray-400'>Upload up to 10 files</span>
                              </div>
                            </div>
                          )}
                          {files?.length > 0 && (
                            <div className='row'>
                              {files?.map((file, index) => (
                                <div className='col-2' key={`file-${index}`}>
                                  <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                    <div className='ratio ratio-1x1 w-100'>
                                      <img src={file} className='rounded object-fit-cover' />
                                    </div>
                                    <button
                                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                      data-kt-image-input-action='change'
                                      data-bs-toggle='tooltip'
                                      title='Change avatar'
                                      onClick={() => {
                                        const copyFiles = [...files]
                                        setFiles(copyFiles.filter((_, i) => i !== index))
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
                  <div className='col-6'>
                    <label className='form-label'>File Upload</label>
                    <div className='card-body pt-0'>
                      <div className='fv-row mb-2 position-relative'>
                        <input
                          {...getInputProps()}
                          className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                          style={{ display: 'block' }}
                        />
                        <div className='dropzone' id='kt_ecommerce_add_product_media'>
                          {files?.length === 0 && (
                            <div className='dz-message needsclick'>
                              <i className='ki-duotone ki-file-up text-primary fs-3x'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              <div className='ms-4'>
                                <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                  Drop files here or click to upload.
                                </h3>
                                <span className='fs-7 fw-semibold text-gray-400'>Upload up to 10 files</span>
                              </div>
                            </div>
                          )}
                          {files?.length > 0 && (
                            <div className='row'>
                              {files?.map((file, index) => (
                                <div className='col-2' key={`file-${index}`}>
                                  <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                    <div className='ratio ratio-1x1 w-100'>
                                      <img src={file} className='rounded object-fit-cover' />
                                    </div>
                                    <button
                                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                      data-kt-image-input-action='change'
                                      data-bs-toggle='tooltip'
                                      title='Change avatar'
                                      onClick={() => {
                                        const copyFiles = [...files]
                                        setFiles(copyFiles.filter((_, i) => i !== index))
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
                  <div className='col-6 mb-10'>
                    <label className='form-label'>Tags</label>
                    <DropdownSelect
                    options={tags}
                    isCreatable
                    isMulti
                    onCreateOption={(inputValue) => {
                      setTags((prevs) => [...prevs, {label: inputValue, value: inputValue}])
                      setFieldValue('tags', [
                        ...values.tags,
                        {label: inputValue, value: inputValue},
                      ])
                    }}
                    onChange={(newValue) => setFieldValue('tags', newValue)}
                    onBlur={handleBlur('tags')}
                    value={values.tags}
                    placeholder='Select Tags'
                  />
                  {touched.tags && errors?.tags && (
                    <span className='text-danger mt-2'>{errors?.tags?.toString()}</span>
                  )}
                  </div>
                </div>
              </div>
            </div>
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/sales-marketing/cms/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary' type="submit">Save Changes</button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export { CmsForm }
