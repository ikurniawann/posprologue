import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {FormikProps} from 'formik'
import moment from 'moment'
import React, {useEffect, useMemo} from 'react'
import {SingleValue} from 'react-select'
import {InHouseProcess} from '../../core/_models'
import {DropdownPic} from './DropdownPic'
import {DropdownRawMaterial} from './DropdownRawMaterial'
import {DropdownSupplier} from './DropdownSupplier'
import {DropdownOverhead} from './DropdownOverhead'

interface WizardProps {
  processList: InHouseProcess[]
  currentStep: number
  handlePreviousStep: () => void
  handleNextStep: () => void
  handleResetBomAndOverhead: () => void
  formik: FormikProps<any>
}

const ProductionRawMaterialInHouseProcessWizard: React.FC<WizardProps> = ({
  processList,
  currentStep,
  handlePreviousStep,
  handleNextStep,
  handleResetBomAndOverhead,
  formik,
}) => {
  const currentProcess: InHouseProcess = formik.values.process[currentStep]

  const handleChange = (updates: Partial<InHouseProcess>) => {
    const updatedProcesses = formik.values.process.map((process: any, index: number) =>
      index === currentStep ? {...process, ...updates} : process
    )
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleAddBom = () => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].bom.push({}) // Add a new bom object
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleRemoveBom = (index: number) => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].bom.splice(index, 1) // Remove the bom object at the specified index
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleAddOverhead = () => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].overhead.push({}) // Add a new overhead object
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleRemoveOverhead = (index: number) => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].overhead.splice(index, 1) // Remove the overhead object at the specified index
    formik.setFieldValue('process', updatedProcesses)
  }

  const formatThousand = (number: number): string => {
    return number.toLocaleString()
  }

  const calculateTotalBom = useMemo(() => {
    return formik.values.process.reduce((total, process) => {
      return (
        total +
        process.bom.reduce((sum, bom) => {
          return sum + (bom.qty_requirement * bom.raw_material_price || 0)
        }, 0)
      )
    }, 0)
  }, [formik.values.process])

  const calculateTotalQtyRequirement = useMemo(() => {
    return formik.values.process.reduce((total, process) => {
      return (
        total +
        process.bom.reduce((subTotal, item) => {
          return subTotal + (item.qty_requirement || 0)
        }, 0)
      )
    }, 0)
  }, [formik.values.process])

  const calculateTotalOverhead = useMemo(() => {
    return formik.values.process.reduce((total, process) => {
      return (
        total +
        process.overhead.reduce((sum, overhead) => {
          return sum + (calculateTotalQtyRequirement * overhead.overhead_cost_perqty || 0)
        }, 0)
      )
    }, 0)
  }, [formik.values.process])

  const calculateTotalCostCustom = useMemo(() => {
    return formik.values.process.reduce((total, process) => {
      return total + process.total_cost_custom
    }, 0)
  }, [formik.values.process])

  const calculateGrandTotal = useMemo(() => {
    return calculateTotalBom + calculateTotalOverhead + calculateTotalCostCustom
  }, [calculateTotalBom, calculateTotalOverhead + calculateTotalCostCustom])

  return (
    <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
      {currentStep < processList.length ? (
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Process Information</h2>
            </div>
          </div>
          <div className='card-body'>
            <div className='d-flex justify-content-center mb-5'>
              <div className='w-50'>
                <hr />
              </div>
              <div className='text-center d-inline w-25 border border-1'>
                <h5 className='mb-0 p-2 text-uppercase text-bold'>{currentProcess.process_name}</h5>
              </div>
              <div className='w-50'>
                <hr />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-6'>
                <div className='mb-3'>
                  <label>Supplier</label>
                  <DropdownSupplier
                    currentValue={
                      currentProcess.supplier_id
                        ? {label: currentProcess.supplier_name, value: currentProcess.supplier_id}
                        : null
                    }
                    onValueChange={(value: OptionType | SingleValue<OptionType> | null) => {
                      handleChange({
                        supplier_id: value?.value,
                        supplier_name: value?.label,
                      })
                    }}
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-3'>
                  <label>PIC Process</label>
                  <DropdownPic
                    currentValue={
                      currentProcess.pic_processing_id
                        ? {
                            label: currentProcess.pic_processing_name,
                            value: currentProcess.pic_processing_id,
                          }
                        : null
                    }
                    onValueChange={(value: OptionType | SingleValue<OptionType> | null) => {
                      handleChange({
                        pic_processing_id: value?.value,
                        pic_processing_name: value?.label,
                      })
                    }}
                  />
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-3'>
                  <label className='form-label'>Start Date</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <SingleDatePicker
                      startDate={moment().format('MM/DD/yyyy')}
                      onCallback={(date) => {
                        const formattedDate = moment(date).format('YYYY-MM-DD HH:mm:ss')
                        handleChange({start_date: formattedDate})
                      }}
                      placeholder='Select Join Date'
                      customInput={
                        <div className='position-relative w-100'>
                          <span className='form-control w-100 pe-10' style={{zIndex: 1}}>
                            {currentProcess.start_date
                              ? moment(currentProcess.start_date).format('DD MMMM yyyy')
                              : moment().format('DD MMMM yyyy')}
                          </span>
                          <input
                            type='text'
                            className='position-absolute form-control w-100 h-100 pe-10'
                            style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                            readOnly={true}
                          />
                        </div>
                      }
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </div>
              </div>
              <div className='col-12 col-lg-6'>
                <div className='mb-3'>
                  <label className='form-label'>Due Date</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <SingleDatePicker
                      startDate={moment().format('MM/DD/yyyy')}
                      onCallback={(date) => {
                        const formattedDate = moment(date).format('YYYY-MM-DD HH:mm:ss')
                        handleChange({due_date: formattedDate})
                      }}
                      minDate={
                        currentProcess.start_date ? moment(currentProcess.start_date) : moment()
                      }
                      placeholder='Select Join Date'
                      customInput={
                        <div className='position-relative w-100'>
                          <span className='form-control w-100 pe-10' style={{zIndex: 1}}>
                            {currentProcess.due_date
                              ? moment(currentProcess.due_date).format('DD MMMM yyyy')
                              : moment().format('DD MMMM yyyy')}
                          </span>
                          <input
                            type='text'
                            className='position-absolute form-control w-100 h-100 pe-10'
                            style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                            readOnly={true}
                          />
                        </div>
                      }
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </div>
              </div>
            </div>

            <div className='row my-2'>
              <div className='col-12'>
                <label>Bill of Material</label>
              </div>
              <div className='col-12'>
                <div className='table-responsive mb-5'>
                  <table className='table table-row-dashed align-midle'>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Sub-Total</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentProcess.bom.map((bomItem: any, index: number) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>
                            <DropdownRawMaterial
                              currentValue={
                                bomItem.raw_material_id
                                  ? {
                                      label: bomItem.raw_material_name,
                                      value: bomItem.raw_material_id,
                                    }
                                  : null
                              }
                              onValueChange={(
                                value: OptionType | SingleValue<OptionType> | null
                              ) => {
                                const updatedBom = [...currentProcess.bom]
                                updatedBom[index].raw_material_id = value?.value
                                updatedBom[index].raw_material_name = value?.label ?? ''
                                updatedBom[index].unit_large_id = value?.other?.large_unit_id ?? ''
                                updatedBom[index].unit_large_name =
                                  value?.other?.large_unit_name ?? ''
                                updatedBom[index].unit_type = 'large'
                                updatedBom[index].conversion = value?.other?.conversion ?? ''
                                handleChange({bom: updatedBom})
                              }}
                            />
                          </td>
                          <td className='min-w-250px'>
                            <div className='d-flex'>
                              <input
                                type='number'
                                className='form-control rounded-0 rounded-start'
                                value={bomItem.qty_requirement}
                                onChange={(e) => {
                                  const updatedBom = [...currentProcess.bom]
                                  updatedBom[index].qty_requirement = Number(e.target.value)
                                  updatedBom[index].qty_outstanding = 0
                                  updatedBom[index].qty_sent = 0
                                  handleChange({bom: updatedBom})
                                }}
                              />
                              {bomItem.unit_large_name ? (
                                <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25'>
                                  {bomItem.unit_large_name}
                                </span>
                              ) : (
                                <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25'>
                                  Unit
                                </span>
                              )}
                            </div>
                          </td>
                          <td className='min-w-250px'>
                            <div className='d-flex'>
                              <input
                                type='number'
                                className='form-control rounded-0 rounded-start'
                                value={bomItem.raw_material_price}
                                onChange={(e) => {
                                  const updatedBom = [...currentProcess.bom]
                                  updatedBom[index].raw_material_price = Number(e.target.value)
                                  handleChange({bom: updatedBom})
                                }}
                              />
                              <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25'>
                                IDR
                              </span>
                            </div>
                          </td>
                          <td className='min-w-250px'>
                            <div className='d-flex'>
                              <input
                                value={
                                  bomItem.qty_requirement
                                    ? formatThousand(
                                        bomItem.qty_requirement * bomItem.raw_material_price
                                      )
                                    : 0
                                }
                                className='form-control rounded-0 rounded-start'
                                disabled
                              />
                              <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25'>
                                IDR
                              </span>
                            </div>
                          </td>
                          <td className='min-w-250px'>
                            <button
                              type='button'
                              className='btn btn-danger'
                              onClick={() => handleRemoveBom(index)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    {currentProcess.bom.length > 0 && (
                      <tfoot>
                        <tr>
                          <td colSpan={3} scope='row' className='fw-bold text-center'>
                            Total
                          </td>
                          <td colSpan={3} className='text-center fw-bold'>
                            <div className='d-flex'>
                              <input
                                value={formatThousand(
                                  currentProcess.bom.reduce(
                                    (acc: number, curr: any) =>
                                      acc +
                                      (curr.qty_requirement && curr.raw_material_price
                                        ? curr.qty_requirement * curr.raw_material_price
                                        : 0),
                                    0
                                  )
                                )}
                                className='form-control rounded-0 rounded-start text-center'
                                disabled
                              />
                              <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25 justify-content-center'>
                                IDR
                              </span>
                            </div>
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>
              </div>
              <div className='col-12'>
                <button type='button' className='btn btn-primary' onClick={handleAddBom}>
                  Add BOM
                </button>
              </div>
            </div>

            <div className='row my-2'>
              <div className='col-12'>
                <label>Overhead</label>
              </div>
              <div className='col-12'>
                <div className='table-responsive mb-5'>
                  <table className='table table-row-dashed align-midle'>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Overhead</th>
                        <th>Cost Per Qty</th>
                        <th>Total Cost</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentProcess.overhead.map((overheadItem: any, index: number) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td className='min-w-250px'>
                            <DropdownOverhead
                              currentValue={
                                overheadItem.overhead_id
                                  ? {
                                      label: overheadItem.overhead_name,
                                      value: overheadItem.overhead_id,
                                    }
                                  : null
                              }
                              onValueChange={(
                                value: OptionType | SingleValue<OptionType> | null
                              ) => {
                                const updatedOverhead = [...currentProcess.overhead]
                                updatedOverhead[index].overhead_id = value?.value
                                updatedOverhead[index].overhead_name = value?.label ?? ''
                                handleChange({overhead: updatedOverhead})
                              }}
                            />
                          </td>
                          <td className='min-w-250px'>
                            <input
                              type='number'
                              className='form-control'
                              value={overheadItem.overhead_cost_perqty}
                              onChange={(e) => {
                                const updatedOverhead = [...currentProcess.overhead]
                                updatedOverhead[index].overhead_cost_perqty = Number(e.target.value)
                                updatedOverhead[index].total_overhead_cost =
                                  calculateTotalQtyRequirement * overheadItem.overhead_cost_perqty
                                handleChange({overhead: updatedOverhead})
                              }}
                            />
                          </td>
                          <td className='min-w-250px'>
                            <div className='d-flex'>
                              <input
                                value={
                                  overheadItem.overhead_cost_perqty
                                    ? formatThousand(
                                        calculateTotalQtyRequirement *
                                          overheadItem.overhead_cost_perqty
                                      )
                                    : 0
                                }
                                className='form-control rounded-0 rounded-start'
                                disabled
                              />
                              <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25'>
                                IDR
                              </span>
                            </div>
                          </td>
                          <td>
                            <button
                              type='button'
                              className='btn btn-danger'
                              onClick={() => handleRemoveOverhead(index)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    {currentProcess.overhead.length > 0 && (
                      <tfoot>
                        <tr>
                          <td colSpan={2} scope='row' className='fw-bold text-center'>
                            Total
                          </td>
                          <td colSpan={3} className='text-center fw-bold'>
                            <div className='d-flex'>
                              <input
                                value={formatThousand(
                                  currentProcess.overhead.reduce(
                                    (acc: number, curr: any) =>
                                      acc +
                                      (curr.overhead_cost_perqty
                                        ? calculateTotalQtyRequirement * curr.overhead_cost_perqty
                                        : 0),
                                    0
                                  )
                                )}
                                className='form-control rounded-0 rounded-start text-center'
                                disabled
                              />
                              <span className='bg-gray-200 d-flex align-items-center px-2 rounded-end w-25 justify-content-center'>
                                IDR
                              </span>
                            </div>
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>
              </div>
              <div className='col-12'>
                <button type='button' className='btn btn-primary' onClick={handleAddOverhead}>
                  Add Overhead
                </button>
              </div>
            </div>

            <div className='row my-2'>
              <div className='col-12'>
                <label className='form-label'>Cost Additional</label>
              </div>
              <div className='col-12'>
                <input
                  type='number'
                  className='form-control'
                  value={currentProcess.total_cost_custom}
                  onChange={(e) => {
                    handleChange({total_cost_custom: Number(e.target.value)})
                  }}
                />
              </div>
            </div>

            <div className='d-flex justify-content-end gap-2 mt-5'>
              <button
                type='button'
                className={`btn btn-${currentStep <= 0 ? 'secondary' : 'danger'}`}
                onClick={() => {
                  if (currentStep <= 0) {
                    handleResetBomAndOverhead()
                    handlePreviousStep()
                  } else {
                    handlePreviousStep()
                  }
                }}
              >
                {currentStep <= 0 ? 'Cancel' : 'Previous'}
              </button>
              <button
                type='button'
                className={`btn btn-${
                  currentStep >= processList.length - 1 ? 'primary' : 'primary'
                }`}
                onClick={handleNextStep}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Summary</h2>
            </div>
          </div>
          <div className='card-body'>
            <div className='row'>
              <div className='col-12'>
                <div className='table-responsive mb-5'>
                  <table className='table table-row-dashed align-middle'>
                    <tbody>
                      <tr>
                        <td>Total Bill of Material (BOM)</td>
                        <td className='text-end'>{formatThousand(calculateTotalBom)} IDR</td>
                      </tr>
                      <tr>
                        <td>Total Overhead</td>
                        <td className='text-end'>{formatThousand(calculateTotalOverhead)} IDR</td>
                      </tr>
                      <tr>
                        <td>Total Overhead</td>
                        <td className='text-end'>{formatThousand(calculateTotalCostCustom)} IDR</td>
                      </tr>
                      <tr>
                        <td className='fw-bold'>Grand Total</td>
                        <td className='text-end fw-bold'>
                          {formatThousand(calculateGrandTotal)} IDR
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className='d-flex justify-content-end gap-2 mt-5'>
              <button type='button' className='btn btn-danger' onClick={handlePreviousStep}>
                Previous
              </button>
              <button
                type='button'
                className='btn btn-success'
                onClick={() => {
                  formik
                    .submitForm()
                    .then(() => {
                      console.log('Submit form completed')
                    })
                    .catch((err) => {
                      console.error('Submit form error: ', err)
                    })
                }}
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductionRawMaterialInHouseProcessWizard
