/* eslint-disable jsx-a11y/anchor-is-valid */
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import clsx from 'clsx'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponsePagination} from '../../../core/QueryResponseProvider'

const OutletListPagination = () => {
  const pagination = useQueryResponsePagination()
  // const isLoading = useQueryResponseLoading()
  const {updateState} = useQueryRequest()
  const updatePage = (page: number | undefined | null) => {
    updateState({page: page || 1})
    // if (!page || isLoading || pagination.page === page) {
    //   return
    // }
    // updateState({page, items_per_page: pagination.items_per_page || 10})
  }

  return (
    <div className='row'>
      <div className='col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start'></div>
      <div className='col-sm-12 col-md-7 d-flex align-items-center justify-content-center justify-content-md-end'>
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

export {OutletListPagination}
