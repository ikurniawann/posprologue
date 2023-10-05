import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import ReactQuill from 'react-quill'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createContractEmployee, getContractEmployeeById, updateContractEmployee } from '../../core/_requests'

const categoryScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  code_category: Yup.string().required('Kode tidak boleh kosong'),
  image_thumbnail_url: Yup.string().nullable().default(''),
  description: Yup.string().nullable().default(''),
})

const categoryInitialValue = {
  employee_guid: '',
  outlet_guid: '',
  contract_type: '',
  department: '',
  job_title: '',
  job_level: '',
  join_date: '',
  start_of_contract: '',
  end_of_contract: '',
  contract_status: '',
  file_upload: [],
  basic_salary: 0,
  allowances: '',
  company: ''
}

const ContractEmployeeForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.CONTRACT_EMPLOYEE_LIST}-employee-${id}`,
    () => {
      return getContractEmployeeById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: categoryScheme,
    initialValues: categoryInitialValue,
    onSubmit: (values) => {
      if (!id) {
        createContractEmployee(values)
          .then((data) => {
            navigate('/master-data/product/category/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateContractEmployee(id, values)
        .then((data) => {
          navigate('/master-data/product/category/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        employee_guid: data?.employee_guid || '',
        outlet_guid: data?.outlet_guid || '',
        contract_type: data?.contract_type || '',
        department: data?.employee_data?.department_id || '',
        job_title: data?.job_title || '',
        job_level: data?.job_level || '',
        join_date: data?.join_date || '',
        start_of_contract: data?.start_of_contract || '',
        end_of_contract: data?.end_of_contract || '',
        contract_status: data?.contract_status || '',
        file_upload: data?.file_upload || [],
        basic_salary: data?.basic_salary! || 0,
        allowances: data?.allowances || '',
        company: data?.company || ''
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
        <div className='card card-flush py-4'>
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
              <div className='image-input-wrapper w-150px h-150px' />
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
                <input type='file' name='avatar' accept='.png, .jpg, .jpeg' disabled={isReadOnly} />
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
          {/* <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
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
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Code'
                  isValid={!Boolean(errors?.code_category)}
                  errorMessage={errors?.code_category}
                  value={values.code_category}
                  onChange={handleChange('code_category')}
                  onBlur={handleBlur('code_category')}
                  readOnly={isReadOnly}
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
          </div> */}
        </div>
        {!isReadOnly && (
          <div className='d-flex justify-content-end'>
            <Link to='/master-data/product/category/list'>
              <a href='#' className='btn btn-light me-5'>
                Cancel
              </a>
            </Link>
            <button className='btn btn-primary'>Save Changes</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { ContractEmployeeForm }
