import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { mediaUpload } from '@/app/core/media/_requests'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import ReactQuill from 'react-quill'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import {
    createProductCollection,
    getProductCollectionById,
    updateProductCollection,
} from '../../core/_requests'

const collectionScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  code_collection: Yup.string().required('Kode tidak boleh kosong'),
  image_thumbnail_url: Yup.string().nullable().default(''),
  description: Yup.string().nullable().default(''),
})

const collectionInitialValue = {
  name: '',
  code_collection: '',
  image_thumbnail_url: '',
  description: '',
}

const ProductCollectionForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.PRODUCT_CATEGORY_LIST}-category-${id}`,
    () => {
      return getProductCollectionById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      if (!id) {
        createProductCollection(values)
          .then((data) => {
            toast.success('Collection berhasil dibuat')
            navigate('/master-data/product/collection/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateProductCollection(id, values)
        .then((data) => {
          toast.success('Collection berhasil diubah')
          navigate('/master-data/product/collection/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        name: data?.name || '',
        code_collection: data?.code_collection || '',
        image_thumbnail_url: data?.image_thumbnail_url || '',
        description: data?.description || '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  const handleFileChange = async (event) => {
    const file = event.target.files[0]
    if (file) {
      try {
        setUploadLoading(true)
        const res = await mediaUpload(file)

        if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          // setSelectedFile({...selectedFile, preview: res?.data?.url})
          setFieldValue('image_thumbnail_url', res?.data?.url)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setUploadLoading(false)
      }
    } else {
      // setSelectedFile(null)
    }
  }

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Thumbnail</h2>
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
              <div
                className='image-input-wrapper w-150px h-150px'
                style={{
                  backgroundImage: `url(${values.image_thumbnail_url})`,
                }}
              >
                {uploadLoading && (
                  <div className='position-absolute w-100 h-100 d-flex flex-row justify-content-center align-items-center'>
                    <div className='spinner-border'>
                      <span className='sr-only'>Loading...</span>
                    </div>
                  </div>
                )}
              </div>
              {!isReadOnly && (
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
              )}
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
              Set the thumbnail image, only *.png, *.jpg and *.jpeg image files are accepted
            </div>
          </div>
        </div>
      </div>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Name'
                  isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                  errorMessage={errors?.name}
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Code'
                  isValid={!(Boolean(errors?.code_collection) && Boolean(touched.code_collection))}
                  errorMessage={errors?.code_collection}
                  value={values.code_collection}
                  onChange={handleChange('code_collection')}
                  onBlur={handleBlur('code_collection')}
                  disabled={isReadOnly}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12'>
                <label className='required form-label'>Description</label>
                <ReactQuill
                  theme='snow'
                  value={values.description}
                  onChange={handleChange('description')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-end'>
          <Link to='/master-data/product/collection/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!isReadOnly && (
            <button className='btn btn-primary' disabled={uploadLoading}>
              Save Changes
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export { ProductCollectionForm }

