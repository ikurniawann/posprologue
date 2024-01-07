import { KTIcon } from '@/_metronic/helpers'
import { useEffect, useState } from 'react'
import { DropdownEmployee } from './DropdownEmployee'
type Props = {
  readOnly?: boolean
  currents?: any
  onChange?: any
}

const initialForm = {
  approval_order_number: 1,
  approval_user_id: '',
  full_name: '',
}

const ApprovalConfigurationFormLevel: React.FC<Props> = ({readOnly, currents, onChange}) => {

  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [formData, setFormData] = useState({
    // Initialize formData with an empty list
    items: [initialForm],
  })

  const handleInputChange = (index: number, value: any, name: string) => {
    setSelectedEmployee(value)
    const updatedItems = [...formData.items]
    const current = updatedItems[index]
    console.log(value)
    updatedItems[index] = {
      ...current,
      full_name: value && value.label,
      approval_order_number: index + 1,
      approval_user_id: value && value.value,
    } // Update the value at the specified index

    setFormData({
      ...formData,
      items: updatedItems,
    })
    onChange(updatedItems)
  }

  const handleRemoveItem = (index) => {
    if (formData.items.length === 1) {
      setFormData({
        items: [initialForm],
      })
      return
    }
    const updatedItems = [...formData.items]
    updatedItems.splice(index, 1) // Remove the item at the specified index
    setFormData({
      ...formData,
      items: updatedItems,
    })
    onChange(updatedItems)
  }

  useEffect(() => {
    if (currents && currents.length > 0) {
      setFormData({items: currents})
    } else {
      setFormData({items: [initialForm]})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currents])

  return (
    <>
      <div className='col-12'>
        {formData.items.map((item, index) => (
          <div key={index} className='row'>
            <div className={`col-10`}>
              <div className='col-12 mb-4'>
                <label className='form-label'>{`Approval Level ${index + 1}`}</label>
                <DropdownEmployee
                  placeholder='Select Approval Level'
                  currentValue={selectedEmployee}
                  onValueChange={(e: any) => handleInputChange(index, e, 'approval_user')}
                  isDisabled={Boolean(readOnly)}
                />
              </div>
            </div>
            {!readOnly && index > 0 && (
              <div className='col-1 d-flex justify-content-center align-items-center'>
                <button
                  className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
                  type='button'
                  onClick={() => handleRemoveItem(index)}
                >
                  <KTIcon iconName='trash' className='fs-2x text-danger' />
                </button>
              </div>
            )}
          </div>
        ))}
        {!readOnly && (
          <button
            type='button'
            data-repeater-create=''
            className='btn btn-sm btn-light-primary'
            onClick={() => {
              setFormData({
                ...formData,
                items: [...formData.items, initialForm],
              })
            }}
          >
            <i className='ki-duotone ki-plus fs-2'></i>Add More
          </button>
        )}
      </div>
    </>
  )
}

export { ApprovalConfigurationFormLevel }

