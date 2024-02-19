import { ChangeEvent, FC, useEffect, useState } from 'react'

type Props = {
    salesTarget?: number,
    treatmentTarget?: number,
    onChange?: any,
}

const initialForm = {
    month: 1,
    checked: true,
    item: 'January',
    remarks: '',
    sales_target: 0,
    product_quantity_target: 0,
}

const ForecastTargetAnnualForm: FC<Props> = ({ salesTarget, treatmentTarget, onChange }) => {

    const [selectedAll, setSelectedAll] = useState(true);
    const [formData, setFormData] = useState({
        // Initialize formData with an empty list
        items: [initialForm],
    });


    const handleInputChange = (index: number, value: ChangeEvent<HTMLInputElement>, name: string) => {
        const updatedItems = [...formData.items];
        const current = updatedItems[index];

        updatedItems[index] = { ...current, [name]: value.target.value }; // Update the value at the specified index
        setFormData({
            ...formData,
            items: updatedItems,
        });
        onChange(updatedItems.filter((item) => item.checked))
    };

    const handleSelectAll = () => {
        setSelectedAll(!selectedAll);
        const newData = formData.items.map((item) => {
            item.checked = !selectedAll;
            return item;
        });
        setFormData({
            items: newData
        })
        onChange(newData.filter((item) => item.checked))
    };

    const handleCheckedChange = (index: number, value: boolean, name: string) => {
        const updatedItems = [...formData.items];
        const current = updatedItems[index];

        updatedItems[index] = { ...current, [name]: value }; // Update the value at the specified index
        setFormData({
            ...formData,
            items: updatedItems,
        });
        setSelectedAll(updatedItems.filter((item) => item.checked).length===12);
        onChange(updatedItems.filter((item) => item.checked))
    };


    useEffect(() => {
        const monthsData = [
            {
                month: 1,
                checked: true,
                item: 'January',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 2,
                checked: true,
                item: 'February',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 3,    
                checked: true,
                item: 'March',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 4,
                checked: true,
                item: 'April',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 5,
                checked: true,
                item: 'May',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 6,    
                checked: true,
                item: 'June',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 7,    
                checked: true,
                item: 'Jule',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 8,
                checked: true,
                item: 'August',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 9,
                checked: true,
                item: 'September',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 10,    
                checked: true,
                item: 'October',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 11,
                checked: true,
                item: 'November',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
            {
                month: 12,
                checked: true,
                item: 'December',
                sales_target: salesTarget! / 12,
                product_quantity_target: treatmentTarget! / 12,
                remarks: '',
            },
        ]
        setFormData({ items: monthsData })
        onChange(monthsData)
        setSelectedAll(true);
    }, [salesTarget, treatmentTarget])
    
    // useEffect(() => {
    //     onChange(formData.items.filter((item) => item.checked))
    // }, [formData, onChange, salesTarget, treatmentTarget])

    return (
        <>
            <div className='card card-flush py-4'>
                <div className='card-header'>
                    <div className='card-title'>
                        <h2>Data Entry</h2>
                    </div>
                </div>
                <div className='card-body pt-0'>
                    <div className='row'>
                        <div className='d-flex col-3 align-items-center'>
                            <input 
                                className='form-check-input me-3' 
                                type="checkbox" 
                                value="check" 
                                name="check" 
                                defaultChecked={true}
                                checked={selectedAll} 
                                onChange={handleSelectAll}
                                 />
                            <label className={`form-label`}>Select All</label>
                        </div>
                        <div className='col-3'>
                            <label className={`form-label`}>Sales</label>
                        </div>
                        <div className='col-1' />
                        <div className='col-3'>
                            <label className={`form-label`}>Treatment</label>
                        </div>
                    </div>
                    {formData.items.map((item, index) => (
                        <div key={index} className='row mt-3'>
                            <div className='col-12'>
                                <div className='row'>
                                    <div className='d-flex col-3  align-items-center'>
                                        <input
                                            className='form-check-input me-3'
                                            type="checkbox"
                                            value="check"
                                            name="check"
                                            defaultChecked={false}
                                            checked={item.checked}
                                            onChange={() => handleCheckedChange(index, !item.checked, 'checked')}
                                             />
                                        <label
                                            className={`form-label`}>
                                            {item.item}
                                        </label>
                                    </div>
                                    <div className='col-3 '>
                                        <input
                                            type={'number'}
                                            name={'sales'}
                                            className='form-control mb-2'
                                            placeholder={'Sales'}
                                            value={item.sales_target}
                                            onChange={(value) => handleInputChange(index, value, 'sales_target')}
                                        />
                                    </div>
                                    <div className='col-1 ' />
                                    <div className='col-3 '>
                                        <input
                                            type={'number'}
                                            name={'product_quantity_target'}
                                            className='form-control mb-2'
                                            placeholder={'Treatment'}
                                            value={item.product_quantity_target}
                                            onChange={(value) => handleInputChange(index, value, 'product_quantity_target')}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export { ForecastTargetAnnualForm }
