import {KTIcon} from '@/_metronic/helpers/components/KTIcon'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {useFormik} from 'formik'
import {FC, useEffect, useState} from 'react'
import * as Yup from 'yup'
import {useAssistanceTherapistForm} from '../core/AssistanceTherapistFormProvider'
import {useDetailResponse} from '../core/DetailResponseProvider'
import {CreateAssistanceTherapistTable} from '../create-assistance-therapist-list/table/CreateAssistanceTherapistListTable'
import {AssistanceTherapistButton} from './AssistanceTherapistButton'
import {DropdownEmployee} from './DropdownEmployee'
import {KTCard} from '@/_metronic/helpers'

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
    .default(null),
  outlet_to: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet tidak boleh kosong')
    .default(null),
  employee: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Employee tidak boleh kosong')
    .default(null),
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
    resetForm,
  } = useFormik({
    validationSchema: assistanceTherapistScheme,
    initialValues: assistanceTherapistFormValue || assistanceTherapistInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    onSubmit: (values) => {
      if (Boolean(values)) {
        assistanceTherapistListValue.push(values)
        updateAssistanceTherapistListValue(assistanceTherapistListValue)
        // setValues()
        handleReset()
      }
    },
  })

  const handleReset = () => {
    resetForm()
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'outlet_from') {
      setFieldValue('outlet_from', value || null)
      setFieldValue('outlet_to', null)
      setFieldValue('employee', null)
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
    updateAssistanceTherapistFormValid(isValid)
  }, [assistanceTherapistListValue, isValid, values])

  return (
    <>
      <form className='form' onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-4 mb-10'>
            <label className='required form-label'>From</label>
            <DropdownSelect
              options={optionOutlet}
              value={values.outlet_from}
              onChange={onChangeSelected('outlet_from')}
              placeholder='Select Outlet'
              onBlur={handleBlur('outlet_from')}
              isValid={Boolean(values.outlet_from)}
              isDisabled={isReadOnly}
            />
            {!Boolean(values.outlet_from) && touched?.outlet_from && (
              <span className='text-danger mt-2'>{errors?.outlet_from?.toString()}</span>
            )}
          </div>
          <div className='col-4'>
            {values.outlet_from && (
              <DropdownEmployee
                key={JSON.stringify(values.outlet_from)}
                label='Employee'
                placeholder='Select Employee'
                currentValue={values.employee || null}
                onValueChange={(newValue) => {
                  setFieldValue('employee', newValue)
                  setFieldValue('outlet_to', null)
                }}
                onBlur={handleBlur('employee')}
                errorMessage={touched?.employee ? errors?.employee?.toString() : ''}
                isValid={Boolean(values.employee)}
                isDisabled={isReadOnly}
              />
            )}
          </div>
          {values.employee && (
            <div className='col-4'>
              <label className='required form-label'>To</label>
              <DropdownSelect
                key={JSON.stringify(values.employee)}
                options={optionOutlet.filter((item) => item.value !== values.outlet_from.value)}
                value={values.outlet_to}
                onChange={onChangeSelected('outlet_to')}
                placeholder='Select Outlet'
                onBlur={handleBlur('outlet_to')}
                isValid={Boolean(values.outlet_to)}
                isDisabled={isReadOnly}
              />
              {!Boolean(values.outlet_to) && touched?.outlet_to && (
                <span className='text-danger mt-2'>{errors?.outlet_to?.toString()}</span>
              )}
            </div>
          )}
        </div>

        <div className='col-12 mb-10'>
          <button
            type='submit'
            className='btn btn-primary w-100'
            disabled={!Boolean(values.outlet_to)}
          >
            <KTIcon iconName='plus' className='fs-2' />
            Add
          </button>
        </div>
      </form>
      <KTCard>
        <CreateAssistanceTherapistTable />
      </KTCard>
      <div className='col-12'>
        <AssistanceTherapistButton closeModal={closeModal} />
      </div>
    </>
  )
}

export default AssistanceTherapistForm
