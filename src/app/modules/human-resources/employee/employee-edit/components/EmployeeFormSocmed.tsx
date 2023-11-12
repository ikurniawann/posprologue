import { useEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

type Props = {
    readOnly: boolean,
    currents?: any,
    onChange?: any,
}

const initialForm = {
    platform: '',
    usernames: '',
    url: '',
}

const optionsSocmed = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'tiktok', label: 'Tiktok' },
    { value: 'linkedIn', label: 'LinkedIn' },
]

const EmployeeFormSocmed: React.FC<Props> = ({ readOnly, currents, onChange }) => {

    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });

    const handleInputChange = (index: string | number, value: any, name: string) => {
        const updatedItems = [...formData.items];
        const current = updatedItems[index];

        updatedItems[index] = { ...current, [name]: name === 'platform' ? value : value.target.value }; // Update the value at the specified index
        setFormData({
            ...formData,
            items: updatedItems,
        });
        onChange(updatedItems)
    };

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
        onChange(updatedItems)
    };

    useEffect(() => {
        if (currents && currents.length > 0) {
            setFormData({ items: currents })
        } else {
            setFormData({ items: [initialForm] })
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>

            <div className='col-12 mb-10'>
                {formData.items.map((item, index) => (
                    <div key={index} className='row'>
                        <div className={readOnly ? 'col-12' : `col-10`}>
                            <div className='row'>
                                <div className='col-4 mb-10'>
                                    <label className='form-label'>Social Media</label>
                                    <DropdownSelect
                                        options={optionsSocmed}
                                        placeholder='Select Social Media'
                                        isDisabled={readOnly}
                                        value={item.platform ? { label: optionsSocmed.find((x) => x.value === item.platform)?.label, value: item.platform } : null}
                                        onChange={(e: any) => handleInputChange(index, e.value, 'platform')}
                                    /> 
                                </div>
                                <div className='col-4 mb-10'>
                                    <InputGroup
                                        type='text'
                                        label='Username'
                                        required={false}
                                        value={item.usernames}
                                        readOnly={readOnly}
                                        onChange={(value) => handleInputChange(index, value, 'usernames')}
                                    />
                                </div>
                                <div className='col-4 mb-10'>
                                    <InputGroup
                                        type='text'
                                        label='Url'
                                        required={false}
                                        value={item.url}
                                        readOnly={readOnly}
                                        onChange={(value) => handleInputChange(index, value, 'url')}
                                    />
                                </div>
                            </div>
                        </div>
                        {!readOnly && index !== 0 && <div className='col-2 d-flex justify-content-center align-items-center'>
                            <button
                                type='button'
                                data-repeater-delete=''
                                onClick={() => handleRemoveItem(index)}
                                className='btn btn-sm btn-light-danger'
                            >
                                <KTIcon iconName='cross' className='fs-1' />
                                Delete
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
                        }}
                    >
                        <i className='ki-duotone ki-plus fs-2'></i>Add More
                    </button>}
            </div>
        </>
    )
}

export { EmployeeFormSocmed }
