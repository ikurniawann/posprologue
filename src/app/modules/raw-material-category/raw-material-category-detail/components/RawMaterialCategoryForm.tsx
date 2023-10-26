import {isNotEmpty, KTSVG} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {
  createRawMaterialCategory,
  getRawMaterialCategoryById,
  updateRawMaterialCategory,
} from '../../core/_requests'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {useAuth} from '@/app/modules/auth'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {useFormik} from 'formik'

const rawMaterialCategoryScheme = Yup.object().shape({
  code_category: Yup.string().required('Category Code tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  description: Yup.string().required('Description tidak boleh kosong'),
})

const rawMaterialCategoryInitialValue = {
  code_category: '',
  name: '',
  description: '',
}

const RawMaterialCategoryForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `raw-material-category-detail-${id}`,
    () => {
      return getRawMaterialCategoryById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: rawMaterialCategoryScheme,
    initialValues: rawMaterialCategoryInitialValue,
    onSubmit: async (values) => {
      if (!id) {
        createRawMaterialCategory(values)
          .then((data) => {
            navigate('/master-data/raw-material/category/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateRawMaterialCategory(id, values)
        .then((data) => {
          navigate('/master-data/raw-material/category/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        code_category: data?.code_category || '',
        name: data?.name || '',
        description: data?.description || '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='d-flex w-100 justify-content-between align-items-center'>
                  <div className='card-title'>
                    <h2>General</h2>
                  </div>
                  <div className='d-flex my-0'>
                    <a
                      href='/master-data/raw-material/category/list'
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
                    <label className='required form-label'>Category Code</label>
                    <InputGroup
                      type='text'
                      placeholder='Category Code'
                      isValid={!Boolean(errors?.code_category)}
                      errorMessage={errors?.code_category}
                      value={values.code_category}
                      onChange={handleChange('code_category')}
                      onBlur={handleBlur('code_category')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Name</label>
                    <InputGroup
                      type='text'
                      placeholder='Category Name'
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-12 mb-10'>
                    <label className='required form-label'>Description</label>
                    <InputTextAreaGroup
                      value={values.description}
                      placeholder='Category Description'
                      isValid={!Boolean(errors?.description)}
                      errorMessage={errors?.description}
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
                <Link to='/master-data/raw-material/category/list'>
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

export {RawMaterialCategoryForm}
