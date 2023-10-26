import {isNotEmpty, KTCard, KTIcon, KTSVG, QUERIES} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useCallback, useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {
  createRawMaterial,
  getRawMaterialById,
  getRawMaterials,
  getRawMaterialUnitById,
  getRawMaterialUnits,
  updateRawMaterial,
} from '../../core/_requests'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {useDropzone} from 'react-dropzone'
import {useAuth} from '@/app/modules/auth'
import {getUserByToken} from '@/app/modules/auth/core/_requests'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {initialFilter as InitialFilterRawMaterial} from '../../core/_models'
import {initialFilter as initialFilterCategory} from '@/app/modules/raw-material-category/core/_models'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {
  getRawMaterialCategories,
  getRawMaterialCategoryById,
} from '@/app/modules/raw-material-category/core/_request'
import {mediaUpload} from '@/app/core/media/_requests'

const rawMaterialScheme = Yup.object().shape({
  category_id: Yup.string().required('Category tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  small_unit_id: Yup.string().required('Small Unit tidak boleh kosong'),
  large_unit_id: Yup.string().required('Large Unit tidak boleh kosong'),
  conversion: Yup.string().required('Conversion tidak boleh kosong'),
  weight: Yup.string().required('Weight tidak boleh kosong'),
})

const contractEmployeeInitialValue = {
  category_id: '',
  sku: '',
  barcode: '',
  name: '',
  small_unit_id: '',
  large_unit_id: '',
  conversion: 0,
  weight: '',
  image_thumbnail: '',
  description: '',
  order_number: 1,
  status_raw_material: 'non-active',
}

const RawMaterialForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])
  const {currentUser, token} = useAuth()
  const [categoryName, setCategoryName] = useState('')
  const [smallUnitName, setSmallUnitName] = useState('')
  const [largeUnitName, setLargeUnitName] = useState('')

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.CONTRACT_EMPLOYEE_LIST}-employee-${id}`,
    () => {
      return getRawMaterialById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadCategory = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCategory
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
      const data = await getRawMaterialCategories(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const fetchCategoryName = async (category_id) => {
    if (category_id) {
      try {
        const response = await getRawMaterialCategoryById(category_id)
        const category = response.response?.data
        if (category) {
          setCategoryName(category.name || '')
        }
      } catch (error) {
        console.error(error)
      }
    } else {
      setCategoryName('')
    }
  }

  const loadUnit = async (inputValue: any) => {
    try {
      const requestBody = InitialFilterRawMaterial
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
      const data = await getRawMaterialUnits(requestBody)

      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const fetchSmallUnitName = async (small_unit_id) => {
    if (small_unit_id) {
      try {
        const response = await getRawMaterialUnitById(small_unit_id)
        const small_unit = response.response?.data
        if (small_unit) {
          setSmallUnitName(small_unit.name || '')
        }
      } catch (error) {
        console.error(error)
      }
    } else {
      setSmallUnitName('')
    }
  }

  const fetchLargeUnitName = async (large_unit_id) => {
    if (large_unit_id) {
      try {
        const response = await getRawMaterialUnitById(large_unit_id)
        const large_unit = response.response?.data
        if (large_unit) {
          setLargeUnitName(large_unit.name || '')
        }
      } catch (error) {
        console.error(error)
      }
    } else {
      setLargeUnitName('')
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

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: rawMaterialScheme,
    initialValues: contractEmployeeInitialValue,
    onSubmit: async (values) => {
      if (selectedFile) {
        try {
          const preview = selectedFile.file
          const data = await mediaUpload(preview)
          values.image_thumbnail = data.data.url!
        } catch (error) {
          console.log(error)
        }
      }
      if (!id) {
        createRawMaterial(values)
          .then((data) => {
            navigate('/master-data/raw-material/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateRawMaterial(id, values)
        .then((data) => {
          navigate('/master-data/raw-material/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        category_id: data?.category_id || '',
        sku: data?.sku || '',
        barcode: data?.barcode || '',
        name: data?.name || '',
        small_unit_id: data?.small_unit_id || '',
        large_unit_id: data?.large_unit_id || '',
        conversion: data?.conversion || 0,
        weight: data?.weight?.toString() || '',
        image_thumbnail: data?.image_thumbnail || '',
        description: data?.description || '',
        order_number: data?.order_number || 1,
        status_raw_material: data?.status_raw_material || 'non-active',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  // Update the category name when category_id changes
  useEffect(() => {
    fetchCategoryName(values.category_id)
    fetchSmallUnitName(values.small_unit_id)
    fetchLargeUnitName(values.large_unit_id)
  }, [values])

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
                <div className='card-title text-center'>
                  <h2>Image Thumbnail</h2>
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
                    {(selectedFile || values.image_thumbnail) && (
                      <div>
                        <img
                          src={selectedFile?.preview ?? values.image_thumbnail}
                          alt='Preview'
                          className=' w-150px h-150px'
                        />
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
                        accept='.png, .jpg, .jpeg'
                        onChange={handleFileChange}
                      />
                      <input type='hidden' name='avatar_remove' />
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
                {!isReadOnly && (
                  <div className='text-muted fs-7'>
                    Set the thumbnail image. Only *.png, *.jpg and *.jpeg image files are accepted
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='d-flex w-100 justify-content-between align-items-center'>
                  <div className='card-title'>
                    <h2>General</h2>
                  </div>
                  <div className='d-flex my-0'>
                    <a
                      href='/master-data/raw-material/list'
                      className='btn btn-active-icon-primary btn-active-text-primary'
                    >
                      <span className='svg-icon svg-icon-1'>
                        <KTSVG
                          path='/media/icons/duotune/arrows/arr002.svg'
                          className='svg-icon-muted svg-icon-1hx me-3'
                        />
                      </span>
                      Back
                    </a>
                  </div>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Name</label>
                    <InputGroup
                      type='text'
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Category</label>
                    <DropdownAsyncSelect
                      loadOptions={loadCategory}
                      placeholder='Select Category'
                      isValid={!Boolean(errors?.category_id)}
                      errorMessage={errors?.category_id}
                      isDisabled={isReadOnly}
                      value={
                        values.category_id ? {label: categoryName, value: values.category_id} : null
                      }
                      onChange={(e: any) => setValues({...values, category_id: e.value})}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='form-label'>SKU</label>
                    <InputGroup
                      type='text'
                      value={values.sku}
                      onChange={handleChange('sku')}
                      onBlur={handleBlur('sku')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='form-label'>Barcode</label>
                    <InputGroup
                      type='text'
                      value={values.barcode}
                      onChange={handleChange('barcode')}
                      onBlur={handleBlur('barcode')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Weight</label>
                    <InputGroup
                      type='text'
                      isValid={!Boolean(errors?.weight)}
                      errorMessage={errors?.weight}
                      value={values.weight}
                      onChange={handleChange('weight')}
                      onBlur={handleBlur('weight')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Unit Small</label>
                    <DropdownAsyncSelect
                      loadOptions={loadUnit}
                      placeholder='Select Category'
                      isValid={!Boolean(errors?.small_unit_id)}
                      errorMessage={errors?.small_unit_id}
                      isDisabled={isReadOnly}
                      value={
                        values.small_unit_id
                          ? {label: smallUnitName, value: values.small_unit_id}
                          : null
                      }
                      onChange={(e: any) => setValues({...values, small_unit_id: e.value})}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Conversion</label>
                    <InputGroup
                      type='number'
                      isValid={!Boolean(errors?.conversion)}
                      errorMessage={errors?.conversion}
                      value={values.conversion}
                      onChange={handleChange('conversion')}
                      onBlur={handleBlur('conversion')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Unit Large</label>
                    <DropdownAsyncSelect
                      loadOptions={loadUnit}
                      placeholder='Select Category'
                      isValid={!Boolean(errors?.large_unit_id)}
                      errorMessage={errors?.large_unit_id}
                      isDisabled={isReadOnly}
                      value={
                        values.large_unit_id
                          ? {label: largeUnitName, value: values.large_unit_id}
                          : null
                      }
                      onChange={(e: any) => setValues({...values, large_unit_id: e.value})}
                    />
                  </div>
                  <div className='col-md-12 mb-10'>
                    <label className='form-label'>Description</label>
                    <InputTextAreaGroup
                      value={values.description}
                      onChange={handleChange('description')}
                      onBlur={handleBlur('description')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/master-data/raw-material/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary'>Save Changes</button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export {RawMaterialForm}
