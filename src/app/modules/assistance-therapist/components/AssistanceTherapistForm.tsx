import { KTIcon } from '@/_metronic/helpers/components/KTIcon'
import { useFormik } from 'formik'
import { FC, useEffect, useState } from 'react'
import * as Yup from 'yup'
import { AssistanceTherapistTable } from '../assistance-therapist-list/table/AssistanceTherapistListTable'
import { useAssistanceTherapistForm } from '../core/AssistanceTherapistFormProvider'
import { DropdownOutlet } from './DropdownOutlet'
import { CreateAssistanceTherapistTable } from '../create-assistance-therapist-list/table/CreateAssistanceTherapistListTable'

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
    .nullable()
    .default([]),
  outlet_to: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .default([]),
  employee: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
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
    assistanceTherapistFormValue,
    assistanceTherapistFormValid,
  } = useAssistanceTherapistForm()
  console.log({id})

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
      console.log(values)
      if (!id) {
        const createRequestBody = {
          outlet_guid: values.outlet.value,
          partner_organization_guid: values.partner_organization.value,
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

        // createAssistanceTherapist(createRequestBody)
        //   .then((data) => {
        //       closeModal()
        //   })
        //   .catch((err) => console.error(err))
        closeModal()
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

      //   updateAssistanceTherapist(id, updateRequestBody)
      //     .then((data) => {
      //       closeModal()
      //     })
      //     .catch((err) => console.error(err))
      closeModal()
    },
  })

  useEffect(() => {
    if (id && modal_page.toLowerCase() === 'detail') {
      setIsReadOnly(true)
    }
  }, [])

  useEffect(() => {
    updateAssistanceTherapistFormValid(isValid)
    updateAssistanceTherapistFormValue(values)
  }, [values, isValid])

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
            <DropdownOutlet
              label='Employee'
              placeholder='Select Employee'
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
        </div>
        <div className='col-12'>
          <DropdownOutlet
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
        </div>
        <div className='col-12 mb-10'>
          <button type='button' className='btn btn-primary w-100' onClick={() => {}}>
            <KTIcon iconName='plus' className='fs-2' />
            Add
          </button>
        </div>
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
      </form>
    </>
  )
}

export default AssistanceTherapistForm
