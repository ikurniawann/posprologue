import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { useEffect, useState } from 'react'
import { MenuComponent } from '../../../../../../../_metronic/assets/ts/components'
import { KTIcon } from '../../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../../../core/ContractQueryRequestProvider'
import { useQueryResponse } from '../../../../core/ContractQueryResponseProvider'
import { initialFilterOutletContract } from '../../../../core/_models'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'
import { FilterDropdownPartnerOrganization } from './FilterDropdownPartnerOrganization'

const optionsStatus = [
  {value: 'active', label: 'Active'},
  {value: 'expired', label: 'Expired'},
]

const ContractListFilter = () => {
  const {updateState} = useQueryRequest()
  const {isLoading} = useQueryResponse()

  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const [selectedStatus, setSelectedStatus] = useState<any>([])
  const [selectedPartnerOrganization, setSelectedPartnerOrganization] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setSelectedOutlet(null)
    setSelectedStatus([])
    setSelectedPartnerOrganization(null)
    updateState({
      filter: {
        ...initialFilterOutletContract.filter,
        set_outlet_guid: false,
        outlet_guid: '',
        set_partner_organization_guid: false,
        partner_organization_guid: '',
        set_status: false,
        status: [],
        set_date: false,
        start_date: '',
        end_date: '',
        set_expiring_in_month: false,
        expiring_in_month: 2,
      },
      ...updateState,
    })
  }

  const filterData = () => {
    let statusList: string[] = []
    if (selectedStatus) {
      selectedStatus.forEach((element) => {
        statusList.push(element.value)
      })
    }
    updateState({
      filter: {
        ...initialFilterOutletContract.filter,
        set_outlet_guid: Boolean(selectedOutlet),
        outlet_guid: selectedOutlet.value,
        set_partner_organization_guid: Boolean(selectedPartnerOrganization),
        partner_organization_guid: selectedPartnerOrganization.value,
        set_status: Boolean(statusList.length > 0),
        status: statusList,
        set_date: false,
        start_date: '',
        end_date: '',
        set_expiring_in_month: false,
        expiring_in_month: 2,
      },
      ...updateState,
    })
  }

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'status') {
      setSelectedStatus(value)
    }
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
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet Name:</label>
              <FilterDropdownOutlet
                currentValue={selectedOutlet || null}
                onValueChange={(newValue) => {
                  setSelectedOutlet(newValue)
                }}
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Partner Organization:</label>
              <FilterDropdownPartnerOrganization
                currentValue={selectedPartnerOrganization || null}
                onValueChange={(newValue) => {
                  setSelectedPartnerOrganization(newValue)
                }}
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <DropdownSelect
                options={optionsStatus}
                isMulti
                value={selectedStatus}
                onChange={onChangeSelected('status')}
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

export { ContractListFilter }

