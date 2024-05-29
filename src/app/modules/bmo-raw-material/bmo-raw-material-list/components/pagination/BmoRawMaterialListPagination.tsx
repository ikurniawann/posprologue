/* eslint-disable jsx-a11y/anchor-is-valid */
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQuery } from 'react-query'
import { QUERIES } from '@/_metronic/helpers'
import { getRawMaterialBomList } from '../../../core/_request'
import { useMemo } from 'react'
import { useRawMaterialBomRequest } from '../../../core/_store'
import { createSearchParams, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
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

const BmoRawMaterialListPagination = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [param] = useSearchParams()

  const page = useMemo(() => {
    return Number(param.get('page')) || 1
  }, [param])
  //   const pagination = useQueryResponsePagination()
  //   const isLoading = useQueryResponseLoading()
  const { state, updateState } = useRawMaterialBomRequest()
  //   const updatePage = (page: number | undefined | null) => {
  //     if (!page || isLoading || pagination.page === page) {
  //       return
  //     }

  //     updateState({page})
  //   }

  const { data: rawMaterialData, isLoading } = useQuery(
    `${QUERIES.RAW_MATERIAL_BOM_LIST}-${JSON.stringify(state)}-${page}`,
    () => {
      return getRawMaterialBomList({ ...state, page })
    },
    { keepPreviousData: true }
  )
  const data = useMemo(() => rawMaterialData?.response, [rawMaterialData])

  return (
    <div className='row'>
      <div className='col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start'></div>
      <div className='col-sm-12 col-md-7 d-flex align-items-center justify-content-center justify-content-md-end'>
        <div id='kt_table_users_paginate'>
          <CustomPagination
            totalCount={data?.total_data || 1}
            pageSize={state.limit || 1}
            currentPage={page || 1}
            onPageChange={(page) => {
              // updateState({ ...state, page })
              navigate({
                pathname: location.pathname,
                search: createSearchParams({ page: page.toString() }).toString(),
              })
            }}
          // pageSize={pagination.pageSize}
          // currentPage={pagination.page}
          // onPageChange={updatePage}
          />
        </div>
      </div>
    </div>
  )
}

export { BmoRawMaterialListPagination }
