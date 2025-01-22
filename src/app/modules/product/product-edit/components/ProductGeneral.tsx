import { BRAND_ID, KTIcon, validateImage1250_169 } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { CreatableDropdownSelect } from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { OptionType } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { mediaUpload } from '@/app/core/media/_requests'
import { useAuth } from '@/app/modules/auth'
import { isAxiosError } from 'axios'
import clsx from 'clsx'
import { useFormik } from 'formik'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { useDropzone } from 'react-dropzone'
import ReactQuill from 'react-quill'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import {
    addProductToCollection,
    createProduct,
    getProductLastSkuNumber,
    removeProductFromCollection,
    updateProduct,
} from '../../core/_requests'
import { useProductForm } from '../core/ProductFormProvider'
import { ProductCategory } from './ProductCategory'
import { ProductCollection } from './ProductCollection'

const productScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  tags: Yup.array().nullable().default([]),
  description: Yup.string().nullable().default(''),
  image_thumbnail_url: Yup.string().nullable().default(''),
  // images_url: Yup.array().of(Yup.string()).nullable().default([]),
  code_product: Yup.string().required('Kode produk tidak boleh kosong'),
  // coa: Yup.object()
  //   .shape({
  //     label: Yup.string(),
  //     value: Yup.string(),
  //   })
  //   .required('Chart of Account tidak boleh kosong'),
  category: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Kategori tidak boleh kosong'),
})

type ProductInitialValue = {
  name: string
  code_product: string
  description: string
  tags: any[]
  coa: any
  category: any
  image_thumb_nail_url: string
  images_url: string[]
}

const productInitialValue: ProductInitialValue = {
  name: '',
  code_product: '',
  description: '',
  tags: [],
  category: null,
  image_thumb_nail_url: '',
  images_url: [],
  coa: null,
}

