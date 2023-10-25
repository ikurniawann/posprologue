import { KTIcon } from '@/_metronic/helpers/components/KTIcon'
import { useFormik } from 'formik'
import { FC, useEffect, useState } from 'react'
import * as Yup from 'yup'
import { useAuth } from '../../auth'
import { useAssistanceTherapistForm } from '../core/AssistanceTherapistFormProvider'
import { CreateAssistanceTherapistTable } from '../create-assistance-therapist-list/table/CreateAssistanceTherapistListTable'
import { DropdownEmployee } from './DropdownEmployee'
import { DropdownOutlet } from './DropdownOutlet'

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

  const {currentUser, token} = useAuth()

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

  useEffect(() => {
    if (id && modal_page.toLowerCase() === 'detail') {
      setIsReadOnly(true)
    }
  }, [])

  useEffect(() => {
    updateAssistanceTherapistListValue(assistanceTherapistListValue)
    console.log(currentUser)
  }, [assistanceTherapistListValue, isValid])

  return (
    <>
      <form className='form' onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-6'>
            <DropdownOutlet
              label='From'
              placeholder='Select Outlet'
              currentValue={values.outlet_from || null}
              onValueChange={(newValue) => {
                setFieldValue('outlet_from', newValue)
              }}
              onBlur={handleBlur('outlet_from')}
              errorMessage={touched?.outlet_from ? errors?.outlet_from?.toString() : ''}
              isValid={!Boolean(errors.outlet_from)}
              isDisabled={isReadOnly}
            />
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
        <div className='col-12'>
          {values.employee && (
            <DropdownOutlet
              key={JSON.stringify(values.employee)}
              label='To'
              placeholder='Select Outlet'
              currentValue={values.outlet_to || null}
              onValueChange={(newValue) => {
                setFieldValue('outlet_to', newValue)
              }}
              onBlur={handleBlur('outlet_to')}
              errorMessage={touched?.outlet_to ? errors?.outlet_to?.toString() : ''}
              isValid={!Boolean(errors.outlet_to)}
              isDisabled={isReadOnly}
            />
          )}
        </div>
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
