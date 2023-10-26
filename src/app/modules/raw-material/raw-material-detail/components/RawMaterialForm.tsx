import {isNotEmpty, KTSVG} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useCallback, useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {
  createRawMaterial,
  createRawMaterialUnit,
  getRawMaterialById,
  getRawMaterialUnitById,
  getRawMaterialUnits,
  updateRawMaterial,
} from '../../core/_requests'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {useAuth} from '@/app/modules/auth'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {
  createRawMaterialCategory,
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
  const [categoryLabel, setCategoryLabel] = useState('')
  const [smallUnitLabel, setSmallUnitLabel] = useState('')
  const [largeUnitLabel, setLargeUnitLabel] = useState('')
  const [categoryOptions, setCategoryOptions] = useState<any>([])
  const [unitOptions, setUnitOptions] = useState<any>([])
  const [newCategory, setNewCategory] = useState<{value: string; label: string} | null>(null)
  const [newSmallUnit, setNewSmallUnit] = useState<{value: string; label: string} | null>(null)
  const [newLargeUnit, setNewLargeUnit] = useState<{value: string; label: string} | null>(null)
  const [selectedFile, setSelectedFile] = useState<any>()
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `raw-material-detail-${id}`,
    () => {
      return getRawMaterialById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const fetchCategories = async () => {
    try {
      const response = await getRawMaterialCategories({
        filter: {
          set_code_category: false,
          code_category: '',
          set_name: false,
          name: '',
          set_description: true,
          description: '',
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'DESC',
      })
      const options = response.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      setCategoryOptions(options)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchUnits = async () => {
    try {
      const response = await getRawMaterialUnits({
        filter: {
          set_name: false,
          name: '',
        },
        limit: 10,
        page: 1,
        order: 'name',
        sort: 'ASC',
      })
      const options = response.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      setUnitOptions(options)
    } catch (error) {
      console.error(error)
    }
  }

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

      if (newSmallUnit) {
        const response = await createRawMaterialUnit({
          name: newSmallUnit.value,
        })
        values.small_unit_id = response.response?.data?.guid
      }

      if (newLargeUnit) {
        const response = await createRawMaterialUnit({
          name: newLargeUnit.value,
        })
        values.large_unit_id = response.response?.data?.guid
      }

      if (newCategory) {
        const response = await createRawMaterialCategory({
          code_category: '-',
          name: newCategory.value,
          description: '-',
        })
        values.category_id = response.response?.data?.guid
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
      setSmallUnitLabel(data?.small_unit_name ?? '')
      setLargeUnitLabel(data?.large_unit_name ?? '')
      setCategoryLabel(data?.category_data?.name ?? '')
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    fetchCategories()
    fetchUnits()
  }, [])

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
                      placeholder='Select Small unit'
                      isValid={!Boolean(errors?.category_id)}
                      errorMessage={errors?.category_id}
                      isDisabled={isReadOnly}
                      value={
                        values.category_id ? {label: categoryLabel, value: values.category_id} : ''
                      }
                      onChange={(e: any) => {
                        setValues({...values, category_id: e.value})
                        setCategoryLabel(e.label) // Update the label
                      }}
                      isCreatable
                      options={categoryOptions.concat(newCategory ? [newCategory] : [])}
                      onCreateOption={(inputValue) => {
                        const createdCategory = {value: inputValue, label: inputValue}
                        setNewCategory(createdCategory)
                        setCategoryLabel(inputValue) // Update the label
                        setValues({...values, category_id: inputValue})
                      }}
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
                      placeholder='Select Small unit'
                      isValid={!Boolean(errors?.small_unit_id)}
                      errorMessage={errors?.small_unit_id}
                      isDisabled={isReadOnly}
                      value={
                        values.small_unit_id
                          ? {label: smallUnitLabel, value: values.small_unit_id}
                          : ''
                      }
                      onChange={(e: any) => {
                        setValues({...values, small_unit_id: e.value})
                        setSmallUnitLabel(e.label) // Update the label
                      }}
                      isCreatable
                      options={unitOptions.concat(newSmallUnit ? [newSmallUnit] : [])}
                      onCreateOption={(inputValue) => {
                        const createdSmallUnit = {value: inputValue, label: inputValue}
                        setNewSmallUnit(createdSmallUnit)
                        setSmallUnitLabel(inputValue) // Update the label
                        setValues({...values, small_unit_id: inputValue})
                      }}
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
                      placeholder='Select Large Unit'
                      isValid={!Boolean(errors?.large_unit_id)}
                      errorMessage={errors?.large_unit_id}
                      isDisabled={isReadOnly}
                      value={
                        values.large_unit_id
                          ? {label: largeUnitLabel, value: values.large_unit_id}
                          : ''
                      }
                      onChange={(e: any) => {
                        setValues({...values, large_unit_id: e.value})
                        setLargeUnitLabel(e.label) // Update the label
                      }}
                      isCreatable
                      options={unitOptions.concat(newSmallUnit ? [newSmallUnit] : [])}
                      onCreateOption={(inputValue) => {
                        const createdLargeUnit = {value: inputValue, label: inputValue}
                        setNewLargeUnit(createdLargeUnit)
                        setLargeUnitLabel(inputValue) // Update the label
                        setValues({...values, large_unit_id: inputValue})
                      }}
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
