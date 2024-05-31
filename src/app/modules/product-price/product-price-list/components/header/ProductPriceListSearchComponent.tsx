/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter, initialFilterProductByVariant} from '../../../core/_models'
import {useProductPrice} from '../../../core/PriceProvider'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {useSwal} from '@/app/core/SwalProvider'
import {useAuth} from '@/app/modules/auth'
import {useQueryClient} from 'react-query'

const ProductPriceListSearchComponent = () => {
  const queryClient = useQueryClient()
  const {updateState, state} = useQueryRequest()
  const {selectedOutlet, setSelectedOutlet, setForm, ref} = useProductPrice()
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
        // setKeyword(debouncedSearchTerm)
        // updateState({
        //   filter: {
        //     ...initialFilterProductByVariant.filter,
        //     sku: searchTerm,
        //     set_sku: Boolean(searchTerm),
        //   },
        //   ...updateState,
        // })
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  const initOutletSelected = () => {
    const outlet = currentUser?.detail_data?.outlet!
    if (outlet?.outlet_id) {
      setSelectedOutlet({value: outlet.outlet_id, label: outlet.outlet_name})
    }

    return Boolean(outlet?.outlet_id)
  }

  useEffect(() => {
    initOutletSelected()
  }, [])

  return (
    <>
      <div className='card-title'>
        <div className='card-title min-w-125px'>
          {/* <FilterDropdownOutlet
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
                        queryClient.invalidateQueries()
                        ref.current = null
                        updateState({
                          filter: {...state.filter, outlet_id: newValue?.value},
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
                queryClient.resetQueries()
                ref.current = null
                updateState({
                  filter: {...state.filter, outlet_id: newValue?.value},
                  ...updateState,
                })
              }, 500)
            }}
          /> */}
        </div>
        {/* begin::Search */}
        {/* <div className='d-flex align-items-center position-relative my-1'>
          <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
          <input
            type='text'
            data-kt-user-table-filter='search'
            className='form-control form-control-solid w-250px ps-14'
            placeholder='Search product'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div> */}
        {/* end::Search */}
      </div>
    </>
  )
}

export {ProductPriceListSearchComponent}
