import { FC, useEffect, useLayoutEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, KTSVG, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { ApprovalConfigurationFormLevel } from './ApprovalConfigurationFormLevel'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Approval Configuration',
    path: '/apps/user-management/approval-configuration/list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const optionsTransactionType = [
  { value: 'Type 1', label: 'Stock Opname Raw Material' },
  { value: 'Type 2', label: 'Stock Opname Product' },
  { value: 'Type 3', label: 'Purchase Order' },
]

const ApprovalConfigurationForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])

  return (
    <>
      <form className='form d-flex flex-column flex-lg-row'>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>General Information</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-6'>
                  <label className='required form-label'>Transaction Type</label>
                  <DropdownSelect
                    options={optionsTransactionType}
                    placeholder='Select Transaction Type'
                    isDisabled={isView === 'true'}
                  />
                </div>
                <div className='col-6'>
                  <ApprovalConfigurationFormLevel readOnly={isView === 'true'}/>
                </div>
              </div>
            </div>
          </div>
          {isView !== 'true' && (
            <div className='d-flex justify-content-end'>
              <Link to='/master-data/product/category/list'>
                <a href='#' className='btn btn-light me-5'>
                  Cancel
                </a>
              </Link>
              <button className='btn btn-primary'>Save Changes</button>
            </div>
          )}
        </div>
      </form>
    </>
  )
}

const ApprovalConfigurationWrapper: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Approval Configuration' : 'Add Approval Configuration'}
      </PageTitle>
      <ApprovalConfigurationForm />
    </>
  )
}

export default ApprovalConfigurationWrapper