const ProductGeneral = () => {
  const [selectedFile, setSelectedFile] = useState<any>()
  const [tags, setTags] = useState<OptionType[]>([])
  const [coa, setCoa] = useState<any>([])

  const {currentUser} = useAuth()
  const {id} = useParams()
  const {data, refetch, file, uploadLoading, setUploadLoading, setFileUrl, isReadOnly} =
    useDetailResponse()
  const navigate = useNavigate()
  const {
    generatedVariants,
    collections,
    generalFormValue,
    updateGeneralFormValid,
    updateGeneralFormValue,
    checkCollections,
    updateCollections,
  } = useProductForm()

  const {
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setFieldError,
    setValues,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: productScheme,
    initialValues: generalFormValue || productInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values) => {
      const body = {
        brand_partnership_id: '',
        category_id: values?.category?.value,
        code_product: values?.code_product,
        name: values?.name,
        image_thumbnail_url: values?.image_thumbnail_url,
        images_url: values?.images_url,
        tags: values?.tags?.map((x) => x.value),
        description: values?.description,
        coa_id: values?.coa?.value,
        collections: collections?.map((x) => x.value),
        product_variant: values?.variant ? values?.variant : [],
      }

      if (id) {
        const {toAdd, toRemove} = checkCollections(data?.collection || [])
        if (toAdd && toAdd?.length) {
          // mapping add collection
          const body = {
            data: toAdd.map((x) => ({
              collection_id: x,
              product_id: [id],
            })),
          }

          await addProductToCollection(body)
        }

        if (toRemove && toRemove?.length) {
          // mapping remove collection
          await removeProductFromCollection({id: toRemove})
        }

        updateProduct(id, body)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              toast.success('Product berhasil diubah')
              navigate('/master-data/product/list')
              return
            }

            toast.error(data?.response?.message_en || '')
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              console.error(err)
              toast.error(err?.response?.data?.response?.message_en)
            }
          })
        return
      }

      if (isGeneratedVariantsValid()) {
        // const productVariants = generatedVariants.map((variant) => {
        //   const obj = {
        //     sku: variant?.sku,
        //     barcode: variant?.barcode,
        //     combination: variant?.result?.map((comb) => ({
        //       type: comb.type,
        //       variant: comb.value,
        //     })),
        //     weight: 0,
        //     length: 0,
        //     width: 0,
        //     height: 0,
        //   }

        //   return obj
        // })

        // GET LAST SKU NUMBER
        const lastSku = await getProductLastSkuNumber()
        const currentSku = lastSku?.response?.data?.barcode_number
          ? lastSku?.response?.data?.barcode_number + 1
          : 0
        const currentBarcode = lastSku?.response?.data?.barcode_number
          ? lastSku?.response?.data?.barcode_number + 1
          : 0

        const productVariants = [
          {
            barcode: `BARCODE-${currentBarcode}`,
            combination: [
              {
                type: 'Type',
                variant: '-',
              },
            ],
            height: 0,
            length: 0,
            sku: `SKU-${currentSku}`,
            weight: 0,
            width: 0,
          },
        ]

        body.product_variant = productVariants as any
      }

      createProduct(body)
        .then((data) => {
          if (data?.response === RESP.MSG_SUCCESS_CAPITALIZE) {
            toast.success('Product berhasil dibuat')
            navigate('/master-data/product/list')
            return
          }

          toast.error(data?.response?.message_en || '')
        })
        .catch((err) => {
          if (isAxiosError(err)) {
            console.error(err)
            toast.error(err?.response?.data?.response?.message_en)
          }
        })
    },
  })

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (currentUser) {
      fetchCoaBrands(1)
    }
  }, [currentUser])

  useEffect(() => {
    if (id && data) {
      setValues({
        name: data?.name || '',
        code_product: data?.code_product || '',
        category: {label: data?.category?.name, value: data?.category?.id},
        description: data?.description || '',
        coa: {label: data?.coa?.account_name, value: data?.coa?.id},
        tags: data?.tags?.map((x) => ({label: x, value: x})) || [],
        image_thumbnail_url: data?.image_thumbnail_url,
        images_url: data?.images_url,
        variant: data?.variant,
      })
      updateCollections(data?.collection?.map((x) => ({value: x.id, label: x.name})) as any[])
    }
  }, [id, data])

  useEffect(() => {
    if (file) {
      // setFieldValue('image_thumb_nail_url', file)
      handleUploadFile(file)
    }
  }, [file])

  useEffect(() => {
    updateGeneralFormValid(isValid)
    updateGeneralFormValue(values)
  }, [values, isValid])

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      let isSizeValid = true
      acceptedFiles?.forEach((file) => {
        if (file.size > 1000000) {
          isSizeValid = false
        }
      })
      if (isSizeValid) {
        processFile(acceptedFiles)
        return
      }

      toast.error('Ukuran file yang diperbolehkan adalah 1 Mb')
    }
  }, [])

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (
      file &&
      (await validateImage1250_169({
        file,
        onError: (msg) => {
          // toast.error(msg)
          setFieldError('image_thumbnail_url', msg)
        },
      }))
    ) {
      handleUploadFile(file)
    }
  }

  const handleUploadFile = async (file: any) => {
    if (file) {
      if (file.size > 1000000) {
        toast.error('Ukuran file yang diperbolehkan adalah 1 Mb')
        return
      }
      try {
        setUploadLoading(true)
        const res = await mediaUpload(file)

        if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          setSelectedFile({...selectedFile, preview: res?.data?.url})
          setFieldValue('image_thumbnail_url', res?.data?.url)
          setFileUrl(res?.data?.url)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setUploadLoading(false)
      }
    } else {
      setSelectedFile(null)
    }
  }

  const {getInputProps} = useDropzone({onDrop})

  const imageRef = useRef<any>([])
  imageRef.current = values.images_url

  const processFile = useCallback(
    async (acceptedFiles) => {
      setUploadLoading(true)
      const arrFiles: any = await Promise.all(
        acceptedFiles.map(async (file) => {
          try {
            const res = await mediaUpload(file)
            if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
              return res?.data?.url
            }

            return ''
          } catch (error) {
            return ''
          }
        })
      )
      setFieldValue('images_url', [...imageRef.current, ...arrFiles])
      setUploadLoading(false)
    },
    [values]
  )

  const fetchCoaBrands = (limit = 1) => {
    const body: typeof initialFilterCOA = {
      ...initialFilterCOA,
      filter: {
        ...initialFilterCOA.filter,
        set_brand_id: true,
        brand_id: currentUser?.detail_data?.brand?.guid || BRAND_ID,
      },
      limit,
    }

    getCoaDropdown(body).then((res) => {
      if (res?.response?.code === RESP.SUCCESS) {
        if ((res?.response?.data || []).length < (res?.response?.total_data || 0)) {
          fetchCoaBrands(res?.response?.total_data)
          return
        }

        setCoa(res?.response?.data?.map((x) => ({label: x.account_name?.en, value: x.id})))
      }
    })
  }

  const isGeneratedVariantsValid = useCallback(() => {
    if (!generatedVariants) {
      /**
       * if generated variant is undefined, it will send empty array when create
       */
      return true
    }

    let isValid = true
    generatedVariants?.forEach((combination) => {
      if (!combination?.sku) {
        isValid = false
      }
      if (!combination?.barcode) {
        isValid = false
      }
      if (!combination?.result?.length) {
        isValid = false
      }
    })

    return isValid
  }, [generatedVariants])

  return (
    <>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        {!id && (
          <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
            <div className='card card-flush shadow-wit-2 pb-4 pt-0'>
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
                    className='image-input-wrapper w-150px h-150px position-relative'
                    style={{
                      backgroundImage: `url(${values?.image_thumbnail_url})`,
                    }}
                  >
                    {uploadLoading && (
                      <div className='position-absolute w-100 h-100 d-flex flex-row justify-content-center align-items-center'>
                        <div className='spinner-border'>
                          <span className='sr-only'>Loading...</span>
                        </div>
                      </div>
                    )}
                    {/* {selectedFile && (
                      <img src={selectedFile?.preview} alt='Preview' className='w-150px h-150px' />
                    )} */}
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
                      onChange={handleFileChange}
                    />
                    <input type='hidden' name='avatar_remove' />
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
                <div
                  className={clsx('fs-7', {
                    'text-danger fw-bold': !!errors.image_thumbnail_url,
                    'text-muted': !errors.image_thumbnail_url,
                  })}
                >
                  file type .jpg .png with min:250KB max:1MB and ration 16:9
                </div>
              </div>
            </div>
          </div>
        )}
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card shadow-wit-2 card-flush'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>General</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='mb-10 col-12 col-lg-6'>
                  <InputGroup
                    label='Name'
                    placeholder='Product name'
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    value={values.name}
                    isValid={!Boolean(errors.name)}
                    errorMessage={touched?.name ? (errors.name as string) : ''}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='mb-10 col-12 col-lg-6'>
                  <InputGroup
                    label='Code'
                    placeholder='Product code'
                    onChange={handleChange('code_product')}
                    onBlur={handleBlur('code_product')}
                    value={values.code_product}
                    isValid={!Boolean(errors.code_product)}
                    errorMessage={touched?.code_product ? (errors.code_product as string) : ''}
                    readOnly={isReadOnly}
                  />
                </div>
                <ProductCategory
                  currentValue={values.category}
                  onValueChange={(newValue) => {
                    console.log(newValue)
                    setFieldValue('category', newValue)
                    setValues({
                      ...values,
                      category: newValue,
                    })
                  }}
                  onBlur={handleBlur('category')}
                  errorMessage={touched?.category ? errors?.category?.toString() : ''}
                  isValid={!Boolean(errors.category)}
                  readOnly={isReadOnly}
                />
                <ProductCollection />
              </div>
              <div className='row'>
                <div className='col-6 mb-10'>
                  <label className='form-label'>Tags</label>
                  <CreatableDropdownSelect
                    options={tags}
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
                    placeholder='Select/create tags'
                    isDisabled={isReadOnly}
                  />
                  {touched.tags && errors?.tags && (
                    <span className='text-danger mt-2'>{errors?.tags?.toString()}</span>
                  )}
                </div>
                <div className='col-6 mb-10'>
                  <label className='form-label required'>Chart of Account</label>
                  <DropdownSelect
                    options={coa}
                    onChange={(newValue) => setFieldValue('coa', newValue)}
                    onBlur={handleBlur('coa')}
                    value={values.coa}
                    placeholder='Select chart of account'
                    isDisabled={isReadOnly}
                  />
                  {/* {touched.tags && errors?.tags && (
                    <span className='text-danger mt-2'>{errors?.tags?.toString()}</span>
                  )} */}
                </div>
              </div>
              <div className='row'>
                <div className='col-12'>
                  <label className='form-label'>Description</label>
                  <ReactQuill
                    theme='snow'
                    value={values.description}
                    onChange={handleChange('description')}
                    readOnly={isReadOnly}
                    // onBlur={handleBlur('description')}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='card card-flush shadow-wit-2 py-4 mt-5'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Media</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='fv-row mb-2 position-relative'>
                <input
                  {...getInputProps()}
                  className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                  style={{display: 'block'}}
                  disabled={isReadOnly}
                />
                <div className='dropzone' id='kt_ecommerce_add_product_media'>
                  {values?.images_url?.length === 0 && (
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
                  {values?.images_url?.length > 0 && (
                    <div className='row'>
                      {values?.images_url?.map((file, index) => (
                        <div className='col-2' key={`file-${index}`}>
                          <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100'>
                            <a href={file} target='_blank'>
                              <div className='ratio ratio-1x1 w-100'>
                                <img src={file} className='rounded object-fit-cover' />
                              </div>
                            </a>
                            {!isReadOnly && (
                              <button
                                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                data-kt-image-input-action='change'
                                data-bs-toggle='tooltip'
                                title='Change avatar'
                                type='button'
                                onClick={() => {
                                  const copyFiles = [...values.images_url]
                                  setFieldValue(
                                    'images_url',
                                    copyFiles.filter((_, i) => i !== index)
                                  )
                                }}
                              >
                                <KTIcon iconName='abstract-11' />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      {uploadLoading && (
                        <div className='col-2'>
                          <div className='ratio ratio-1x1 w-100'>
                            <div className='d-flex flex-row justify-content-center align-items-center'>
                              <Spinner size='sm' color='dark' animation='border' />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className='text-muted fs-7'>Set the product media gallery.</div>
            </div>
          </div>
          <div className='d-flex justify-content-end mt-5'>
            <Link to='/master-data/product/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <button
                className='btn btn-primary'
                disabled={!isValid || !isGeneratedVariantsValid() || !values.coa}
                type='submit'
              >
                Save Changes
              </button>
            )}
          </div>
        </div>
      </form>
    </>
  )
}

export { ProductGeneral }

