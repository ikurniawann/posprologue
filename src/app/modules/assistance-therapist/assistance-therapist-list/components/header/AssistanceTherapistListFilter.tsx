import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

const optionsStatus = [
  {value: 'perbantuan', label: 'Perbantuan'},
  {value: 'kembali', label: 'Kembali'},
]

const AssistanceTherapistListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const {isLoading} = useQueryResponse()

  const [therapistName, setTherapistName] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<any>([])

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setTherapistName('')
    setSelectedStatus([])
    updateState({
      filter: {
        ...state.filter,
        set_status_perbantuan: false,
        status_perbantuan_value: [],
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
        ...state.filter,
        set_status_perbantuan: Boolean(statusList.length > 0),
        status_perbantuan_value: statusList,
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
              <label className='form-label fs-6 fw-bold'>Therapist Name:</label>
              <InputGroup
                placeholder='Therapist Name'
                value={therapistName}
                onChange={(e) => setTherapistName(e.target.value)}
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

export { AssistanceTherapistListFilter }

