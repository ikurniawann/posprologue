import { FC, useEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

const initialForm = {
    totalCostsPartner: 0,
    item: '',
    amount: 0,
    tax: 0,
    vat: 0,
    description: '',
}

const optionsAccount = [
    { value: 'instagram', label: 'Account 1' },
    { value: 'tiktok', label: 'Account 2' },
    { value: 'linkedIn', label: 'Account 3' },
]

const JournalEntryFormAddtionalData: FC = () => {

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
            <div className='card card-flush py-4'>
                <div className='card-header'>
                    <div className='card-title'>
                        <h2>Data Entry</h2>
                    </div>
                </div>
                <div className='card-body pt-0'>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row'>
                            <div className='col-10'>
                                <div className='row'>
                                    <div className={`col-4 ${index === 0? 'mb-2' : 'mb-2'}`}>
                                    {index === 0 && <label className='form-label'>Account</label>}
                                    <DropdownSelect
                                        options={optionsAccount}
                                        placeholder='Select Account'
                                        // isDisabled={readOnly}
                                        // value={item.platform ? { label: optionsSocmed.find((x) => x.value === item.platform)?.label, value: item.platform } : null}
                                        // onChange={(e: any) => handleInputChange(index, e.value, 'platform')}
                                    />
                                    </div>
                                    <div className={`col-2 ${index === 0? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='number'
                                            label={index === 0 ? 'Debit' : null!}
                                            value={item.amount}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'amount')}
                                        />
                                    </div>
                                    <div className={`col-2 ${index === 0? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='number'
                                            label={index === 0 ? 'Credit' : null!}
                                            value={item.tax}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'tax')}
                                        />
                                    </div>
                                    <div className={`col-4 ${index === 0? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='text'
                                            label={index === 0 ? 'Remarks' : null!}
                                            // value={item.vat}
                                            required={false}
                                            // onChange={(value) => handleInputChange(index, value, 'vat')}
                                        />
                                    </div>
                                </div>
                            </div>
                            {index > 0 && <div className='col-2 d-flex justify-content-left align-items-center mb-2'>
                                <button
                                    type='button'
                                    data-repeater-delete=''
                                    onClick={() => handleRemoveItem(index)}
                                    className='btn btn-sm btn-light-danger'
                                >
                                    <KTIcon iconName='cross' className='fs-1' />
                                    {/* Delete */}
                                </button>
                            </div>}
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
                            });
                        }}
                    >
                        <i className='ki-duotone ki-plus fs-2'></i>Add More
                    </button>
                </div>
            </div>
        </>
    )
}

export { JournalEntryFormAddtionalData }
