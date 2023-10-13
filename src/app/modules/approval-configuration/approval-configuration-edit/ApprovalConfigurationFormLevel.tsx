import { useEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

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
            <div className='card card-flush py-4'>
                <div className='card-header'>
                    <div className='card-title'>
                        <h2>Approval Level</h2>
                    </div>
                </div>
                <div className='card-body pt-0 mt-7'>
                <div className='col-12 mb-10'>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row'>
                            <div className={`col-4`}>
                                    <div className='col-12 mb-10'>
                                        <label className='form-label'>{`Approval Level ${index + 1}`}</label>
                                        <DropdownSelect
                                            options={optionsLevel}
                                            placeholder='Select Approval Level'
                                            isDisabled={readOnly}
                                        />
                                    </div>
                            </div>
                            {!readOnly && <div className='col-1 d-flex justify-content-center align-items-center'>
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
                    {!readOnly && <button type='submit' className='btn btn-primary' onClick={() => {
                        setFormData({
                            ...formData,
                            items: [...formData.items, initialForm],
                        });
                    }}>
                        Add Approver
                    </button>}
                </div>
                </div>
            </div>
        </>
    )
}

export { ApprovalConfigurationFormLevel }
