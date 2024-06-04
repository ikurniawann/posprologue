import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {ProductionRawMaterialInHouseDetailResponse} from '@/app/modules/production-raw-material-in-house/core/_models'
import {getProductionInHouseRawMaterialDetail} from '@/app/modules/production-raw-material-in-house/core/_request'
import {FormikProvider, useFormik} from 'formik'
import moment from 'moment'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {
  InHousePayload,
  InHouseProcess,
  InHouseReponse,
  ProductionBom,
  ProductionOverhead,
  RawMaterialBomResponse,
} from '../../core/_models'
import {
  getInHouseDetail,
  getRawMaterialBom,
  insertOverheads,
  insertRawMaterialBom,
  postInHouseProcess,
} from '../../core/_request'
import {
  collectionInitialValue,
  collectionScheme,
  inHouseProcessInitialValue,
} from '../../core/_scheme'
import ProductionRawMaterialInHouseProcessAddTable from './ProductionRawMaterialInHouseProcessAddTable'
import ProductionRawMaterialInHouseProcessWizard from './ProductionRawMaterialInHouseProcessWizard'
import {toast} from 'react-toastify'

const ProductionRawMaterialInHouseProcessAddForm = () => {
  const [processList, setProcessList] = useState<InHouseProcess[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [wizardInitiate, setWizardInitiate] = useState(false)
  const {parent_id, id} = useParams()
  const [processOptions, setProcessOptions] = useState<any>([])
  const [manualEntryBom, setManualEntryBom] = useState<ProductionBom[]>([])
  const [overhead, setOverhead] = useState<ProductionOverhead[]>([])

  const formik = useFormik<InHousePayload>({
    // validationSchema: collectionScheme, // Uncomment if necessary
    initialValues: collectionInitialValue,
    onSubmit: async (values) => {
      let request = {
        ...values,
        process: values.process.map((process) => ({
          ...process,
          start_date: process.start_date
            ? moment(process.start_date).format('YYYY-MM-DD HH:mm:ss')
            : moment().format('YYYY-MM-DD HH:mm:ss'),
          due_date: process.due_date
            ? moment(process.due_date).format('YYYY-MM-DD HH:mm:ss')
            : moment().format('YYYY-MM-DD HH:mm:ss'),
          status_process: 'in process',
        })),
      }

      try {
        await postInHouseProcess(request)
        if (manualEntryBom.length > 0) {
          let requestBom = {
            id_production_raw_material_in_house_process: id,
            id_production_raw_material_in_house: parent_id,
            bom_details: manualEntryBom.map((bom) => ({
              raw_material_id: bom.raw_material_id,
              raw_material_name: bom.raw_material_name,
              unit_large_id: bom.unit_large_id,
              unit_large_name: bom.unit_large_name,
              unit_type: bom.unit_type,
              conversion: bom.conversion,
              raw_material_price: bom.raw_material_price,
              qty_requirement: bom.qty_requirement,
              qty_sent: bom.qty_sent,
              qty_outstanding: bom.qty_outstanding,
            })),
          }
          try {
            await insertRawMaterialBom(requestBom)
            toast.success('BOM added successfully')
          } catch (error) {
            console.error(error)
            toast.error('Failed to add BOM')
          }

          let requestOverhead = {
            id_production_raw_material_in_house_process: id,
            id_production_raw_material_in_house: parent_id,
            overhead_details: overhead.map((overhead) => ({
              overhead_id: overhead.overhead_id,
              overhead_name: overhead.overhead_name,
              overhead_price: overhead.total_overhead_cost,
              overhead_qty: overhead.overhead_cost_perqty,
            })),
          }

          try {
            await insertOverheads(requestOverhead)
            toast.success('Overhead added successfully')
          } catch (error) {
            console.error(error)
            toast.error('Failed to add Overhead')
          }
        }
        setWizardInitiate(false)
        setProcessList([])
        formik.resetForm()
        setCurrentStep(0)
        handleResetBomAndOverhead()
        toast.success('Process added successfully')
      } catch (error) {
        console.error(error)
        toast.error('Failed to add process')
      }
    },
  })

  const loadProcess = async (limit = 10) => {
    try {
      const response = await getMasterDataDropdown({
        filter: {
          set_parent_id: false,
          parent_id: '',
          set_category: true,
          category: 'Production Process',
          set_value: false,
          value: '',
        },
        limit: limit,
        page: 1,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterMasterData>)

      if (response && response?.response?.data && response?.response?.total_data) {
        if (limit < response?.response?.total_data) {
          loadProcess(response?.response?.total_data)
        }
        const data = response.response.data
        setProcessOptions(
          data.map((item) => ({
            value: item.guid,
            label: item.value,
          }))
        )
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleAddProcess = () => {
    const newProcess: InHouseProcess = inHouseProcessInitialValue
    setProcessList([...processList, newProcess])
  }

  const handleDeleteProcess = (index: number) => {
    const updatedProcesses = processList.filter((_, idx) => idx !== index)
    setProcessList(updatedProcesses)
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleProcessChange = (selectedOption: any, index: number) => {
    const value = selectedOption ? selectedOption.value : ''
    const updatedProcesses = processList.map((process, idx) =>
      idx === index
        ? {
            ...process,
            process_id: value,
            process_name: selectedOption
              ? selectedOption.label
              : process.process_name
              ? process.process_name
              : '',
          }
        : process
    )
    setProcessList(updatedProcesses)
    formik.setFieldValue('process', updatedProcesses)
  }

  const handleNextStep = () => {
    if (currentStep < processList.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleResetBomAndOverhead = () => {
    const updatedProcesses = formik.values.process.map((process) => ({
      ...process,
      bom: [],
      overhead: [],
    }))
    formik.setValues({
      ...formik.values,
      process: updatedProcesses,
    })
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      handleResetBomAndOverhead()
      setWizardInitiate(false)
      setProcessList([])
      formik.setFieldValue('process', [])
    }
  }

  const formatDateString = (dateString) => {
    const date = moment(dateString, moment.ISO_8601)
    return date.isValid() ? date.format('DD/MM/YYYY') : ''
  }

  const {data: productionData} = useQuery<ProductionRawMaterialInHouseDetailResponse>(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE}-${parent_id}`,
    () => {
      return getProductionInHouseRawMaterialDetail(parent_id || '')
    },
    {enabled: isNotEmpty(parent_id)}
  )

  const {data: processData} = useQuery<InHouseReponse>(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS}-${id}`,
    () => {
      return getInHouseDetail(id || '')
    },
    {
      enabled: isNotEmpty(id),
    }
  )

  const {data: bomData} = useQuery<RawMaterialBomResponse>(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS}-bomb-${processData?.response?.data?.raw_material_id}`,
    () => {
      return getRawMaterialBom(processData?.response?.data?.raw_material_id || '')
    },
    {
      enabled: isNotEmpty(id),
    }
  )

  useEffect(() => {
    loadProcess()
  }, [])

  useEffect(() => {
    if (parent_id && id) {
      formik.setValues({
        ...formik.values,
        production_raw_material_in_house_detail_id: id,
        production_raw_material_in_house_id: parent_id,
        outlet_id: productionData?.response?.data?.outlet_id || '',
        outlet_name: productionData?.response?.data?.outlet_name || '',
        raw_material_id: processData?.response?.data?.raw_material_id || '',
        raw_material_name: processData?.response?.data?.raw_material_name || '',
        unit_large_id: processData?.response?.data?.unit_large_id || '',
        unit_large_name: processData?.response?.data?.unit_large_name || '',
        unit_type: processData?.response?.data?.unit_type || '',
        conversion: processData?.response?.data?.conversion || 0,
        target_qty: processData?.response?.data?.target_qty || 0,
        actual_qty: processData?.response?.data?.actual_qty || 0,
        outstanding_qty: processData?.response?.data?.outstanding_qty || 0,
      })
    }
  }, [parent_id, id, productionData, processData])

  return (
    <FormikProvider value={formik}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={formik.handleSubmit}>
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
                      <DropdownSelect
                        value={{
                          value: productionData?.response?.data?.outlet_id || '',
                          label: productionData?.response?.data?.outlet_name || '',
                        }}
                        placeholder='Select Outlet'
                        isDisabled
                      />
                    </div>
                    <div className='col-12 col-lg-6 mb-10'>
                      <label className='form-label'>Production Number</label>
                      <DropdownSelect
                        value={{
                          value:
                            productionData?.response?.data?.id_production_raw_material_in_house ||
                            '',
                          label:
                            productionData?.response?.data?.id_production_raw_material_in_house ||
                            '',
                        }}
                        placeholder='Select PIC'
                        isDisabled
                      />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Date</label>
                      <InputGroup
                        value={formatDateString(productionData?.response?.data?.date_in_house)}
                        disabled
                      />
                    </div>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Due Date</label>
                      <InputGroup
                        value={formatDateString(productionData?.response?.data?.due_date)}
                        disabled
                      />
                    </div>
                    <div className='col-12 col-md-4 mb-10'>
                      <label className='form-label'>Delivery Date</label>
                      <InputGroup
                        value={formatDateString(productionData?.response?.data?.delivery_date)}
                        disabled
                      />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-12 mb-10'>
                      <label className='form-label'>Status Priority</label>
                      <DropdownSelect
                        value={{
                          value: productionData?.response?.data?.status_priority || '',
                          label: productionData?.response?.data?.status_priority || '',
                        }}
                        placeholder='Select Priority'
                        isDisabled
                      />
                    </div>
                  </div>
                </div>
                <div className='card-body'>
                  <ProductionRawMaterialInHouseProcessAddTable data={processData?.response?.data} />
                </div>
                <div className='card-body'>
                  <h3>Process</h3>
                  {processList.map((process, index) => (
                    <div key={index} className='mb-3 d-flex'>
                      <DropdownSelect
                        options={processOptions.filter(
                          (option) => !processList.map((p) => p.process_id).includes(option.value)
                        )}
                        placeholder='Select Process'
                        value={
                          processList[index].process_name
                            ? {
                                label: processList[index].process_name,
                                value: processList[index].process_id,
                              }
                            : null
                        }
                        onChange={(selectedOption: OptionType) =>
                          handleProcessChange(selectedOption, index)
                        }
                        className='flex-grow-1'
                      />

                      {processList[index].process_id && (
                        <button
                          type='button'
                          className='btn btn-danger ms-3'
                          onClick={() => handleDeleteProcess(index)}
                        >
                          Delete
                        </button>
                      )}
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
          <ProductionRawMaterialInHouseProcessWizard
            manualEntryBom={manualEntryBom}
            setManualEntryBom={setManualEntryBom}
            overhead={overhead}
            setOverhead={setOverhead}
            processList={processList}
            currentStep={currentStep}
            handleNextStep={handleNextStep}
            handlePreviousStep={handlePreviousStep}
            handleResetBomAndOverhead={handleResetBomAndOverhead}
            formik={formik}
            rawMaterialBom={bomData?.response?.data}
          />
        )}
      </form>
    </FormikProvider>
  )
}

export default ProductionRawMaterialInHouseProcessAddForm
