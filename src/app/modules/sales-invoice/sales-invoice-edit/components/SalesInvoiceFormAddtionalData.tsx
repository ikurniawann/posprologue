import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { CurrencyInput } from '@/_metronic/partials/content/currency-input/CurrencyInput'

type Props = {
    readOnly?: boolean,
    currents?: any,
    onChange?: any,
}

const initialForm = {
    totalCostsPartner: 0,
    item: '',
    amount: 0,
    tax: 0,
    vat: 0,
    description: '',
}

const optionsItem = [
    { value: 'Revenue Share to Outlet', label: 'Revenue Share to Outlet' },
    { value: 'Revenue Share to Hotel', label: 'Revenue Share to Hotel' },
    { value: 'Service Charge to Outlet', label: 'Service Charge to Outlet' },
    { value: 'Service Charge to Hotel', label: 'Service Charge to Hotel' },
]

function replaceSymbolsToString(str, parse?: boolean) {
    // Match any non-alphanumeric character (including spaces)
    const regex = /\W/g
    const regexAlfa = /[a-zA-Z]/g
    return parse ? Number(str.replaceAll('.', 'a').replace(regex, '').replaceAll('a', '.')) : str.replaceAll('.', 'a').replace(regex, '').replaceAll('a', '.').replace(regexAlfa, '');
}

const SalesInvoiceFormAddtionalData: React.FC<Props> = ({ readOnly, currents, onChange }) => {

    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });


    const handleInputChange = (index, value, name: string) => {
        const updatedItems = [...formData.items];
        let current = updatedItems[index];

        // let vat = name === 'tax' ? replaceSymbolsToString(value?.target?.value ?? '0') + replaceSymbolsToString(current?.amount?.toString() ?? '0', true) : name === 'amount' ? replaceSymbolsToString(value?.target?.value ?? '0', true) + replaceSymbolsToString(current?.tax?.toString() ?? '0', true) : replaceSymbolsToString(current?.amount?.toString() ?? '0', true) + replaceSymbolsToString(current?.tax?.toString() ?? '0', true);
        // if (isNaN(vat)) {
        //     vat = 0
        // }
        const vat = 0

        updatedItems[index] = {
            ...current, [name]: name === 'item' ? value :
                value.target.value, vat: vat
            // name === 'tax' ? parseInt(value?.target?.value ?? '0') : value.target.value, vat: vat
        }; // Update the value at the specified index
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
    }, [currents])

    return (
        <>
            <div className='card card-flush py-4'>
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
                                    <div className='col-3 mb-2'>
                                        {index === 0 && <label className='form-label'>Item</label>}
                                        <DropdownSelect
                                            options={optionsItem}
                                            placeholder='Select Item'
                                            isDisabled={readOnly}
                                            value={
                                                item.item
                                                    ? {
                                                        label:
                                                            item.item?.charAt(0)?.toUpperCase() +
                                                            item.item?.slice(1),
                                                        value: item.item,
                                                    }
                                                    : null
                                            }
                                            onChange={(e: any) => {
                                                handleInputChange(index, e.value, 'item')
                                            }}
                                        />
                                    </div>
                                    <div className='col-2 mb-2'>
                                        <CurrencyInput
                                            label={index === 0 ? 'Item Amount' : null!}
                                            value={item.amount}
                                            readOnly={readOnly}
                                            disabled={readOnly}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'amount')}
                                        />
                                    </div>
                                    <div className='col-2 mb-2'>
                                        <CurrencyInput
                                            label={index === 0 ? 'Tax' : null!}
                                            value={item.tax}
                                            readOnly={readOnly}
                                            disabled={readOnly}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'tax')}
                                        />
                                    </div>
                                    <div className='col-2 mb-2'>
                                        <CurrencyInput
                                            label={index === 0 ? 'Subtotal' : null!}
                                            value={replaceSymbolsToString((item?.amount ?? 0).toString(), true) + replaceSymbolsToString((item?.tax ?? 0).toString(), true)}
                                            required={false}
                                            readOnly
                                            disabled={readOnly}
                                        // onChange={(value) => handleInputChange(index, value, 'vat')}
                                        />
                                    </div>
                                    <div className='col-3 mb-2'>
                                        <InputTextAreaGroup
                                            label={index === 0 ? 'Description' : null!}
                                            value={item.description}
                                            readOnly={readOnly}
                                            disabled={readOnly}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'description')}
                                        />
                                    </div>
                                </div>
                            </div>
                            {!readOnly && index > 0 && <div className='col-2 d-flex justify-content-center align-items-center'>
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
                    {!readOnly && <button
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
            </div>
        </>
    )
}

export { SalesInvoiceFormAddtionalData }
