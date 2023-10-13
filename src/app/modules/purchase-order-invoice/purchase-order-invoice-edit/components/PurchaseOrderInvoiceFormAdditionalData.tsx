import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { KTIcon } from '@/_metronic/helpers'

const initialForm = {
    totalCostsPartner: 0,
    item: '',
    amount: 0,
    tax: 0,
    vat: 0,
    description: '',
}

const PurchaseOrderInvoiceFormAdditionalData: FC = () => {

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
        if (formData.items.length == 1) {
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
            <div className='card card-flush py-4 mt-9'>
                <div className='card-header'>
                    <div className='card-title'>
                        <h2>Additional</h2>
                    </div>
                </div>
                <div className='card-body pt-0'>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row'>
                            <div className='col-10'>
                                <div className='row'>
                                    <div className='col-2 mb-10'>
                                        <InputGroup
                                            type='number'
                                            label='Total Costs Partner'
                                            required={false}
                                            // isValid={!Boolean(errors?.basic_salary)}
                                            // errorMessage={errors?.basic_salary}
                                            value={item.totalCostsPartner}
                                            onChange={(value) => handleInputChange(index, value, 'totalCostsPartner')}
                                        // onBlur={handleBlur('name')}
                                        // readOnly={isReadOnly}
                                        />
                                    </div>
                                    <div className='col-2 mb-10'>
                                        <InputGroup
                                            type='text'
                                            label='Item'
                                            value={item.item}
                                            onChange={(value) => handleInputChange(index, value, 'item')}
                                        />
                                    </div>
                                    <div className='col-2 mb-10'>
                                        <InputGroup
                                            type='number'
                                            label='Amount'
                                            value={item.amount}
                                            onChange={(value) => handleInputChange(index, value, 'amount')}
                                        />
                                    </div>
                                    <div className='col-2 mb-10'>
                                        <InputGroup
                                            type='number'
                                            label='Tax'
                                            value={item.tax}
                                            onChange={(value) => handleInputChange(index, value, 'tax')}
                                        />
                                    </div>
                                    <div className='col-2 mb-10'>
                                        <InputGroup
                                            type='number'
                                            label='VAT'
                                            value={item.vat}
                                            onChange={(value) => handleInputChange(index, value, 'vat')}
                                        />
                                    </div>
                                    <div className='col-2'>
                                        <InputTextAreaGroup
                                            label='Description'
                                            value={item.description}
                                            onChange={(value) => handleInputChange(index, value, 'description')}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className='col-2 d-flex justify-content-center align-items-center'>
                                <button
                                    type='button'
                                    data-repeater-delete=''
                                    onClick={() => handleRemoveItem(index)}
                                    className='btn btn-sm btn-light-danger'
                                >
                                    <KTIcon iconName='cross' className='fs-1' />
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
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
                    </button>
                </div>
            </div>
        </>
    )
}

export { PurchaseOrderInvoiceFormAdditionalData }
