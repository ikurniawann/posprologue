import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {FormikProvider, useFormik} from 'formik'
import {useState} from 'react'
import {BillOfMaterial, Process, ProductionRawMaterialInHouseProcessForm} from '../../core/_models'
import {collectionInitialValue, collectionScheme} from '../../core/_scheme'
import ProductionRawMaterialInHouseProcessAddTable from './ProductionRawMaterialInHouseProcessAddTable'
import {processOptions} from '../../core/_dummy'
import {formatRupiah} from '@/app/utils'
import {set} from 'lodash'

const ProductionRawMaterialInHouseProcessAddForm = () => {
  const [processList, setProcessList] = useState<Process[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [wizardInitiate, setWizardInitiate] = useState(false)
  const [basedBill, setBasedBill] = useState(true)
  const [manualBill, setManualBill] = useState<BillOfMaterial[]>([])

  const formik = useFormik<ProductionRawMaterialInHouseProcessForm>({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      console.log(values)
    },
  })

  const handleAddProcess = () => {
    const newProcess: Process = {
      name: '',
      supplier: '',
      pic: '',
      start_date: '',
      end_date: '',
      bill_of_material: [],
      overhead: [],
      additional_cost: 0,
    }
    setProcessList([...processList, newProcess])
  }

  const handleAddManualBill = () => {
    const newBill: BillOfMaterial = {
      name: '',
      qty: 0,
      unit: '',
      price: 0,
      subtotal: 0,
    }
    setManualBill([...manualBill, newBill])
  }

  const handleProcessChange = (selectedOption: any, index: number) => {
    const value = selectedOption ? selectedOption.value : '' // Adjusting for potentially null value if clearable
    const updatedProcesses = processList.map((process, idx) =>
      idx === index ? {...process, name: value} : process
    )
    setProcessList(updatedProcesses)
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleNextStep = () => {
    if (currentStep < processList.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      console.log('Finalize or submit:', formik.values)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      setWizardInitiate(false)
      formik.setFieldValue('process', [])
      setManualBill([])
    }
  }

  console.log(formik.values)

  return (
    <FormikProvider value={formik}>
      <form className='form d-flex flex-column flex-lg-row'>
        {!wizardInitiate ? (
          <>
            <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
              <div className='card card-flush shadow-wit-2 py-4'>
                <div className='card-header'>
                  <div className='card-title'>
                    <h2>Product Information</h2>
                  </div>
                </div>
                <div className='card-body pt-0'>
                  <div className='row'>
                    <div className='col-12 col-lg-6 mb-10'>
                      <label className='form-label'>Outlet</label>
                      <DropdownSelect placeholder='Select Outlet' isDisabled />
                    </div>
                    <div className='col-12 col-lg-6 mb-10'>
                      <label className='form-label'>Select Production Number</label>
                      <DropdownSelect placeholder='Select PIC' isDisabled />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Date</label>
                      <SingleDatePicker disabled />
                    </div>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Due Date</label>
                      <SingleDatePicker disabled />
                    </div>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Delivery Date</label>
                      <SingleDatePicker disabled />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-12 mb-10'>
                      <label className='form-label'>Status Priority</label>
                      <DropdownSelect placeholder='Select Priority' isDisabled />
                    </div>
                  </div>
                </div>
                <div className='card-body'>
                  <ProductionRawMaterialInHouseProcessAddTable />
                </div>
                <div className='card-body'>
                  {processList.map((process, index) => (
                    <div key={index} className='mb-3'>
                      <DropdownSelect
                        options={processOptions.filter(
                          (option) => !processList.map((p) => p.name).includes(option.value)
                        )}
                        placeholder='Select Process'
                        value={
                          processList[index].name
                            ? {label: processList[index].name, value: processList[index].name}
                            : null
                        }
                        onChange={(selectedOption: OptionType) =>
                          handleProcessChange(selectedOption, index)
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className='card-body'>
                  <div className='row'>
                    <div className='d-flex justify-content-between'>
                      <button type='button' className='btn btn-primary' onClick={handleAddProcess}>
                        Add Process
                      </button>
                      {processList.length > 0 && (
                        <button
                          type='submit'
                          className='btn btn-warning'
                          onClick={() => setWizardInitiate(true)}
                        >
                          Next
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush shadow-wit-2 py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>Product Information</h2>
                </div>
              </div>
              <div className='card-body'>
                <div className='d-flex justify-content-center mb-5'>
                  <div className='w-50'>
                    <hr />
                  </div>
                  <div className='text-center d-inline w-25 border border-1'>
                    <h5 className='mb-0 p-2 text-uppercase text-bold'>
                      {processList[currentStep].name}
                    </h5>
                  </div>
                  <div className='w-50'>
                    <hr />
                  </div>
                </div>
                <div className='row'>
                  <div className='col-12 col-lg-6'>
                    <div className='mb-3'>
                      <label>Supplier</label>
                      <DropdownSelect placeholder='Select Supplier' />
                    </div>
                  </div>
                  <div className='col-12 col-lg-6'>
                    <div className='mb-3'>
                      <label>PIC Process</label>
                      <DropdownSelect placeholder='Select Supplier' />
                    </div>
                  </div>
                  <div className='col-12 col-lg-6'>
                    <div className='mb-3'>
                      <label className='form-label'>Start Date</label>
                      <SingleDatePicker />
                    </div>
                  </div>
                  <div className='col-12 col-lg-6'>
                    <div className='mb-3'>
                      <label className='form-label'>Due Date</label>
                      <SingleDatePicker />
                    </div>
                  </div>
                  <div className='col-12'>
                    <div className='my-5'>
                      <div className='form-check form-switch form-check-custom form-check-solid gap-2'>
                        <label className='form-check-label ms-0'>Manual Entry</label>
                        <input
                          className='form-check-input cursor-pointer'
                          type='checkbox'
                          value=''
                          checked={basedBill}
                          onChange={() => setBasedBill(!basedBill)}
                        />
                        <label className='form-check-label ms-0'>Based on Bill of Material</label>
                      </div>
                    </div>
                    <table
                      className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                      id='production-raw-material-in-house-table'
                    >
                      <thead>
                        <tr>
                          <th>No</th>
                          <th className='whitespace-nowrap'>Raw Material</th>
                          <th className='whitespace-nowrap'>Quantity</th>
                          <th className='whitespace-nowrap'>Price</th>
                          <th className='whitespace-nowrap'>Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {basedBill && formik.values.bill_of_material
                          ? formik.values.bill_of_material.map((raw, index) => (
                              <tr>
                                <td className='w-50px'>{index + 1}</td>
                                <td className='w-225px'>{raw.name}</td>
                                <td className='w-225px'>
                                  {raw.qty} {raw.unit}
                                </td>
                                <td className='w-225px'>{formatRupiah(raw.price || 0)}</td>
                                <td className='w-225px'>{formatRupiah(raw.subtotal || 0)}</td>
                              </tr>
                            ))
                          : manualBill.map((raw, index) => (
                              <tr>
                                <td className='w-50px'>{index + 1}</td>
                                <td className='w-225px'>{raw.name}</td>
                                <td className='w-225px'>
                                  {raw.qty} {raw.unit}
                                </td>
                                <td className='w-225px'>{formatRupiah(raw.price || 0)}</td>
                                <td className='w-225px'>{formatRupiah(raw.subtotal || 0)}</td>
                              </tr>
                            ))}
                      </tbody>
                    </table>
                    {!basedBill && (
                      <button
                        type='button'
                        className={`btn btn-primary my-4`}
                        onClick={handleAddManualBill}
                      >
                        Add Raw Material
                      </button>
                    )}
                  </div>
                </div>
                <div className='d-flex justify-content-end gap-2 mt-5'>
                  <button
                    type='button'
                    className={`btn btn-${currentStep <= 0 ? 'secondary' : 'danger'}`}
                    onClick={handlePreviousStep}
                  >
                    {currentStep <= 0 ? 'Cancel' : 'Previous'}
                  </button>
                  <button
                    type='button'
                    className={`btn btn-${
                      currentStep >= processList.length - 1 ? 'success' : 'primary'
                    }`}
                    onClick={handleNextStep}
                  >
                    {currentStep >= processList.length - 1 ? 'Finish' : 'Next'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </FormikProvider>
  )
}

export default ProductionRawMaterialInHouseProcessAddForm
