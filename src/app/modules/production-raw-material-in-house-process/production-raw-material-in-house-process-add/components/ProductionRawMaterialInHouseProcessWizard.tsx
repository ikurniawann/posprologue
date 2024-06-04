import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {FormikProps} from 'formik'
import moment from 'moment'
import React, {useEffect, useMemo} from 'react'
import {useNavigate} from 'react-router-dom'
import {SingleValue} from 'react-select'
import {InHouseProcess, ProductionBom, ProductionOverhead, RawMaterialBom} from '../../core/_models'
import {DropdownOverhead} from './DropdownOverhead'
import {DropdownPic} from './DropdownPic'
import {DropdownRawMaterial} from './DropdownRawMaterial'
import {DropdownSupplier} from './DropdownSupplier'
import {merge} from 'lodash'

interface WizardProps {
  processList: InHouseProcess[]
  rawMaterialBom: RawMaterialBom | undefined
  currentStep: number
  handlePreviousStep: () => void
  handleNextStep: () => void
  handleResetBomAndOverhead: () => void
  formik: FormikProps<any>
  manualEntryBom: ProductionBom[]
  setManualEntryBom: React.Dispatch<React.SetStateAction<ProductionBom[]>>
  overhead: ProductionOverhead[]
  setOverhead: React.Dispatch<React.SetStateAction<ProductionOverhead[]>>
}

