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
} from '@/app/modules/raw-material-category/core/_requests'
import {mediaUpload} from '@/app/core/media/_requests'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRawMaterialCategory } from '@/app/modules/raw-material-category/core/_models'
import {initialFilter as inititalFilterCategory } from '@/app/modules/raw-material-category/core/_models'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterRawMaterialUnit, initialFilterUnit } from '@/app/modules/raw-material/core/_models'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'

const rawMaterialScheme = Yup.object().shape({
  category_id: Yup.string().required('Category tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  small_unit_id: Yup.string().required('Small Unit tidak boleh kosong'),
  large_unit_id: Yup.string().required('Large Unit tidak boleh kosong'),
  conversion: Yup.string().required('Conversion tidak boleh kosong'),
  weight: Yup.string().required('Weight tidak boleh kosong'),
})

const rawMaterialInitialValue = {
  category_id: '',
  sku: '',
  barcode: '',
  name: '',
  small_unit_id: '',
  large_unit_id: '',
  conversion: 1,
  weight: '',
  image_thumbnail: '',
  description: '',
  order_number: 1,
  status_raw_material: 'non-active',
  coa_id: '',
}

const RawMaterialForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [categoryLabel, setCategoryLabel] = useState('')
  const [smallUnitLabel, setSmallUnitLabel] = useState('')
  const [largeUnitLabel, setLargeUnitLabel] = useState('')
  const [coaLabel, setCoaLabel] = useState('')
  const [categoryOptions, setCategoryOptions] = useState<any>([])
  const [unitOptions, setUnitOptions] = useState<any>([])
  const [selectedFile, setSelectedFile] = useState<any>(null)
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

  const loadCategory = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...inititalFilterCategory.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterRawMaterialCategory>

      const res = await getRawMaterialCategories(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options ? options : [],
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadCoa = async (inputValue: any, page: number) => {
    try {
  
      const requestBody = initialFilterCOA
      requestBody!.filter!.set_account_code = inputValue !== ''
      requestBody!.filter!.account_code = inputValue ? inputValue : 'empty'
      requestBody!.filter!.set_account_name = inputValue !== ''
      requestBody!.filter!.account_name = inputValue
      requestBody!.filter!.order_point = []
      requestBody!.filter!.set_order_point = false
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getCoaDropdown(requestBody)
  
      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.id,
          label: '(' + item?.account_code + ') ' + item?.account_name?.en,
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

  const loadCategoryOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadCategory(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadOptionsCoa: any = async (q: any, _: any, additional: { page: any }) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadCoa(q, page)
  
    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const fetchUnits = async (limit = 10) => {
    try {
      const response = await getRawMaterialUnits({
        filter: {
          set_name: false,
          name: '',
        },
        limit: limit,
        page: 1,
        order: 'name',
        sort: 'ASC',
      })
      const options = response.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      if (response.response?.total_data && response.response.total_data > limit) {
        fetchUnits(response.response.total_data)
      }

      setUnitOptions(options)
    } catch (error) {
      console.error(error)
    }
  }

  const loadUnits = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterUnit.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterRawMaterialUnit>

      const res = await getRawMaterialUnits(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options ? options : [],
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadUnitOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadUnits(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (
      file &&
      (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')
    ) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedFile({file, preview: e?.target?.result})
      }
      reader.onerror = (e) => {
        // Handle errors here
        console.error('File reading error', e)
      }
      reader.readAsDataURL(file)
    } else {
      setSelectedFile(null)
    }

    // Clear the input
    event.target.value = null
  }

  const handleCreateCategory = async (input) => {
    const response = await createRawMaterialCategory({
      code_category: '-',
      name: input,
      description: '-',
    })

    if (response) {
      const newCategoryId = response.response?.data?.guid
      const newCategoryLabel = input

      setValues((prevValues) => ({
        ...prevValues,
        category_id: newCategoryId,
      }))

      setCategoryLabel(newCategoryLabel)

      // await fetchCategories()
    }
  }

  const handleCreateUnit = async (input, type) => {
    const response = await createRawMaterialUnit({
      name: input,
    })

    if (response) {
      const newUnitId = response.response?.data?.guid
      const newUnitLabel = input

      await fetchUnits()
      if (type === 'small') {
        setValues((prevValues) => ({
          ...prevValues,
          small_unit_id: newUnitId,
        }))
        setSmallUnitLabel(newUnitLabel)
      } else {
        setValues((prevValues) => ({
          ...prevValues,
          large_unit_id: newUnitId,
        }))
        setLargeUnitLabel(newUnitLabel)
      }
    }
  }

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: rawMaterialScheme,
    initialValues: rawMaterialInitialValue,
    onSubmit: async (values) => {
      try {
        if (selectedFile) {
          const preview = selectedFile.file
          const data = await mediaUpload(preview)
          values.image_thumbnail = data.data.url || ''
        }

        if (!id) {
          await createRawMaterial(values)
        } else {
          await updateRawMaterial(id, values)
        }

        navigate('/master-data/raw-material/list')
      } catch (error) {
        console.error(error)
      }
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
        coa_id: data?.coa?.id || '',
      })
      setSmallUnitLabel(data?.small_unit_name ?? '')
      setLargeUnitLabel(data?.large_unit_name ?? '')
      setCategoryLabel(data?.category_data?.name ?? '')
      setCoaLabel(data?.coa?.account_name ?? '')
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    // fetchCategories()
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
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Name</label>
                    <InputGroup
                      placeholder='Name'
                      type='text'
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Category</label>
                    <DropdownSelectAsyncPaginate
                      key={'categories'}
                      loadOptions={loadCategoryOptions}
                      value={values.category_id ? {label: categoryLabel, value: values.category_id} : ''}
                      onChange={(e: any) => {
                        setValues({...values, category_id: e.value})
                        setCategoryLabel(e.label)
                      }}
                      placeholder='Select Category'
                      isCreatable
                      onCreateOption={(inputValue) => {
                        handleCreateCategory(inputValue)
                      }}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Chart of Account</label>
                    <DropdownSelectAsyncPaginate
                      key={'chart_of_accunt'}
                      loadOptions={loadOptionsCoa}
                      value={values.coa_id ? {label: coaLabel, value: values.coa_id} : ''}
                      onChange={(e: any) => {
                        setValues({...values, coa_id: e.value})
                        setCoaLabel(e.label)
                      }}
                      placeholder='Select Chart of Account'
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='form-label'>SKU</label>
                    <InputGroup
                      placeholder='SKU'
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
                      placeholder='Barcode'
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
                      placeholder='Weight'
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
                    <DropdownSelectAsyncPaginate
                      key={'small_units'}
                      loadOptions={loadUnitOptions}
                      value={
                        values.small_unit_id
                          ? {label: smallUnitLabel, value: values.small_unit_id}
                          : ''
                      }
                      onChange={(e: any) => {
                        setValues({...values, small_unit_id: e.value})
                        setSmallUnitLabel(e.label)
                      }}
                      placeholder='Select Small unit'
                      isCreatable
                      onCreateOption={(inputValue) => {
                        handleCreateUnit(inputValue, 'small')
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
                      // onChange={handleChange('conversion')}
                      onChange={(e) => {
                        const newValue = parseFloat(e.target.value)
                        if (!isNaN(newValue) && newValue >= 1) {
                          setValues({...values, conversion: newValue})
                        }
                      }}
                      onBlur={handleBlur('conversion')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-4 mb-10'>
                    <label className='required form-label'>Unit Large</label>
                    <DropdownSelectAsyncPaginate
                      key={'large_units'}
                      loadOptions={loadUnitOptions}
                      value={
                        values.large_unit_id
                          ? {label: largeUnitLabel, value: values.large_unit_id}
                          : ''
                      }
                      onChange={(e: any) => {
                        setValues({...values, large_unit_id: e.value})
                        setLargeUnitLabel(e.label)
                      }}
                      placeholder='Select Large unit'
                      isCreatable
                      onCreateOption={(inputValue) => {
                        handleCreateUnit(inputValue, 'large')
                      }}
                    />
                  </div>
                  <div className='col-md-12 mb-10'>
                    <label className='form-label'>Description</label>
                    <InputTextAreaGroup
                      placeholder='Description'
                      value={values.description}
                      onChange={handleChange('description')}
                      onBlur={handleBlur('description')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='d-flex justify-content-end'>
              <Link to='/master-data/raw-material/list'>
                <a href='#' className='btn btn-light me-5'>
                  Cancel
                </a>
              </Link>
              {!isReadOnly && <button className='btn btn-primary'>Save Changes</button>}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export {RawMaterialForm}
