import {useSwal} from '@/app/core/SwalProvider'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import clsx from 'clsx'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import {useListView} from '../../../core/ListViewProvider'
import {useProductPrice} from '../../../core/PriceProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {createProductPrice, updateProductPrice} from '../../../core/_requests'
import {ProductPriceListFilter} from './ProductPriceListFilter'

const ProductPriceListToolbar = () => {
  const {isFormValid, form, setForm} = useProductPrice()
  const {state, updateState} = useQueryRequest()
  const [selectedOutlet, setSelectedOutlet] = useState<any>()
  const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    setItemIdForUpdate(null)
  }

  const [outlets, setOutlets] = useState<Array<any>>([])
  const {swal} = useSwal()

  const fetchOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(
          (res?.response?.data || []).map((x) => ({
            label: x.name,
            value: x.guid,
          }))
        )
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchOutlets()
  }, [])

  const handleCreateUpdatePrice = async () => {
    try {
      /**
       * Sort Create/Update Price
       */
      const createPrice: any[] = [],
        updatePrice: any[] = []
      form.forEach((x) => {
        if (!x.price_guid) {
          createPrice.push(x)
        } else {
          updatePrice.push(x)
        }
      })

      let isCreateSuccess = true,
        isUpdateSuccess = true

      /**
       * Create Price API
       */
      if (createPrice?.length) {
        const createBody = {
          data: createPrice.map((x) => ({
            product_variant_sku: x.product_variant_sku,
            price: [
              {
                outlet_id: selectedOutlet?.value,
                hpp: parseInt(x.hpp),
                price: parseInt(x.price),
                discount: parseInt(x.discount),
                discount_type: x.discount_type?.value,
                sell_price: parseInt(x.sell_price),
                minimal_stock: parseInt(x.minimal_stock),
              },
            ],
          })),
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
          data: updatePrice.map((x) => ({
            product_price_id: x.price_guid,
            hpp: parseInt(x.hpp),
            price: parseInt(x.price),
            discount: parseInt(x.discount),
            discount_type: x.discount_type?.value,
            sell_price: parseInt(x.sell_price),
            minimal_stock: parseInt(x.minimal_stock),
          })),
        }
        const resUpdate = await updateProductPrice(updateBody)
        if (resUpdate?.response?.code !== RESP.SUCCESS) {
          isUpdateSuccess = false
        }
      }

      if (isUpdateSuccess && isCreateSuccess) {
        swal?.fire({
          html: 'Data Price berhasil diubah',
          icon: 'success',
          buttonsStyling: false,
          confirmButtonText: 'Tutup',
          customClass: {
            confirmButton: 'btn fw-bold btn-danger',
          },
        })
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ProductPriceListFilter />
      <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
          menu: (provided) => ({
            ...provided,
            zIndex: 4,
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-2 px-1 border-0')}
            />
          ),
          Placeholder: (props) => (
            <components.Placeholder {...props} className={clsx(props.className)} />
          ),
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} />,
        }}
        options={outlets}
        className='min-w-300px'
        placeholder='Select Outlet'
        value={selectedOutlet}
        onChange={(newValue) => {
          setSelectedOutlet(newValue)
        }}
      />
      <button
        className='btn btn-primary btn-sm ms-3'
        type='button'
        onClick={() => {
          if (state.filter?.outlet_id && state.filter?.outlet_id !== selectedOutlet?.value) {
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
      </button>
      <button
        className='btn btn-light-primary btn-sm ms-3'
        disabled={!isFormValid}
        type='button'
        onClick={handleCreateUpdatePrice}
      >
        Submit Price
      </button>
    </div>
  )
}

export {ProductPriceListToolbar}
