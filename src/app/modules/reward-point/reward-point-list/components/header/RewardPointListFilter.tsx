import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'

const optionsRewardStatus = [
  { value: true, label: 'Published' },
  { value: false, label: 'Draft' },
]

const optionsRuleType = [
  { value: 'Transaction', label: 'Transaction' },
  { value: 'Registration', label: 'Registration' },
  { value: 'Survey', label: 'Survey' },
  { value: 'Referral', label: 'Referral' },
]

const optionsRewardType = [
  { value: 'Fixed', label: 'Fixed' },
  { value: 'Multiplier', label: 'Multiplier' },
  { value: 'Percentage', label: 'Percentage' },
]

const RewardPointListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

  const [selectedStatus, setSelectedStatus] = useState<boolean>()
  const [selectedRuleType, setSelectedRuleType] = useState<any>([])
  const [selectedRewardType, setSelectedRewardType] = useState<any>([])

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'rule_type') {
      setSelectedRuleType(value)

      let ruleTypeList: string[] = []
      if (value) {
        value.forEach((element) => {
          ruleTypeList.push(element.value)
        })
      }

      setFilterValue({
        ...filterValue,
        set_type_rule: Boolean(ruleTypeList.length > 0),
        type_rule: ruleTypeList,
      })
    } else if (name === 'reward_type') {
      setSelectedRewardType(value)

      let rewardTypeList: string[] = []
      if (value) {
        value.forEach((element) => {
          rewardTypeList.push(element.value)
        })
      }

      setFilterValue({
        ...filterValue,
        set_reward_type: Boolean(rewardTypeList.length > 0),
        reward_type: rewardTypeList,
      })
    }
  }

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({ filter: initialFilter.filter, page: 1 })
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
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          {/* begin::Input group */}
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Type Rule:</label>
              <DropdownSelect
                options={optionsRuleType}
                isMulti
                value={selectedRuleType}
                onChange={onChangeSelected('rule_type')}
                placeholder='Select Type Rule'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Reward Type:</label>
              <DropdownSelect
                options={optionsRewardType}
                isMulti
                value={selectedRewardType}
                onChange={onChangeSelected('reward_type')}
                placeholder='Select Reward Type'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Name'
                value={filterValue?.name}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    name: e.target.value,
                    set_name: e.target.value !== null,
                  })
                }
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Code Rule:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Code Rule'
                value={filterValue?.code_rule}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    code_rule: e.target.value,
                    set_code_rule: e.target.value !== null,
                  })
                }
              />
            </div>
            {/* <div className='mb-10'>
                <label className='form-label fs-6 fw-bold'>Date:</label>
                <div className='d-flex align-items-center position-relative w-100'>
                <DateRangePicker
                      initialSettings={{
                        startDate: startDateRequest
                          ? startDateRequest.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        endDate: endDateRequest
                          ? endDateRequest.format('MM/DD/yyyy')
                          : moment().format('MM/DD/yyyy'),
                        ranges: {
                          Today: [moment().toDate(), moment().toDate()],
                          Yesterday: [
                            moment().subtract(1, 'days').toDate(),
                            moment().subtract(1, 'days').toDate(),
                          ],
                          'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                          'Last 30 Days': [
                            moment().subtract(29, 'days').toDate(),
                            moment().toDate(),
                          ],
                          'This Month': [
                            moment().startOf('month').toDate(),
                            moment().endOf('month').toDate(),
                          ],
                          'Last Month': [
                            moment().subtract(1, 'month').startOf('month').toDate(),
                            moment().subtract(1, 'month').endOf('month').toDate(),
                          ],
                        },
                      }}
                      onCallback={handleCallbackTransaction}
                    >
                      <div className={clsx('position-relative w-100')}>
                        <span className='form-control form-control-solid w-100'>{`${startDateRequest.format(
                          'DD/MM/yyyy'
                        )} - ${endDateRequest.format('DD/MM/yyyy')}`}</span>
                        <input
                          type='text'
                          className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                          style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                          readOnly={true}
                        />
                        <i
                          className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                          style={{ top: 12 }}
                        ></i>
                      </div>
                    </DateRangePicker>
                </div>
              </div> */}
            <div className='mb-10'>
              <label className='form-label'>Status</label>
              <DropdownSelect
                options={optionsRewardStatus}
                placeholder='Status'
                value={selectedStatus != null ? { label: filterValue?.status ? 'Published' : 'Draft', value: filterValue?.status } : null}
                onChange={(e: any) => {
                  setSelectedStatus(e?.value)
                  setFilterValue({ ...filterValue, status: e?.value, set_status: e?.value != null })}
                }
                isClearable
              />
            </div>
          </PropagateWrapper>
          {/* begin::Actions */}
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              // disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              // disabled={isLoading}
              type='button'
              onClick={filterData}
              className='btn btn-primary fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Apply
            </button>
          </div>
          {/* end::Actions */}
        </div>
        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export { RewardPointListFilter }

