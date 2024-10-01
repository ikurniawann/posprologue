/* eslint-disable react-hooks/exhaustive-deps */
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {useEffect, useState} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {DropdownOutlet} from '@/app/modules/purchase-order/purchase-order-add/components/DropdownOutlet'
import {useAuth} from '@/app/modules/auth'

const RawMaterialListSearchComponent = () => {
  const {setKeyword, updateState, state} = useQueryRequest()
  const {selectedOutlet, setSelectedOutlet, setForm} = useProductPrice()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const {swal} = useSwal()
  const {currentUser} = useAuth()
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 150)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        setKeyword(debouncedSearchTerm)
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  const handleSearchChange = (e) => {
    const newSearchTerm = e.target.value
    setSearchTerm(newSearchTerm)
  }

  useEffect(() => {
    setSelectedOutlet({
      label: currentUser?.detail_data?.outlet?.name,
      value: currentUser?.detail_data?.outlet?.guid,
    })
  }, [currentUser])

  return (
    <div className='card-title'>
      {/* begin::Search */}
      <div className='card-title min-w-125px'>
        <DropdownOutlet
          currentValue={selectedOutlet}
          isClearable={false}
          onValueChange={(newValue) => {
            if (selectedOutlet?.value !== newValue?.value) {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin mengubah outlet? Data harga yang sudah diinput akan dihapus',
                  icon: 'warning',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, ubah!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-danger',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    setSelectedOutlet(newValue)
                    setForm([])
                    setTimeout(() => {
                      updateState({
                        filter: {...state.filter, outlet_id: newValue?.value},
                        page: 1,
                        ...updateState,
                      })
                    }, 500)
                  }
                })
              return
            }
            setSelectedOutlet(newValue)
            setForm([])
            setTimeout(() => {
              updateState({
                filter: {...state.filter, outlet_id: newValue?.value},
                page: 1,
                ...updateState,
              })
            }, 500)
          }}
        />
        {/* <FilterDropdownOutlet
          currentValue={selectedOutlet}
          onValueChange={(newValue) => {
            if (selectedOutlet?.value !== newValue?.value) {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin mengubah outlet? Data harga yang sudah diinput akan dihapus',
                  icon: 'warning',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, ubah!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-danger',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    setSelectedOutlet(newValue)
                    setForm([])
                    setTimeout(() => {
                      updateState({
                        filter: {...state.filter, outlet_id: newValue?.value},
                        page: 1,
                        ...updateState,
                      })
                    }, 500)
                  }
                })
              return
            }
            setSelectedOutlet(newValue)
            setForm([])
            setTimeout(() => {
              updateState({
                filter: {...state.filter, outlet_id: newValue?.value},
                page: 1,
                ...updateState,
              })
            }, 500)
          }}
        /> */}
      </div>
      <div className='d-flex align-items-center position-relative my-1'>
        <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
        <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-250px ps-14'
          placeholder='Search Raw Material'
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      {/* end::Search */}
    </div>
  )
}

export {RawMaterialListSearchComponent}
