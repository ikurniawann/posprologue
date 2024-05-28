/* eslint-disable jsx-a11y/anchor-is-valid */
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useProductBomRequest} from '../../../core/_store'
import {useQuery} from 'react-query'
import {QUERIES} from '@/_metronic/helpers'
import {getBomProductList} from '../../../core/_request'
import {useMemo} from 'react'
// import {
//     useQueryResponseLoading,
//     useQueryResponsePagination,
// } from '../../../core/QueryResponseProvider'

const mappedLabel = (label: string): string => {
  if (label === '&laquo; Previous') {
    return 'Previous'
  }

  if (label === 'Next &raquo;') {
    return 'Next'
  }

  return label
}

const BmoProductListPagination = () => {
  //   const pagination = useQueryResponsePagination()
  //   const isLoading = useQueryResponseLoading()
  const {state, updateState} = useProductBomRequest()
  const {data: productData, isLoading} = useQuery(
    `${QUERIES.PRODUCT_BOM_LIST}-${JSON.stringify(state)}`,
    () => {
      return getBomProductList(state)
    },
    {keepPreviousData: true}
  )
  const data = useMemo(() => productData?.response, [productData])
  //   const updatePage = (page: number | undefined | null) => {
  //     if (!page || isLoading || pagination.page === page) {
  //       return
  //     }

  //     updateState({page})
  //   }

  return (
    <div className='row'>
      <div className='col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start'></div>
      <div className='col-sm-12 col-md-7 d-flex align-items-center justify-content-center justify-content-md-end'>
        <div id='kt_table_users_paginate'>
          <CustomPagination
            totalCount={data?.total_data || 0}
            pageSize={state.limit || 10}
            currentPage={state.page || 1}
            onPageChange={(page) => {
              updateState({...state, page})
            }}
            // totalCount={pagination.totalCount}
            // pageSize={pagination.pageSize}
            // currentPage={pagination.page}
            // onPageChange={updatePage}
          />
        </div>
      </div>
    </div>
  )
}

export {BmoProductListPagination}
