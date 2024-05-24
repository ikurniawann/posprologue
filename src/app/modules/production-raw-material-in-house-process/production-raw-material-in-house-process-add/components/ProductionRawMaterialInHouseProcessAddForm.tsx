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
import {InHousePayload, InHouseProcess, InHouseReponse} from '../../core/_models'
import {getInHouseDetail} from '../../core/_request'
import {collectionInitialValue, collectionScheme} from '../../core/_scheme'
import ProductionRawMaterialInHouseProcessAddTable from './ProductionRawMaterialInHouseProcessAddTable'
import ProductionRawMaterialInHouseProcessWizard from './ProductionRawMaterialInHouseProcessWizard'

const ProductionRawMaterialInHouseProcessAddForm = () => {
  const [processList, setProcessList] = useState<InHouseProcess[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [wizardInitiate, setWizardInitiate] = useState(false)
  const {parent_id, id} = useParams()
  const [processOptions, setProcessOptions] = useState<any>([])

  const formik = useFormik<InHousePayload>({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      console.log('REQUEST: ', values)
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
    const newProcess: InHouseProcess = {
      process_id: '',
      process_name: '',
      pic_processing_id: '',
      pic_processing_name: '',
      supplier_id: '',
      supplier_name: '',
      start_date: '',
      due_date: '',
      duration: 0,
      status_process: '',
      bom: [],
      overhead: [],
    }
    setProcessList([...processList, newProcess])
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

  // Updated handleNextStep to account for the new summary step
  const handleNextStep = () => {
    if (currentStep < processList.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  // Updated handlePreviousStep to reset wizard if at the first step
  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      setWizardInitiate(false)
      setProcessList([])
      formik.setValues(collectionInitialValue)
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
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_SUMMARY_PROCESS}-${id}`,
    () => {
      return getInHouseDetail(id || '')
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
      })
    }
  }, [parent_id, id])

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
                    <div key={index} className='mb-3'>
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
          <ProductionRawMaterialInHouseProcessWizard
            processList={processList}
            currentStep={currentStep}
            handleNextStep={handleNextStep}
            handlePreviousStep={handlePreviousStep}
            formik={formik}
          />
        )}
      </form>
    </FormikProvider>
  )
}

export default ProductionRawMaterialInHouseProcessAddForm
