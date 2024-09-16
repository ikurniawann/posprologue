import { QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { useSwal } from '@/app/core/SwalProvider'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { getOutlets } from '@/app/modules/outlet/core/_requests'
import { removeDots } from '@/app/utils'
import { useEffect, useMemo, useState } from 'react'
import { QueryClient } from 'react-query'
import { useProductPrice } from '../../../core/PriceProvider'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { InitialStockRawMaterialListFilter } from './InitialStockRawMaterialListFilter'
import { createInitialStockRawMaterial, updateInitialStockRawMaterial } from '../../../core/_requests'

const InitialStockRawMaterialListToolbar = () => {
  const queryClient = new QueryClient()
  const {isFormValid, form, setForm, setSelectedOutlet, selectedOutlet} = useProductPrice()
  const {state, updateState} = useQueryRequest()
  const {refetch} = useQueryResponse()
  // const [selectedOutlet, setSelectedOutlet] = useState<any>()
  const [outlets, setOutlets] = useState<Array<any>>([])
  const {swal} = useSwal()
  const updatedQuery = useMemo(() => state, [state])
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
      //   /**
      //    * Sort Create/Update Price
      //    */
      const createPrice: any[] = [],
        updatePrice: any[] = []
      form.forEach((x) => {
        if (x.is_add) {
          if (
            parseInt(removeDots(x.price?.toString())) >= 0 &&
            parseInt(x.minimal_stock?.toString()) > 0
          ) {
            createPrice.push(x)
          }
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
          outlet_id: selectedOutlet?.value,
          outlet_name: selectedOutlet?.label,
          stock: createPrice.map((x) => {
            return {
              raw_material_id: x.guid,
              raw_material_name: x.name,
              stock_type: 'IN',
              unit_small_id: x.small_unit_id,
              unit_small_name: x.small_unit_name,
              price: parseInt(removeDots(x.price?.toString())),
              value: parseInt(x.minimal_stock),
              note: "",
              action: "Stock Opname",
            }
          })}

        const resCreate = await createInitialStockRawMaterial(createBody)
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
            if (
              parseInt(removeDots(x.price?.toString())) >= 0 &&
              parseInt(x.minimal_stock?.toString()) >= 0
            ) {
              return {
                raw_material_price_id: x.raw_material_price_id,
                price: parseInt(removeDots(x.price?.toString())) / x.conversion,
                minimal_stock: parseInt(x.minimal_stock),
              }
            } else {
              return {}
            }
          }),
        }
        console.log(updateBody);
        // const resUpdate = await updateInitialStockRawMaterial(updateBody)
        // if (resUpdate?.response?.code !== RESP.SUCCESS) {
        //   isUpdateSuccess = false
        // }
      }

      if (isUpdateSuccess && isCreateSuccess) {
        swal
          ?.fire({
            html: 'Initial stock success',
            icon: 'success',
            buttonsStyling: false,
            confirmButtonText: 'Tutup',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
            allowEscapeKey: false,
            allowOutsideClick: false,
          })
          .then(async (value) => {
            if (value.isConfirmed) {
              const copyForm = form
              setForm(
                copyForm.map((x) => {
                  return {...x, price: '', value: '', minimal_stock: ''}
                })
              )
              queryClient.invalidateQueries([
                `${QUERIES.INITIAL_RAW_MATERIAL_STOCK_LIST}-${JSON.stringify({
                  ...updatedQuery,
                  filter: {
                    ...updatedQuery.filter,
                    set_outlet_id: Boolean(updatedQuery.filter?.outlet_id),
                  },
                })}`,
              ])
              refetch()
            }
          })
        return
      } else {
        swal?.fire({
          html: 'Initial stock failed',
          icon: 'error',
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
      <InitialStockRawMaterialListFilter />

      {/* <Select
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
      /> */}
      {/* <button
        className='btn btn-primary btn-sm ms-3'
        type='button'
        onClick={() => {
          updateState({filter: {...state.filter, outlet_id: selectedOutlet?.value}, ...updateState})
        }}
      >
        Search
      </button> */}
      <button
        className='btn btn-primary btn-sm ms-3'
        type='button'
        disabled={!isFormValid}
        onClick={handleCreateUpdatePrice}
      >
        Submit Price
      </button>
    </div>
  )
}

export { InitialStockRawMaterialListToolbar }

