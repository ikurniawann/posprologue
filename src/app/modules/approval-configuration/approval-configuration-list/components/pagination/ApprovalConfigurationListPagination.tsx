/* eslint-disable jsx-a11y/anchor-is-valid */
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import clsx from 'clsx'
import {useState} from 'react'
import {IOutletDummyState} from '../../core/_models'

// const mappedLabel = (label: string): string => {
//   if (label === '&laquo; Previous') {
//     return 'Previous'
//   }

//   if (label === 'Next &raquo;') {
//     return 'Next'
//   }

//   return label
// }

const ApprovalConfigurationListPagination = () => {
  /**
   * Dummy Pagination State
   */
  const [page, setPage] = useState<number | undefined | null>(1)
  // const pagination = useQueryResponsePagination()
  // const isLoading = useQueryResponseLoading()
  // const {updateState} = useQueryRequest()
  const updatePage = (page: number | undefined | null) => {
    setPage(page)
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
            totalCount={IOutletDummyState.length}
            pageSize={10}
            currentPage={1}
            onPageChange={updatePage}
          />
        </div>
      </div>
    </div>
    // <div className='row'>
    //   <div className='col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start'></div>
    //   <div className='col-sm-12 col-md-7 d-flex align-items-center justify-content-center justify-content-md-end'>
    //     <div id='kt_table_users_paginate'>
    //       <ul className='pagination'>
    //         <li
    //           className={clsx('page-item', {
    //             disabled: isLoading || pagination.page === 1,
    //           })}
    //         >
    //           <a onClick={() => updatePage(1)} style={{cursor: 'pointer'}} className='page-link'>
    //             First
    //           </a>
    //         </li>
    //         {paginationLinks
    //           ?.map((link) => {
    //             return {...link, label: mappedLabel(link.label)}
    //           })
    //           .map((link) => (
    //             <li
    //               key={link.label}
    //               className={clsx('page-item', {
    //                 active: pagination.page === link.page,
    //                 disabled: isLoading,
    //                 previous: link.label === 'Previous',
    //                 next: link.label === 'Next',
    //               })}
    //             >
    //               <a
    //                 className={clsx('page-link', {
    //                   'page-text': link.label === 'Previous' || link.label === 'Next',
    //                   'me-5': link.label === 'Previous',
    //                 })}
    //                 onClick={() => updatePage(link.page)}
    //                 style={{cursor: 'pointer'}}
    //               >
    //                 {mappedLabel(link.label)}
    //               </a>
    //             </li>
    //           ))}
    //         <li
    //           className={clsx('page-item', {
    //             disabled: isLoading || pagination.page === pagination.links?.length! - 2,
    //           })}
    //         >
    //           <a
    //             onClick={() => updatePage(pagination.links?.length! - 2)}
    //             style={{cursor: 'pointer'}}
    //             className='page-link'
    //           >
    //             Last
    //           </a>
    //         </li>
    //       </ul>
    //     </div>
    //   </div>
    // </div>
  )
}

export {ApprovalConfigurationListPagination}
