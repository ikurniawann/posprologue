import { useFormik } from 'formik'
import { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAssistanceTherapistForm } from '../core/AssistanceTherapistFormProvider'
import { createAssistanceTherapist } from '../core/_requests'

type Props = {
  closeModal: () => void
}

const AssistanceTherapistButton: FC<Props> = ({closeModal}) => {
  const navigate = useNavigate()
  const {updateAssistanceTherapistListValue, assistanceTherapistListValue} =
    useAssistanceTherapistForm()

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
        employee_list = 
          values?.map((x) => ({
            employee_guid: x.employee.value,
            outlet_guid: x.outlet_to.value,
          }))
      
        const body = {
          employee_list: employee_list,
        }
        console.log(body)
        createAssistanceTherapist(body)
          .then((data) => {
            updateAssistanceTherapistListValue([])
            closeModal()
            // window.location.reload();
            // navigate('/user-management/assistance-therapist/list')
          })
          .catch((err) => console.error(err))
      }
    },
  })

  // useEffect(() => {
  //   console.log(assistanceTherapistListValue)
  // }, [assistanceTherapistListValue])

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

