import {RESP} from '@/_metronic/helpers/network/network-consts'
import {Toggle} from '@/_metronic/partials/content/toggle/Toggle'
import {isAxiosError} from 'axios'
import {useFormik} from 'formik'
import {snakeCase} from 'lodash'
import {useEffect, useState} from 'react'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import * as Yup from 'yup'
import {KTCard, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../core/DetailResponseProvider'
import {useUserManagementForm} from '../core/UserManagementFormProvider'
import {MenuAccess} from '../core/_model'
import {createAccess, getAccessList} from '../core/_requests'
import {DropdownBrand} from './DropdownBrand'
import {DropdownJob} from './DropdownJob'
import {MenuAccessItem} from './MenuAccessItem'

const userManagementScheme = Yup.object().shape({
  brand: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Brand tidak boleh kosong')
    .default(null),
  job_title: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Job Title tidak boleh kosong')
    .default([]),
})

type UserManagementInitialValue = {
  brand: any
  job_title: any
}

const userManagementInitialValue: UserManagementInitialValue = {
  brand: null,
  job_title: null,
}

const UserManagementFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {
    updateUserManagementFormValid,
    updateUserManagementFormValue,
    userManagementFormValue,
    userManagementFormValid,
  } = useUserManagementForm()
  const {data, refetch} = useDetailResponse()

  const {accesses, updateAccesses} = useUserManagementForm()

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    setFieldValue,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: userManagementScheme,
    initialValues: userManagementFormValue || userManagementInitialValue,
    validateOnMount: false,
    validateOnBlur: false,
    onSubmit: (values) => {
      if (!id) {
        let arrs: any[] = []
        const populateAccesses = (obj): any => {
          if (!obj?.sub_menu) {
            arrs.push({
              id: obj?.id,
              is_create: obj?.has_access?.is_create,
              is_update: obj?.has_access?.is_update,
              is_delete: obj?.has_access?.is_delete,
              is_read: obj?.has_access?.is_read,
              is_change_project: obj?.has_access?.is_change_project,
            })
            return
          }

          arrs.push({
            id: obj?.id,
            is_create: obj?.has_access?.is_create,
            is_update: obj?.has_access?.is_update,
            is_delete: obj?.has_access?.is_delete,
            is_read: obj?.has_access?.is_read,
            is_change_project: obj?.has_access?.is_change_project,
          })
          obj?.sub_menu?.forEach((x) => populateAccesses(x))
        }
        accesses.forEach((x) => {
          populateAccesses(x)
        })
        const newAccesses = arrs
        const createRequestBody = {
          guid: '',
          job_id: values?.job_title?.value,
          brand_id: values?.brand?.value,
          department_id: '',
          outlet_id: '',
          sub_brand_id: '',
          group_id: '',
          menu_access: newAccesses,
        }

        createAccess(createRequestBody)
          .then((d) => {
            if (d.response?.code === RESP.SUCCESS) {
              toast.success('Access berhasil dibuat')
              navigate('/user-management/user-management/list')
              return
            }

            toast.error(d?.response?.message_id)
          })
          .catch((err) => {
            console.error(err)
            if (isAxiosError(err)) {
              toast.error(err?.response?.data?.response?.message_id || '')
            }
          })

        return
      }

      const updateRequestBody = {
        start_date: values.start_date,
        end_date: values.end_date,
        share_profit_outlet: values.share_profit_outlet,
        share_profit_partner: values.share_profit_partner,
        service_charge_outlet: values.service_charge_outlet,
        service_charge_partner: values.service_charge_partner,
        signed_by: values.signed_by,
        remarks: values.remarks,
        file_upload: null,
        additional: null,
      }

      // updatePartnershipContract(id, updateRequestBody)
      //   .then((data) => {
      //     navigate('/master-data/outlet/partnership-contract/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  // useEffect(() => {
  //   if (id && data) {
  //     setValues({
  //       brand: {
  //         value: data?.outlet_data?.guid,
  //         label: data?.outlet_data?.name,
  //       },
  //       job_title: {
  //         value: data?.partner_organization_data?.guid,
  //         label: data?.partner_organization_data?.organization_name,
  //       },
  //     })
  //   }
  // }, [id, data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    updateUserManagementFormValid(isValid)
    updateUserManagementFormValue(values)
  }, [values, isValid])

  useEffect(() => {
    getAccessList().then((d) => {
      if (d.response?.code === RESP.SUCCESS) {
        updateAccesses(d.response?.data || [])
      }
    })
  }, [])

  return (
    <>
      <form className='form' onSubmit={handleSubmit}>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-body'>
            <div className='row'>
              <div className='col-6'>
                <label className='required form-label'>Brand</label>
                <DropdownBrand
                  currentValue={values.brand || null}
                  onBlur={handleBlur('brand')}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setFieldValue('brand', newValue)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: newValue.value,
                      //   ...updateStateBrand,
                      // })
                    } else {
                      setFieldValue('brand', null)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: '',
                      //   ...updateStateBrand,
                      // })
                    }
                  }}
                />
                {!Boolean(values.brand) && touched?.brand && (
                  <span className='text-danger mt-2'>{errors?.brand?.toString()}</span>
                )}
              </div>
              <div className='col-6'>
                <label className='required form-label'>Job Title</label>
                <DropdownJob
                  currentValue={values.job_title || null}
                  onBlur={handleBlur('job_title')}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setFieldValue('job_title', newValue)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: newValue.value,
                      //   ...updateStateBrand,
                      // })
                    } else {
                      setFieldValue('job_title', null)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: '',
                      //   ...updateStateBrand,
                      // })
                    }
                  }}
                />
                {!Boolean(values.job_title) && touched?.job_title && (
                  <span className='text-danger mt-2'>{errors?.job_title?.toString()}</span>
                )}
              </div>
            </div>
          </div>
        </KTCard>

        {accesses.length > 0 &&
          accesses.map((x: MenuAccess) => {
            if (x?.text?.toLowerCase() === 'product') {
              console.log(x)
            }
            return (
              <>
                <MenuAccessItem menu={x} />
              </>
            )
          })}

        {isReadOnly ? (
          <div className='d-flex justify-content-end py-6'>
            <Link to='/user-management/user-management/list'>
              <a href='#' className='btn btn-light'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
          </div>
        ) : (
          <div className='d-flex justify-content-end py-6'>
            <Link to='/user-management/user-management/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            <button type='submit' className='btn btn-primary'>
              Save Changes
            </button>
          </div>
        )}
      </form>
    </>
  )
}

export {UserManagementFormPage}
