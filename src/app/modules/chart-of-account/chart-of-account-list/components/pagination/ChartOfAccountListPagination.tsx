/* eslint-disable jsx-a11y/anchor-is-valid */
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import { useQueryResponsePagination } from '../../../core/QueryResponseProvider'
import { useQueryRequest } from '../../../core/QueryRequestProvider'

const ChartOfAccountListPagination = () => {
  const pagination = useQueryResponsePagination()
  
  const {updateState} = useQueryRequest()
  const updatePage = (page: number | undefined | null) => {
    updateState({page: page || 1})
  }

  return (
    <div className='card-footer px-0'>
      <div className='d-flex align-items-center justify-content-center justify-content-md-end'>
        <div id='kt_table_users_paginate'>
          <CustomPagination
            totalCount={pagination.totalCount}
            pageSize={pagination.pageSize}
            currentPage={pagination.page}
            onPageChange={updatePage}
          />
        </div>
      </div>
    </div>
  )
}

export {ChartOfAccountListPagination}
