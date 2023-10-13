import { useEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

type Props = {
    readOnly: boolean
}

const initialForm = {
    socmed: '',
    username: '',
    url: '',
}

const optionsSocmed = [
    { value: 'Instagram', label: 'Instagram' },
    { value: 'Tiktok', label: 'Tiktok' },
    { value: 'LinkedIn', label: 'LinkedIn' },
]

const EmployeeFormSocmed: React.FC<Props> = ({ readOnly }) => {

    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });


    const handleInputChange = (index, value, name: string) => {
        const updatedItems = [...formData.items];
        const current = updatedItems[index];

        updatedItems[index] = { ...current, [name]: value.target.value }; // Update the value at the specified index
        setFormData({
            ...formData,
            items: updatedItems,
        });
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
    };


    useEffect(() => {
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
                                    // value={values.gender ? { label: values.gender, value: values.gender } : null}
                                    // onChange={(e: any) => setValues({ ...values, gender: e.label })}
                                    />
                                </div>
                                <div className='col-4 mb-10'>
                                    <InputGroup
                                        type='text'
                                        label='Username'
                                        value={item.username}
                                        readOnly={readOnly}
                                        onChange={(value) => handleInputChange(index, value, 'username')}
                                    />
                                </div>
                                <div className='col-4 mb-10'>
                                    <InputGroup
                                        type='text'
                                        label='Url'
                                        value={item.url}
                                        readOnly={readOnly}
                                        onChange={(value) => handleInputChange(index, value, 'url')}
                                    />
                                </div>
                            </div>
                        </div>
                        {!readOnly && <div className='col-2 d-flex justify-content-center align-items-center'>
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
                        type='submit'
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
