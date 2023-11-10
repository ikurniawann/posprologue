import { useEffect, useState } from 'react'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { initialFilter } from '../../human-resources/employee/core/_models'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
type Props = {
    readOnly?: boolean
}

const initialForm = {
    socmed: '',
    username: '',
    url: '',
}

const optionsLevel = [
    { value: 'Instagram', label: 'Dummy 1' },
    { value: 'Tiktok', label: 'Dummy 2' },
    { value: 'LinkedIn', label: 'Dummy 3' },
]

const loadEmployee = async (inputValue: any) => {
    try {
      const requestBody = initialFilter;
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.limit = 50;
      const data = await getEmployeeDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

const ApprovalConfigurationFormLevel: React.FC<Props> = ({ readOnly }) => {

    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });

    const handleRemoveItem = (index) => {
        if (formData.items.length === 1) {
            setFormData({
                items: [initialForm],
            });
            return;
        }
        const updatedItems = [...formData.items];
        updatedItems.splice(index, 1); // Remove the item at the specified index
        setFormData({
            ...formData,
            items: updatedItems,
        });
    };


    useEffect(() => {
    }, [])

    return (
        <> 
            <div className='col-12'>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row'>
                            <div className={`col-10`}>
                                    <div className='col-12 mb-4'>
                                        <label className='form-label'>{`Approval Level ${index + 1}`}</label>
                                        <DropdownAsyncSelect
                                            loadOptions={loadEmployee}
                                            placeholder='Select Approval Level'
                                            isDisabled={readOnly}
                                        />
                                    </div>
                            </div>
                            {!readOnly && index > 0 && <div className='col-1 d-flex justify-content-center align-items-center'>
                                <button
                                    className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
                                    type='button'
                                    onClick={() => handleRemoveItem(index)}
                                >
                                    <KTIcon iconName='trash' className='fs-2x text-danger' />
                                </button>
                            </div>}
                        </div>
                    ))}
                    {!readOnly && 
                        <button 
                            type='button'
                            data-repeater-create=''
                            className='btn btn-sm btn-light-primary' 
                            onClick={() => {
                                setFormData({
                                    ...formData,
                                    items: [...formData.items, initialForm],
                            });
                        }}>
                        <i className='ki-duotone ki-plus fs-2'></i>Add More
                    </button>}
                </div>
        </>
    )
}

export { ApprovalConfigurationFormLevel }
