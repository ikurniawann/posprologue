import { FC, useEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'


type Props = {
    readOnly?: boolean,
    currents?: any,
    onChange?: any,
}

const initialForm = {
    account_id: '',
    account_name: '',
    debit: 0,
    credit: 0,
    remarks: '',
}

const loadCoa = async (inputValue: any) => {
    try {
        const requestBody = initialFilterCOA;
        requestBody!.filter!.set_account_name = inputValue !== ''
        requestBody!.filter!.account_name = inputValue
        requestBody!.limit = 50;
        const data = await getCoaDropdown(requestBody);

        // Transform data to options format expected by react-select
        const options = data.response?.data?.map((item) => ({
            value: item.id,
            label: item?.account_name?.en,
            // label: item.account_name?.en, 
        }));

        return options;
    } catch (error) {
        console.error(error);
        return [];
    }
};

const JournalEntryFormAddtionalData: React.FC<Props> = ({ readOnly, currents, onChange }) => {

    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });

    const handleInputChange = (index, value, name: string) => {
        const updatedItems = [...formData.items];
        const current = updatedItems[index];

        if (name === 'account_id') {
            updatedItems[index] = {
                ...current,
                account_id: value.value,
                account_name: value.label,
            }; // Update the value at the specified index
        } else {
            updatedItems[index] = {
                ...current,
                [name]: name === 'debit' || name === 'credit' ?
                    parseInt(value.target.value) :
                    value.target.value
            }; // Update the value at the specified index
        }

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
                        <h2>Data Entry</h2>
                    </div>
                </div>
                <div className='card-body pt-0'>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row'>
                            <div className='col-10'>
                                <div className='row'>
                                    <div className={`col-4 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                                        {index === 0 && <label className='form-label'>Account</label>}
                                        <DropdownAsyncSelect
                                            loadOptions={loadCoa}
                                            placeholder='Select Account'
                                            value={item.account_id !== '' ? { label: item.account_name, value: item.account_id } : null}
                                            onChange={(e: any) => handleInputChange(index, e, 'account_id')}
                                        />
                                    </div>
                                    <div className={`col-2 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='number'
                                            label={index === 0 ? 'Debit' : null!}
                                            value={item.debit}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'debit')}
                                        />
                                    </div>
                                    <div className={`col-2 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='number'
                                            label={index === 0 ? 'Credit' : null!}
                                            value={item.credit}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'credit')}
                                        />
                                    </div>
                                    <div className={`col-4 ${index === 0 ? 'mb-2' : 'mb-2'}`}>
                                        <InputGroup
                                            type='text'
                                            label={index === 0 ? 'Remarks' : null!}
                                            value={item.remarks}
                                            required={false}
                                            onChange={(value) => handleInputChange(index, value, 'remarks')}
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
