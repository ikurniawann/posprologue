import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {useAuth} from '@/app/modules/auth'
import {useEffect, useState} from 'react'
import {useDetailResponse} from '../../../core/DetailResponseProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilterAssistanceTherapist} from '../../../core/_models'

const optionsStatus = [
  {value: 'Perbantuan', label: 'Perbantuan'},
  {value: 'Kembali', label: 'Kembali'},
]

const AssistanceTherapistListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const {isLoading} = useQueryResponse()
  const {currentUser} = useAuth()

  const [filterValue, setFilterValue] = useState<typeof initialFilterAssistanceTherapist.filter>(
    initialFilterAssistanceTherapist.filter
  )
  const [outlet, setOutlet] = useState<any>()
  const [status, setStatus] = useState<any[]>([])

  const {data} = useDetailResponse()
  const mappingOutlet = data?.map((x) => ({value: x.guid, label: x.name}))

  useEffect(() => {
    MenuComponent.reinitialization()

    // updateState({
    //   filter: {
    //     ...initialFilterAssistanceTherapist.filter,
    //     set_employee_guid: Boolean(
    //       currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
    //     ),
    //     employee_guid_value:
    //       currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
    //         ? currentUser?.detail_data?.guid
    //           ? [currentUser?.detail_data?.guid]
    //           : []
    //         : [],
    //   },
    updateState({
      filter: {
        ...initialFilterAssistanceTherapist.filter,
        set_employee_guid: true,
        employee_guid_value: currentUser?.detail_data?.guid
        ? [currentUser?.detail_data?.guid]
        : [],
      },
      ...updateState,
    })
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterAssistanceTherapist.filter)
    setFilterValue({
      ...filterValue,
      // set_employee_guid: Boolean(
      //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
      // ),
      // employee_guid_value:
      //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
      //     ? currentUser?.detail_data?.guid
      //       ? [currentUser?.detail_data?.guid]
      //       : []
      //     : [],
      set_employee_guid: true,
      employee_guid_value: currentUser?.detail_data?.guid
      ? [currentUser?.detail_data?.guid]
      : [], 
    })
    setOutlet(null)
    setStatus([])
    updateState({
      filter: {
        ...initialFilterAssistanceTherapist.filter,
        // set_employee_guid: Boolean(
        //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
        // ),
        // employee_guid_value:
        //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
        //     ? currentUser?.detail_data?.guid
        //       ? [currentUser?.detail_data?.guid]
        //       : []
        //     : [],
        set_employee_guid: true,
        employee_guid_value: currentUser?.detail_data?.guid
        ? [currentUser?.detail_data?.guid]
        : [],
      },
      page: 1,
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  return (
    <>
      <button
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div className='menu menu-sub menu-sub-dropdown w-300px w-md-325px' data-kt-menu='true'>
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <DropdownSelect
                options={mappingOutlet}
                type='filled'
                isMulti
                value={outlet}
                onChange={(newValue) => {
                  setOutlet(newValue)
                  setFilterValue({
                    ...filterValue,
                    // set_employee_guid: Boolean(
                    //   currentUser?.detail_data?.job?.job_id ===
                    //     'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
                    // ),
                    // employee_guid_value:
                    //   currentUser?.detail_data?.job?.job_id ===
                    //   'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
                    //     ? currentUser?.detail_data?.guid
                    //       ? [currentUser?.detail_data?.guid]
                    //       : []
                    //     : [],
                    set_employee_guid: true,
                    employee_guid_value: currentUser?.detail_data?.guid
                    ? [currentUser?.detail_data?.guid]
                    : [],
                    set_outlet_guid_before: Boolean(newValue?.length),
                    outlet_guid_before_value: newValue?.map((x) => x.value),
                  })
                }}
                placeholder='Select Outlet'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <DropdownSelect
                options={optionsStatus}
                isMulti
                type='filled'
                value={status}
                onChange={(newValue) => {
                  setStatus(newValue)
                  setFilterValue({
                    ...filterValue,
                    // set_employee_guid: Boolean(
                    //   currentUser?.detail_data?.job?.job_id ===
                    //     'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
                    // ),
                    // employee_guid_value:
                    //   currentUser?.detail_data?.job?.job_id ===
                    //   'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
                    //     ? currentUser?.detail_data?.guid
                    //       ? [currentUser?.detail_data?.guid]
                    //       : []
                    //     : [],
                    set_employee_guid: true,
                    employee_guid_value: currentUser?.detail_data?.guid
                    ? [currentUser?.detail_data?.guid]
                    : [],
                    set_status_perbantuan: Boolean(newValue?.length),
                    status_perbantuan_value: newValue?.map((x) => x.value),
                  })
                }}
                placeholder='Select Status'
              />
            </div>
          </PropagateWrapper>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
            >
              Reset
            </button>
            <button
              disabled={isLoading}
              type='button'
              onClick={filterData}
              className='btn btn-primary fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export {AssistanceTherapistListFilter}
