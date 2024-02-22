import {KTIcon} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
import {DropdownEmployee} from './DropdownEmployee'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {initialFilter} from '../../human-resources/employee/core/_models'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
type Props = {
  readOnly?: boolean
  currents?: any
  currentDatas?: any
  onChange?: any
}

const initialForm = {
  approval_order_number: 1,
  approval_user_id: '',
  full_name: '',
}

const ApprovalConfigurationFormLevel: React.FC<Props> = ({readOnly, currents, currentDatas, onChange}) => {
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [formData, setFormData] = useState({
    // Initialize formData with an empty list
    items: [initialForm],
  })

  const loadEmployee = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilter
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getEmployeeDropdown(requestBody)
      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.fullname,
        })) || []
      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsEmployee: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadEmployee(q, page)
    const filteredList = responseOptions.filter(itemParent =>
      !Boolean(formData.items.find(item =>
          itemParent.value === item.approval_user_id
        ))
      )
    return {
      options: filteredList,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const handleInputChange = (index: number, value: any, name: string) => {
    setSelectedEmployee(value)
    const updatedItems = [...formData.items]
    const current = updatedItems[index]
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
        {formData.items.map((item, index) => {
          //   if (item.approval_user_id !== '') {
          //     setSelectedEmployee({
          //       label: item.full_name,
          //       value: item.approval_user_id,
          //       approval_order_number: item.approval_order_number,
          //     })
          //   }
          return (
            <div key={index} className='row'>
              <div className={`col-10`}>
                <div className='col-12 mb-4'>
                  <label className='form-label'>{`Approval Level ${index + 1}`}</label>
                  <DropdownSelectAsyncPaginate
                    loadOptions={loadOptionsEmployee}
                    placeholder='Select Approval Level'
                    isDisabled={readOnly}
                    value={
                      item.approval_user_id !== ''
                        ? {
                            label: item.full_name,
                            value: item.approval_user_id,
                            approval_order_number: item.approval_order_number,
                          }
                        : null
                    }
                    onChange={(e: any) => handleInputChange(index, e, 'approval_user')}
                  />
                  {/* <DropdownEmployee
                    key={index}
                    placeholder='Select Approval Level'
                    currentValue={selectedEmployee}
                    onValueChange={(e: any) => handleInputChange(index, e, 'approval_user')}
                    isDisabled={Boolean(readOnly)}
                  /> */}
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
          )
        })}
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

export {ApprovalConfigurationFormLevel}
