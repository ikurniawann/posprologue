import { FC, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, KTIcon, KTSVG, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
// import { ForecastTargetSalesFormAddtionalData } from './ForecastTargetSalesFormAddtionalData'
// import { ForecastTargetSalesFormDiscount } from './ForecastTargetSalesFormDiscount'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { useDropzone } from 'react-dropzone'
import { ForecastTargetAnnualForm } from './ForecastTargetAnnualForm'

const optionsStatusInvoice = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Active', label: 'Active' },
  { value: 'Partial', label: 'Partial' },
  { value: 'Payment Completed', label: 'Payment Completed' },
  { value: 'Canceled', label: 'Canceled' },
  { value: 'Deleted', label: 'Deleted' },
]


const loadOutlet = async (inputValue: any) => {
  try {
    const requestBody = initialFilterOutlet;
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 50;
    const data = await getOutletDropdown(requestBody);

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }));

    return options;
  } catch (error) {
    console.error(error);
    return [];
  }
};

const ForecastTargetSalesForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()
  const [files, setFiles] = useState([])
  const [configuration, setConfiguration] = useState(true)

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])


  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const { getInputProps } = useDropzone({ onDrop })

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='row'>
          <div className='col-3'>
            <div className='card card-flush'>
              <div className='card-body pt-0 mt-7 mb-4'>
                <label className='required form-label'>Please select your configuration</label>
                <div className='mt-5'>
                  <input className='form-check-input me-1' type="radio" value="annual" name="annual" checked={configuration} onChange={() => setConfiguration(true)} /> Annual Target
                  <input className='form-check-input me-1' style={{ marginLeft: 5, }} type="radio" value="monthly" name="monthly" checked={!configuration} onChange={() => setConfiguration(false)} /> Monthly Target
                </div>
              </div>
            </div>
          </div>
          <div className='col-9'>
            <div className='card card-flush'>
              <div className='card-body pt-0 mt-7'>
                <div className='row'>
                  <div className='col-3'>
                    <label className='form-label'>Select Outlet</label>
                    <DropdownAsyncSelect
                      loadOptions={loadOutlet}
                      placeholder='-'
                    // isDisabled={isView}
                    // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                    // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                    />
                  </div>
                  <div className='col-2'>
                    <label className='form-label'>Select Period</label>
                    <DropdownSelect
                      options={optionsStatusInvoice}
                      placeholder='-'
                    // isDisabled={isView}
                    // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                    // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                    />
                  </div>
                  <div className='col-3'>
                    <InputGroup
                      type='number'
                      label='Sales Target'
                      placeholder='-'
                    // value={item.item}
                    // onChange={(value) => handleInputChange(index, value, 'item')}
                    />
                  </div>
                  <div className='col-2'>
                    <InputGroup
                      type='number'
                      label='Treatments Target'
                      placeholder='-'
                    // value={item.item}
                    // onChange={(value) => handleInputChange(index, value, 'item')}
                    />
                  </div>
                  <div className='d-flex col-2 justify-content-center align-items-center'>
                    {configuration && <button className='btn btn-light-primary align-items-center'>Generate</button>}
                    {!configuration && <button className='btn btn-primary align-items-center'>Submit</button>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {configuration && <ForecastTargetAnnualForm />}
        {isView !== 'true' && configuration && (
          <div className='d-flex justify-content-end'>
            <button className='btn btn-primary'>Submit</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { ForecastTargetSalesForm }
