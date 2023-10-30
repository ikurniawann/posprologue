import { useFormik } from 'formik'
import { FC } from 'react'
import { useAssistanceTherapistForm } from '../core/AssistanceTherapistFormProvider'
import { useQueryResponse } from '../core/QueryResponseProvider'
import { createAssistanceTherapist } from '../core/_requests'

type Props = {
  closeModal: () => void
}

const AssistanceTherapistButton: FC<Props> = ({closeModal}) => {
  const {updateAssistanceTherapistListValue, assistanceTherapistListValue} =
    useAssistanceTherapistForm()
  const {refetch} = useQueryResponse()


  let employee_list: any = []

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
    initialValues: assistanceTherapistListValue,
    validateOnMount: false,
    validateOnBlur: false,
    onSubmit: (values) => {
      employee_list = []
      if (values.length > 0) {
        employee_list = values?.map((x) => ({
          employee_guid: x.employee.value,
          outlet_guid: x.outlet_to.value,
        }))

        const body = {
          employeeList: employee_list,
        }

        createAssistanceTherapist(body)
          .then((data) => {
            if (data.response?.data !== null) {
              refetch()
              updateAssistanceTherapistListValue([])
              closeModal()
            }
          })
          .catch((err) => console.error(err))
      }
    },
  })

  return (
    <form className='form' onSubmit={handleSubmit}>
      <div className='card-footer d-flex justify-content-end py-6'>
        <button type='button' className='btn btn-light me-5' onClick={closeModal}>
          Cancel
        </button>
        <button
          type='submit'
          className='btn btn-primary'
          disabled={!Boolean(assistanceTherapistListValue.length > 0)}
        >
          Save
        </button>
      </div>
    </form>
  )
}

export { AssistanceTherapistButton }

