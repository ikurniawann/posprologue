import {KTIcon} from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useEffect, useState} from 'react'

type Props = {
  readOnly?: boolean
  currents?: any
  onChange?: any,
}

const initialForm = {
  type: 'min_amount',
  type_name: 'Min Amount',
  value: '',
}

const optionsRuleTerm = [
  { value: 'min_amount', label: 'Min Amount' },
  { value: 'max_discount', label: 'Max Amount' },
]

const RedeemPointTermConditionForm: React.FC<Props> = ({readOnly, currents, onChange}) => {
  const [formData, setFormData] = useState({
    // Initialize formData with an empty list
    items: [initialForm],
  })

  const handleInputChange = (index, value, name: string) => {
    const updatedItems = [...formData.items]
    const current = updatedItems[index]
    if (name === 'type') {
      updatedItems[index] = {
        ...current,
        type: value.value,
        type_name: value.label,
      } // Update the value at the specified index
    } else {
      updatedItems[index] = {
        ...current,
        [name]:
          value.target.value,
      } // Update the value at the specified index
    }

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
      <div className='card card-flush py-4'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Rule Term Condition</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          {formData.items.map((item, index) => (
            <div key={index} className='row'>
              <div className='col-8'>
                <div className='row'>
                  <div className={`col-6 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                    {index === 0 && <label className='form-label'>Type</label>}
                    <DropdownSelect
                      options={optionsRuleTerm}
                      placeholder='Type'
                      value={
                        item.type !== ''
                          ? {label: item.type_name, value: item.type}
                          : null
                      }
                      onChange={(e: any) => handleInputChange(index, e, 'type')}
                    />
                  </div>
                  <div className={`col-6 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                    <InputGroup
                      type='text'
                      label={index === 0 ? 'Value' : null!}
                      value={item.value}
                      required={false}
                      onChange={(value) => handleInputChange(index, value, 'value')}
                    />
                  </div>
                </div>
              </div>
              {index > 0 && (
                <div className='col-2 d-flex justify-content-left align-items-center mb-2'>
                  <button
                    type='button'
                    data-repeater-delete=''
                    onClick={() => handleRemoveItem(index)}
                    className='btn btn-sm btn-light-danger'
                  >
                    <KTIcon iconName='cross' className='fs-1' />
                    {/* Delete */}
                  </button>
                </div>
              )}
            </div>
          ))}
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
        </div>
      </div>
    </>
  )
}

export {RedeemPointTermConditionForm}
