import {useSwal} from '@/app/core/SwalProvider'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilterProductByVariant} from '../../../core/_models'
import {FilterDropdownCategory} from './FilterDropdownCategory'

const ProductPriceListFilter = () => {
  const location = useLocation()
  const {updateState, filterValue, setFilterValue} = useQueryRequest()
  const [category, setCategory] = useState<any>(undefined)
  const [keyword, setKeyword] = useState<string>('')
  const {isLoading, response} = useQueryResponse()
  const {swal} = useSwal()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [location.pathname])

  const resetData = () => {
    // if ((response?.response?.data ?? []).length > 0) {
    //   swal
    //     ?.fire({
    //       html: 'Apakah anda yakin ingin mengubah outlet? Data harga yang sudah diinput akan dihapus',
    //       icon: 'warning',
    //       buttonsStyling: false,
    //       confirmButtonText: 'Ya, ubah!',
    //       cancelButtonText: 'Tidak, batal',
    //       showCancelButton: true,
    //       customClass: {
    //         confirmButton: 'btn fw-bold btn-danger',
    //         cancelButton: 'btn fw-bold btn-active-light-primary',
    //       },
    //     })
    //     .then(async (value) => {
    //       if (value.isConfirmed) {
    //         setFilterValue(initialFilterProductByVariant.filter)
    //         setTimeout(() => {
    //           updateState({filter: initialFilterProductByVariant.filter})
    //         }, 500)
    //       }
    //     })
    //   return
    // }
    setFilterValue(initialFilterProductByVariant.filter!)
    setCategory(undefined)
    // updateState({filter: initialFilterProductByVariant.filter})
  }

  const filterData = () => {
    // if ((response?.response?.data ?? []).length > 0) {
    //   swal
    //     ?.fire({
    //       html: 'Apakah anda yakin ingin mengubah outlet? Data harga yang sudah diinput akan dihapus',
    //       icon: 'warning',
    //       buttonsStyling: false,
    //       confirmButtonText: 'Ya, ubah!',
    //       cancelButtonText: 'Tidak, batal',
    //       showCancelButton: true,
    //       customClass: {
    //         confirmButton: 'btn fw-bold btn-danger',
    //         cancelButton: 'btn fw-bold btn-active-light-primary',
    //       },
    //     })
    //     .then(async (value) => {
    //       if (value.isConfirmed) {
    //         setTimeout(() => {
    //           updateState({
    //             filter: filterValue,
    //             ...updateState,
    //           })
    //         }, 500)
    //       }
    //     })
    //   return
    // }
    setFilterValue({
      ...filterValue,
      category_id: category?.value,
      set_category_id: Boolean(category?.value),
      name: keyword,
      set_name: Boolean(keyword),
    })
    // updateState({
    //   filter: filterValue,
    //   ...updateState,
    // })
  }

  return (
    <>
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div className='menu menu-sub menu-sub-dropdown w-300px w-md-325px' data-kt-menu='true'>
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Category:</label>
              <FilterDropdownCategory
                currentValue={category}
                onValueChange={(newValue) => {
                  setCategory(newValue)
                  // setFilterValue({
                  //   ...filterValue,
                  //   category_id: newValue?.value,
                  //   set_category_id: Boolean(newValue?.value),
                  // })
                }}
              />
            </div>

            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Product:</label>
              <input
                type='text'
                className='form-control form-control-solid'
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value)
                }}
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
              data-kt-user-table-filter='reset'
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

export {ProductPriceListFilter}
