import { FC, useEffect, useLayoutEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, KTSVG, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import CustomerEditForm from './components/CustomerEditForm'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Customer',
    path: '/sales-marketing/customer/customer-list',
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

const EditCustomerWrapper: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Customer' : 'Customer'}
      </PageTitle>
      <CustomerEditForm />
    </>
  )
}

export default EditCustomerWrapper
