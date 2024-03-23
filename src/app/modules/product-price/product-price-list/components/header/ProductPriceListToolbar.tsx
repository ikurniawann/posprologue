import {useSwal} from '@/app/core/SwalProvider'
import {removeDots} from '@/app/utils'
import {QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useMemo, useState} from 'react'
import {QueryClient} from 'react-query'
import {toast} from 'react-toastify'
import {useListView} from '../../../core/ListViewProvider'
import {useProductPrice} from '../../../core/PriceProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponseLoading} from '../../../core/QueryResponseProvider'
import {createProductPrice, updateProductPrice} from '../../../core/_requests'
import {ProductPriceListFilter} from './ProductPriceListFilter'

const ProductPriceListToolbar = () => {
  const queryClient = new QueryClient()
  const isLoading = useQueryResponseLoading()
  const {isFormValid, form, ref, selectedOutlet} = useProductPrice()
  const {state, updateState} = useQueryRequest()
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  const {swal} = useSwal()

  const updatedQuery = useMemo(() => state, [state])

  const getPriceSell = (price, discount, discount_type) => {
    let priceSell = 0
    // change from formatted value to number
    const currentPrice = parseInt(removeDots(price?.toString()))
    const currentDiscount = parseInt(removeDots(discount?.toString())) ?? 0

    // run the discount logic
    if (discount_type?.value === 'percent') {
      const discount = currentDiscount ? (currentDiscount / 100) * currentPrice : 0
      priceSell = currentPrice - discount
    } else {
      priceSell = currentPrice - currentDiscount
    }

    return priceSell
  }

  const handleCreateUpdatePrice = async () => {
    try {
      /**
       * Sort Create/Update Price
       */
      const createPrice: any[] = [],
        updatePrice: any[] = []
      ref.current.forEach((x) => {
        if (!x.price_guid && x.price && x.price?.toString().length) {
          createPrice.push(x)
        } else {
          if (x.price_guid && x.price && x.price?.toString().length) updatePrice.push(x)
        }
      })

      let isCreateSuccess = true,
        isUpdateSuccess = true

      /**
       * Create Price API
       */
      if (createPrice?.length) {
        const createBody = {
          data: createPrice.map((x) => {
            return {
              product_variant_sku: x.product_variant_sku,
              price: [
                {
                  outlet_id: selectedOutlet?.value,
                  hpp: parseInt(removeDots(x.hpp?.toString() || 0)),
                  price: parseInt(removeDots(x.price?.toString())),
                  discount: parseInt(removeDots(x.discount?.toString() || 0)),
                  discount_type: x.discount_type?.value,
                  sell_price: getPriceSell(x.price || 0, x.discount || 0, x.discount_type),
                  minimal_stock: parseInt(x.minimal_stock || 0),
                  is_online: Boolean(x.is_online),
                  is_offline: Boolean(x.is_offline),
                },
              ],
            }
          }),
        }
        const resCreate = await createProductPrice(createBody)
        if (resCreate?.response?.code !== RESP.SUCCESS) {
          isCreateSuccess = false
        }
      }

      /**
       * Update Price API
       */
      if (updatePrice?.length) {
        const updateBody = {
          data: updatePrice.map((x) => {
            return {
              product_price_id: x.price_guid,
              hpp: parseInt(removeDots(x.hpp?.toString())),
              price: parseInt(removeDots(x.price?.toString())),
              discount: parseInt(removeDots(x.discount?.toString())),
              discount_type: x.discount_type?.value,
              sell_price: getPriceSell(x.price, x.discount, x.discount_type),
              minimal_stock: parseInt(x.minimal_stock),
              is_online: Boolean(x.is_online),
              is_offline: Boolean(x.is_offline),
            }
          }),
        }
        const resUpdate = await updateProductPrice(updateBody)
        if (resUpdate?.response?.code !== RESP.SUCCESS) {
          isUpdateSuccess = false
        }
      }

      if (isUpdateSuccess && isCreateSuccess) {
        // swal?.fire({
        //   html: 'Data Price berhasil diubah',
        //   icon: 'success',
        //   buttonsStyling: false,
        //   confirmButtonText: 'Tutup',
        //   customClass: {
        //     confirmButton: 'btn fw-bold btn-danger',
        //   },
        // })
        toast.success('Data Price berhasil diubah')
        queryClient.invalidateQueries([
          `${QUERIES.PRODUCT_PRICE_LIST}-${JSON.stringify({
            ...updatedQuery,
            filter: {
              ...updatedQuery.filter,
              set_outlet_id: Boolean(updatedQuery.filter?.outlet_id),
            },
          })}`,
        ])
      }
    } catch (error) {
      console.error(error)
    }
  }

  const isFilterChange = () => {
    return state.filter?.outlet_id && state.filter?.outlet_id !== selectedOutlet?.value
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductPriceListFilter />

      {/* <button
        className='btn btn-primary btn-sm ms-3'
        type='button'
        onClick={() => {
          if (isFilterChange()) {
            // show alert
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
                  setForm([])
                  setTimeout(() => {
                    updateState({
                      filter: {...state.filter, outlet_id: selectedOutlet?.value},
                      ...updateState,
                    })
                  }, 500)
                }
              })
            return
          }
          updateState({filter: {...state.filter, outlet_id: selectedOutlet?.value}, ...updateState})
        }}
      >
        Search
      </button> */}
      <button
        className='btn btn-primary btn-sm ms-3'
        disabled={!isFormValid || isLoading}
        type='button'
        onClick={handleCreateUpdatePrice}
      >
        Submit Price
      </button>
    </div>
  )
}

export {ProductPriceListToolbar}
