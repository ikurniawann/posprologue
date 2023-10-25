import {KTIcon} from '@/_metronic/helpers/components/KTIcon'
import {useFormik} from 'formik'
import {FC, useEffect, useState} from 'react'
import * as Yup from 'yup'
import {useAuth} from '../../auth'
import {useAssistanceTherapistForm} from '../core/AssistanceTherapistFormProvider'
import {CreateAssistanceTherapistTable} from '../create-assistance-therapist-list/table/CreateAssistanceTherapistListTable'
import {DropdownEmployee} from './DropdownEmployee'
import {DropdownOutlet} from './DropdownOutlet'
import {useDetailResponse} from '../core/DetailResponseProvider'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {BaseOptions} from 'vm'

type Props = {
  closeModal: () => void
  id: string
  modal_page: string
  handleSubmit: (value: any) => void
}

const assistanceTherapistScheme = Yup.object().shape({
  outlet_from: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet tidak boleh kosong')
    .default([]),
  outlet_to: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet tidak boleh kosong')
    .default([]),
  employee: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Employee tidak boleh kosong')
    .default([]),
})

type AssistanceTherapistInitialValue = {
  outlet_from: any
  outlet_to: any
  employee: any
}

const assistanceTherapistInitialValue: AssistanceTherapistInitialValue = {
  outlet_from: null,
  outlet_to: null,
  employee: null,
}

const AssistanceTherapistForm: FC<Props> = ({closeModal, id, modal_page}) => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {
    updateAssistanceTherapistFormValid,
    updateAssistanceTherapistFormValue,
    updateAssistanceTherapistListValue,
    assistanceTherapistFormValue,
    assistanceTherapistFormValid,
    assistanceTherapistListValue,
  } = useAssistanceTherapistForm()

  const {data, refetch} = useDetailResponse()
  const [optionOutlet, setOptionOutlet] = useState<any>()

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
    validationSchema: assistanceTherapistScheme,
    initialValues: assistanceTherapistFormValue || assistanceTherapistInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    onSubmit: (values) => {
      assistanceTherapistListValue.push(values)
      updateAssistanceTherapistListValue(assistanceTherapistListValue)
      setValues({
        outlet_from: null,
        outlet_to: null,
        employee: null,
      })
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'outlet_from') {
      setFieldValue('outlet_from', value || null)
      updateAssistanceTherapistFormValue(value)
    } else if (name === 'outlet_to') {
      setFieldValue('outlet_to', value || null)
    }
  }

  useEffect(() => {
    if (data) {
      const options = data.map((item) => ({
        value: item.guid,
        label: item.name,
      }))
      setOptionOutlet(options)
    }
  }, [data])

  useEffect(() => {
    if (id && modal_page.toLowerCase() === 'detail') {
      setIsReadOnly(true)
    }
  }, [])

  useEffect(() => {
    updateAssistanceTherapistListValue(assistanceTherapistListValue)
  }, [assistanceTherapistListValue, isValid, values])

  return (
    <>
      <form className='form' onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-6 mb-10'>
            <label className='required form-label'>From</label>
            <DropdownSelect
              options={optionOutlet}
              value={values.outlet_from}
              onChange={onChangeSelected('outlet_from')}
              placeholder='Select Outlet'
              onBlur={handleBlur('outlet_from')}
              isValid={!Boolean(errors?.outlet_from)}
              isDisabled={isReadOnly}
            />
            {Boolean(errors?.outlet_from) && touched.outlet_from && errors?.outlet_from && (
              <span className='text-danger mt-2'>{errors?.outlet_from?.toString()}</span>
            )}
          </div>
          <div className='col-6'>
            {values.outlet_from && (
              <DropdownEmployee
                key={JSON.stringify(values.outlet_from)}
                label='Employee'
                placeholder='Select Employee'
                currentValue={values.employee || null}
                onValueChange={(newValue) => {
                  setFieldValue('employee', newValue)
                }}
                onBlur={handleBlur('employee')}
                errorMessage={touched?.employee ? errors?.employee?.toString() : ''}
                isValid={!Boolean(errors.employee)}
                isDisabled={isReadOnly}
              />
            )}
          </div>
        </div>
        {values.employee && (
          <div className='col-12 mb-10'>
            <label className='required form-label'>To</label>
            <DropdownSelect
              key={JSON.stringify(values.employee)}
              options={optionOutlet}
              value={values.outlet_to}
              onChange={onChangeSelected('outlet_to')}
              placeholder='Select Outlet'
              onBlur={handleBlur('outlet_to')}
              isValid={!Boolean(errors?.outlet_to)}
              isDisabled={isReadOnly}
            />
            {Boolean(errors?.outlet_to) && touched.outlet_to && errors?.outlet_to && (
              <span className='text-danger mt-2'>{errors?.outlet_to?.toString()}</span>
            )}
          </div>
        )}
        <div className='col-12 mb-10'>
          <button type='submit' className='btn btn-primary w-100' disabled={!isValid}>
            <KTIcon iconName='plus' className='fs-2' />
            Add
          </button>
        </div>
        {/* <div className='mx-2'>
          <CreateAssistanceTherapistTable />
        </div>
        <div className='col-12'>
          {isReadOnly ? (
            <div className='card-footer d-flex justify-content-end py-6'>
              <button type='button' className='btn btn-light' onClick={closeModal}>
                {isReadOnly ? 'Back' : 'Cancel'}
              </button>
            </div>
          ) : (
            <div className='card-footer d-flex justify-content-end py-6'>
              <button type='button' className='btn btn-light me-5' onClick={closeModal}>
                {isReadOnly ? 'Back' : 'Cancel'}
              </button>
              <button type='submit' className='btn btn-primary' disabled={!isValid}>
                Save
              </button>
            </div>
          )}
        </div> */}
      </form>
      <div className='mx-2'>
        <CreateAssistanceTherapistTable />
      </div>
      <div className='col-12'>
        {isReadOnly ? (
          <div className='card-footer d-flex justify-content-end py-6'>
            <button type='button' className='btn btn-light' onClick={closeModal}>
              {isReadOnly ? 'Back' : 'Cancel'}
            </button>
          </div>
        ) : (
          <div className='card-footer d-flex justify-content-end py-6'>
            <button type='button' className='btn btn-light me-5' onClick={closeModal}>
              {isReadOnly ? 'Back' : 'Cancel'}
            </button>
            <button type='submit' className='btn btn-primary' disabled={!isValid}>
              Save
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default AssistanceTherapistForm
