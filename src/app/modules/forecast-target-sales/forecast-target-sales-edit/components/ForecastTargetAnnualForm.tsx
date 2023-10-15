import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { KTIcon } from '@/_metronic/helpers'

const initialForm = {
    totalCostsPartner: 0,
    item: 'Label',
    sales: 0,
    treatment: 0,
}

const ForecastTargetAnnualForm: FC = () => {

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


    useEffect(() => {
    }, [])

    return (
        <>
            <div className='card card-flush py-4'>
                <div className='card-header'>
                    <div className='card-title'>
                        <h2>Additional</h2>
                    </div>
                </div>
                <div className='card-body pt-0'>
                    <div className='row'>
                        <div className='d-flex col-3 align-items-center'>
                            <input className='form-check-input me-3' type="checkbox" value="check" name="check" />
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
                        <div key={index} className='row mt-5'>
                            <div className='col-12'>
                                <div className='row'>
                                    <div className='d-flex col-3 mb-10 align-items-center'>
                                        <input className='form-check-input me-3' type="checkbox" value="check" name="check" />
                                        <label className={`form-label`}>{item.item}</label>
                                    </div>
                                    <div className='col-3 mb-10'>
                                        <input
                                            type={'number'}
                                            name={'sales'}
                                            className='form-control mb-2'
                                            placeholder={'Sales'}
                                            value={item.sales}
                                            onChange={(value) => handleInputChange(index, value, 'sales')}
                                        />
                                    </div>
                                    <div className='col-1 mb-10' />
                                    <div className='col-3 mb-10'>
                                        <input
                                            type={'number'}
                                            name={'treatment'}
                                            className='form-control mb-2'
                                            placeholder={'Treatment'}
                                            value={item.treatment}
                                            onChange={(value) => handleInputChange(index, value, 'treatment')}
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