const ProductionRawMaterialInHouseProcessWizard: React.FC<WizardProps> = ({
  processList,
  rawMaterialBom,
  currentStep,
  handlePreviousStep,
  handleNextStep,
  handleResetBomAndOverhead,
  formik,
  manualEntryBom,
  setManualEntryBom,
  overhead,
  setOverhead,
}) => {
  const navigate = useNavigate()
  const currentProcess: InHouseProcess = formik.values.process[currentStep]

  const [manualBom, setManualBom] = React.useState(false)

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
    const newBom: ProductionBom = {
      raw_material_id: '',
      raw_material_name: '',
      qty_requirement: 0,
      raw_material_price: 0,
      unit_large_id: '',
      unit_large_name: '',
      unit_type: 'small',
      conversion: 0,
      qty_outstanding: 0,
      qty_sent: 0,
    }

    setManualEntryBom((prev) => [...prev, newBom])
  }

  const handleRemoveBom = (index: number) => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].bom.splice(index, 1) // Remove the bom object at the specified index
    formik.setFieldValue('process', updatedProcesses)
    setManualEntryBom((prev) => {
      const updatedManualBom = [...prev]
      updatedManualBom.splice(index, 1)
      return updatedManualBom
    })
  }

  const handleAddOverhead = () => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].overhead.push({}) // Add a new overhead object
    formik.setFieldValue('process', updatedProcesses)
    const newOverHead: ProductionOverhead = {
      overhead_id: '',
      overhead_name: '',
      overhead_cost_perqty: 0,
      total_overhead_cost: 0,
    }
    setOverhead((prev) => [...prev, newOverHead])
  }

  const handleRemoveOverhead = (index: number) => {
    const updatedProcesses = [...formik.values.process]
    updatedProcesses[currentStep].overhead.splice(index, 1) // Remove the overhead object at the specified index
    formik.setFieldValue('process', updatedProcesses)
    setOverhead((prev) => {
      const updatedOverhead = [...prev]
      updatedOverhead.splice(index, 1)
      return updatedOverhead
    })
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

  const calculateTotalOverhead = useMemo(() => {
    return formik.values.process.reduce((total, process) => {
      return (
        total +
        process.overhead.reduce((sum, item) => {
          return sum + (item.overhead_cost_perqty || 0)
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

  const mergeManualEntries = () => {
    // Assuming you need to merge or handle manual entries at certain events
    const updatedProcesses = formik.values.process.map((process, index) => {
      if (index === currentStep) {
        return {...process, bom: [...process.bom, ...manualEntryBom]} // or however you choose to merge
      }
      return process
    })

    formik.setFieldValue('process', updatedProcesses)
  }

  const mergeOverheads = () => {
    // Assuming you need to merge or handle overheads at certain events
    const updatedProcesses = formik.values.process.map((process, index) => {
      if (index === currentStep) {
        return {...process, overhead: [...process.overhead, ...overhead]} // or however you choose to merge
      }
      return process
    })

    formik.setFieldValue('process', updatedProcesses)
  }

  useEffect(() => {
    if (!manualBom && rawMaterialBom?.raw_material_bom_details) {
      const updatedBom = rawMaterialBom.raw_material_bom_details.map((bom: any) => ({
        raw_material_id: bom.raw_material_id,
        raw_material_name: bom.raw_material_name,
        qty_requirement: bom.quantity,
        qty_outstanding: 0,
        qty_sent: 0,
        unit_large_id: bom.unit_large_id,
        unit_large_name: bom.unit_large_name,
        unit_type: 'small',
        conversion: bom.conversion,
        raw_material_price: bom.raw_material_price,
      }))
      handleChange({bom: updatedBom})
    } else if (manualBom) {
      handleChange({bom: []})
    }
  }, [rawMaterialBom, manualBom])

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
                            style={{opacity: 0, left: 0, top: 0}}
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
                        const updatedProccess = [...formik.values.process]
                        updatedProccess[currentStep].duration =
                          moment(updatedProccess[currentStep].due_date).diff(
                            moment(updatedProccess[currentStep].start_date),
                            'days'
                          ) ?? 0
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
                            style={{opacity: 0, left: 0, top: 0}}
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

            <div className='row my-5'>
              <div className='col-12'>
                <div className='d-flex cursor-pointer'>
                  <p
                    className={`${
                      !manualBom ? 'bg-primary text-white' : 'bg-secondary'
                    } px-2 py-1 rounded-start mb-0`}
                    onClick={() => setManualBom(false)}
                  >
                    Bill Of Material
                  </p>
                  <p
                    className={`${
                      manualBom ? 'bg-primary text-white' : 'bg-secondary'
                    } px-2 py-1 rounded-end mb-0`}
                    onClick={() => setManualBom(true)}
                  >
                    Manual Entry
                  </p>
                </div>
              </div>
            </div>

            {!manualBom ? (
              <div className='row my-5'>
                <div className='col-12'>
                  <label>
                    <strong>Bill of Material</strong>
                  </label>
                </div>
                <div className='col-12'>
                  {rawMaterialBom?.raw_material_bom_details ? (
                    <div className='table-responsive mb-5'>
                      <table className='table table-row-dashed align-middle'>
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Sub-Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentProcess.bom.map((bomItem: any, index: number) => (
                            <tr key={index}>
                              <td>{index + 1}</td>
                              <td>{bomItem.raw_material_name}</td>
                              <td className='min-w-250px'>
                                <div className='d-flex'>
                                  <input
                                    type='number'
                                    className='form-control rounded-0 rounded-start'
                                    value={bomItem.qty_requirement}
                                    disabled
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
                                    type='text'
                                    className='form-control rounded-0 rounded-start'
                                    value={formatThousand(bomItem.raw_material_price)}
                                    disabled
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
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr>
                            <td colSpan={4} scope='row' className='fw-bold text-center'>
                              Total
                            </td>
                            <td colSpan={3} className='text-center fw-bold'>
                              Rp.{' '}
                              {formatThousand(
                                currentProcess.bom.reduce(
                                  (acc: number, curr: any) =>
                                    acc + curr.qty_requirement * curr.raw_material_price,
                                  0
                                )
                              )}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  ) : (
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
                          <tr>
                            <td colSpan={7} className='text-center'>
                              No BOM Data
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className='row my-5'>
                <div className='col-12'>
                  <label>
                    <strong>Bill of Material</strong>
                  </label>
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
                                  updatedBom[index].raw_material_id = value?.value ?? ''
                                  updatedBom[index].raw_material_name = value?.label ?? ''
                                  updatedBom[index].unit_large_id =
                                    value?.other?.small_unit_id ?? ''
                                  updatedBom[index].unit_large_name =
                                    value?.other?.small_unit_name ?? ''
                                  updatedBom[index].unit_type = 'small'
                                  updatedBom[index].conversion = value?.other?.conversion ?? ''
                                  updatedBom[index].raw_material_price = value?.other?.price ?? 0
                                  handleChange({bom: updatedBom})
                                  setManualEntryBom((prev) => {
                                    const updatedManualBom = prev ? [...prev] : []
                                    updatedManualBom[index] = {
                                      ...prev[index],
                                      raw_material_id: value?.value ?? '',
                                      raw_material_name: value?.label ?? '',
                                      unit_large_id: value?.other?.small_unit_id ?? '',
                                      unit_large_name: value?.other?.small_unit_name ?? '',
                                      unit_type: 'small',
                                      conversion: value?.other?.conversion ?? '',
                                      raw_material_price: value?.other?.price ?? 0,
                                    }
                                    return updatedManualBom
                                  })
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
                                    setManualEntryBom((prev) => {
                                      const updatedManualBom = prev ? [...prev] : []
                                      updatedManualBom[index] = {
                                        ...prev[index],
                                        qty_requirement: Number(e.target.value),
                                        qty_sent: 0,
                                        qty_outstanding: 0,
                                      }
                                      return updatedManualBom
                                    })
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
                                  disabled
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
            )}

            <div className='row my-5'>
              <div className='col-12'>
                <label>
                  <strong>Overhead</strong>
                </label>
              </div>
              <div className='col-12'>
                <div className='table-responsive mb-5'>
                  <table className='table table-row-dashed align-midle'>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Overhead</th>
                        <th>Cost Per Qty</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentProcess.overhead.map((overheadItem: any, index: number) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td className='min-w-250px'>
                            <DropdownOverhead
                              overHeadFilter={currentProcess.overhead}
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
                                setOverhead((prev) => {
                                  const updatedOverhead = [...prev]
                                  updatedOverhead[index] = {
                                    ...prev[index],
                                    overhead_id: value?.value ?? '',
                                    overhead_name: value?.label ?? '',
                                  }
                                  return updatedOverhead
                                })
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
                                  formik.values.target_qty ?? 0
                                handleChange({overhead: updatedOverhead})
                                setOverhead((prev) => {
                                  const updatedOverhead = [...prev]
                                  updatedOverhead[index] = {
                                    ...prev[index],
                                    overhead_cost_perqty: Number(e.target.value),
                                    total_overhead_cost: formik.values.target_qty ?? 0,
                                  }
                                  return updatedOverhead
                                })
                              }}
                            />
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
                                      acc + (curr.overhead_cost_perqty || 0),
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

            <div className='row mt-5'>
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
                    setManualEntryBom([])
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
                onClick={() => {
                  mergeManualEntries()
                  mergeOverheads()
                  handleNextStep()
                }}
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
                        <td>Total Cost Additional</td>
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
                  formik.submitForm().then(() => {
                    navigate('/raw-material/production-raw-material-in-house-process/list')
                    formik.setValues({
                      ...formik.values,
                      process: [],
                    })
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
