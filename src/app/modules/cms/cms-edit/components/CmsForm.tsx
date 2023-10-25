import { isNotEmpty, KTCard, KTIcon, KTSVG, QUERIES, toAbsoluteUrl } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useCallback, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createCms, getCmsById, updateCms } from '../../core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { useDropzone } from 'react-dropzone'
import { mediaUpload } from '@/app/core/media/_requests'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { createMasterData, getMasterDataDropdown } from '@/app/core/master-data/_requests'
import ReactQuill from 'react-quill'

const cmsScheme = Yup.object().shape({
  // tags: Yup.array().min(1, 'Tag tidak boleh kosong'),
  content: Yup.string().nullable().default(''),
  title: Yup.string().required('Title produk tidak boleh kosong'),
  status_post: Yup.string().required('Status post produk tidak boleh kosong'),
  // category: Yup.object()
  //   .shape({
  //     label: Yup.string(),
  //     value: Yup.string(),
  //   })
  //   .required('Kategori tidak boleh kosong')
  // category: Yup.array().min(1, 'Category tidak boleh kosong')
})

type CmsInitialValue = {
  platform_type: string
  category: any
  title: string
  content: string
  status_post: string
  tags: any[]
  thumbnail_image: any[]
  file_upload: any[],
  url_vidio?: string,
}

const cmsInitialValue: CmsInitialValue = {
  platform_type: 'mobile-app', // ENUM {all, web-app, mobile-app}
  category: null,
  title: '',
  content: '',
  status_post: '', // ENUM {draft, published}
  thumbnail_image: [],
  tags: [], // GUID(s) of masterdata_value, category : CMS Tags
  file_upload: [
  ],
  url_vidio: '',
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
  const [thumbnailPreviewImages, setThumbnailPreviewImages] = useState<any>([])
  const [thumbnailImages, setThumbnailImages] = useState<any>([])
  const [fileUploads, setFileUploads] = useState([])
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
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values) => {

      if (thumbnailImages) {
        let datas = [''];

        // Use for await...of to iterate over the response body
        for await (const file of thumbnailImages) {
          const preview = file;
          let data = await mediaUpload(preview);
          const item = data.data.url!;
          const newDatas = [...datas, item];
          datas = newDatas;
        }

        values.thumbnail_image = [...values.thumbnail_image, ...datas.filter((item) => item !== '')];

      }

      if (fileUploads) {
        let datas = [{
          url: "",
          file_name: "",
          file_extension: ""
        }];
        datas = [];
        // Use for await...of to iterate over the response body
        for await (const file of fileUploads) {
          const preview = file as File;
          let data = await mediaUpload(preview);
          const item = data.data.url!;
          const newItem = {
            url: item,
            file_name: preview.name.replaceAll('.' + preview.name.split('.').pop() ?? '', ''),
            file_extension: preview.name.split('.').pop() ?? ''
          };

          const newDatas = [...datas, newItem];
          datas = newDatas;
        }

        values.file_upload = [...values.file_upload, ...datas];

      }

      if (values.url_vidio) {
        values.file_upload = [{
          url: values.url_vidio,
          file_name: 'Video Title',
          file_extension: 'mp4'
        }]
      }

      if (values.category) {
        values.category = values.category.map((item) => (
          item.value
        ))
      }

      if (values.tags) {
        values.tags = values.tags.map((item, index) => (
          item.value
        ))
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
        category: data?.category_data?.map((x) => ({ label: x.category, value: x.guid })) || [],
        title: data?.title || '',
        content: data?.content || '',
        status_post: data?.status_post || 'published',
        thumbnail_image: data?.thumbnail_image || [],
        tags: data?.tags_data?.map((x) => ({ label: x.category, value: x.guid })) || [], // GUID(s) of masterdata_value, category : CMS Tags
        file_upload: data?.file_upload || [],
        url_vidio: data?.file_upload?.length! > 0 ? data?.file_upload![0]?.url : ''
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

  const onDropFile = useCallback((acceptedFiles) => {
    processFileUpload(acceptedFiles)
  }, [])

  const { getInputProps } = useDropzone({
    onDrop, accept: {
      'image/png': ['.png'],
      'image/jpg': ['.jpg', '.jpeg'],
    },
  })

  const { getInputProps: getInputFileProps } = useDropzone({
    onDrop: onDropFile, accept: {
      'application/pdf': ['.pdf'],
      'application/xlsx': ['.xlsx'],
      'application/mp4': ['.mp4'],
    },
  })

  const processFile = async (acceptedFiles: File[]) => {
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

  const processFileUpload = async (acceptedFiles) => {
    // const arrFiles: any = await Promise.all(
    //   acceptedFiles.map((file) => {
    //     return new Promise((resolve) => {
    //       const reader = new FileReader()

    //       reader.onabort = () => console.log('file reading was aborted')
    //       reader.onerror = () => console.log('file reading has failed')
    //       reader.onload = () => {
    //         const binaryStr = reader.result
    //         resolve(binaryStr)
    //       }
    //       reader.readAsDataURL(file)
    //     })
    //   })
    // )
    setFileUploads(acceptedFiles)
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
                      // isValid={!Boolean(errors?.category)}
                      // errorMessage={touched?.category ? errors?.category?.toString() : ''}
                      isMulti
                      isDisabled={isReadOnly}
                      onBlur={handleBlur('category')}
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
                      readOnly={isReadOnly}
                    // onBlur={handleBlur('content')}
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
                          {(thumbnailPreviewImages?.length === 0 && values.thumbnail_image.length === 0) && (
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
                          {(thumbnailPreviewImages?.length > 0 || values.thumbnail_image.length > 0) && (
                            <div className='row'>
                              {thumbnailPreviewImages?.map((file, index) => (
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
                                      type='button'
                                      onClick={() => {
                                        const copyFiles = [...thumbnailImages]
                                        const copyPreviewFiles = [...thumbnailPreviewImages]
                                        setThumbnailPreviewImages(copyPreviewFiles.filter((_, i) => i !== index))
                                        setThumbnailImages(copyFiles.filter((_, i) => i !== index))
                                      }}
                                    >
                                      <KTIcon iconName='abstract-11' />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {values.thumbnail_image?.map((file, index) => (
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
                                      type='button'
                                      onClick={() => {
                                        const copyFiles = [...values.thumbnail_image]
                                        setValues({ ...values, thumbnail_image: copyFiles.filter((_, i) => i !== index) })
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
                      <div className='text-muted fs-7'>Set the thumbnail media gallery.</div>
                    </div>
                  </div>
                  <div className='col-6'>
                    <div className='row d-flex align-items-center'>
                      <div className='col-12 mb-2'>
                        <InputGroup
                          label='URL Video'
                          isValid={!Boolean(errors?.url_vidio)}
                          errorMessage={errors?.url_vidio}
                          value={values.url_vidio}
                          onChange={handleChange('url_vidio')}
                          onBlur={handleBlur('url_vidio')}
                          readOnly={isReadOnly}
                          required={false}
                        />
                        {/* <label className='form-label'>File Upload</label>
                    <div className='card-body pt-0'>
                      <div className='fv-row mb-2 position-relative'>
                        <input
                          {...getInputFileProps()}
                          className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                          style={{ display: 'block' }}
                        />
                        <div className='dropzone' id='kt_ecommerce_add_product_media'>
                          {fileUploads?.length === 0 && values.file_upload?.length === 0 && (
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
                          {(fileUploads?.length > 0 || values.file_upload?.length > 0) && (
                            <div className='row'>
                              {fileUploads?.map((file, index) => (
                                <div className='col-2' key={`file-${index}`}>
                                  <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                    <div className='ratio ratio-1x1 w-100'>
                                      <KTIcon iconName={'file'} className='fs-5x' />
                                    </div>
                                    <button
                                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                      data-kt-image-input-action='change'
                                      data-bs-toggle='tooltip'
                                      title='Change avatar'
                                      type='button'
                                      onClick={() => {
                                        const copyFiles = [...fileUploads]
                                        setFileUploads(copyFiles.filter((_, i) => i !== index))
                                      }}
                                    >
                                      <KTIcon iconName='abstract-11' />
                                    </button>
                                  </div>
                                </div>
                              ))}
                               {values.file_upload?.map((file, index) => (
                                    <div className='col-2' key={`file-${index}`}>
                                      <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                        <div className='ratio ratio-1x1 w-100'>
                                          <KTIcon iconName={'file'} className='fs-5x' />
                                        </div>
                                        <button
                                          className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                          data-kt-image-input-action='change'
                                          data-bs-toggle='tooltip'
                                          title='Change avatar'
                                          type='button'
                                          onClick={() => {
                                            const copyFiles = [...values.file_upload]
                                            setValues({ ...values, file_upload: copyFiles.filter((_, i) => i !== index) })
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
                      <div className='text-muted fs-7'>Set the file upload.</div>
                    </div> */}
                      </div>
                      <div className='col-12'>
                        <label className='form-label'>Tags</label>
                        <DropdownSelect
                          options={tags}
                          isCreatable
                          isMulti
                          onCreateOption={(inputValue) => {
                            const body = {
                              parent_id: '',
                              category: "CMS Tags",
                              value: inputValue
                            };
                            createMasterData(body).then(async () => {
                              const newData = await loadTags();
                              const guid = newData?.find((item) =>
                                item.label === inputValue)?.value;

                              setFieldValue('tags', [
                                ...values.tags,
                                { label: inputValue, value: guid },
                              ])

                            });

                          }}
                          onChange={(newValue) => setFieldValue('tags', newValue)}
                          onBlur={handleBlur('tags')}
                          value={values.tags}
                          isDisabled={isReadOnly}
                          placeholder='Select Tags'
                        />
                        {touched.tags && errors?.tags && (
                          <span className='text-danger mt-2'>{errors?.tags?.toString()}</span>
                        )}
                      </div>
                    </div>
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
                <button
                  className='btn btn-primary'
                  type="submit">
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

export { CmsForm }
