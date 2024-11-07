import {KTIcon, isNotEmpty} from '@/_metronic/helpers'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilter} from '@/app/modules/human-resources/employee/core/_models'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {initialFilter as initialFilterProduct} from '@/app/modules/product/core/_models'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {useListView} from '../../../core/ListViewProvider'
import {useQueryResponse, useQueryResponseData} from '../../../core/QueryResponseProvider'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {forIn} from 'lodash'
import {Spinner} from 'react-bootstrap'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {toast} from 'react-toastify'
import {getProducts} from '@/app/modules/product/core/_requests'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {Toggle} from '@/_metronic/partials/content/toggle/Toggle'
import {Product, initialFilterSalesType} from '../../../core/_models'
import {createProductPrice, getSalesTypes, updateProductPrice} from '../../../core/_requests'
import {useDetailResponse} from '@/app/modules/product-price/core/DetailResponseProvider'
import {useProductPriceResponseData} from '@/app/modules/product-price/core/ProductPriceResponseProvider'
import {useProductPrice} from '@/app/modules/product-price/core/PriceProvider'
import {formatRupiah, removeDots} from '@/app/utils'
import {useProductPriceRequest} from '../../../core/ProductPriceRequestProvider'

type Props = {
  isLoading?: boolean
  data?: Product
}

const initialListPrice = {
  product_price_id: '',
  product_variant_sku: '',
  outlet_id: '',
  hpp: 0,
  price: 0,
  discount: 0,
  discount_type: 'decimal',
  minimal_stock: 0,
  sales_type: {
    label: '',
    value: '',
  },
  base_price: 0,
  discount_outlet: 0,
  discount_platform: 0,
  additional_amount: 0,
  sell_price: 0,
  is_active: false,
  action: 'create',
}

const ProductPriceModalForm: React.FC<Props> = ({data}) => {
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [listPrice, setListPrice] = useState<any>([initialListPrice])
  const {itemId, setItemId} = useListView()
  const navigate = useNavigate()
  const priceList = useProductPriceResponseData()
  const {selectedOutlet, itemSku} = useProductPrice()
  const {refetch} = useQueryResponse()
  const [countSalesType, setCountSalesType] = useState<number>(0)
  const {state, updateState} = useProductPriceRequest()

  const loadSalesType = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterSalesType
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name_value = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getSalesTypes(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.id || '',
          label: item.name || '',
        })) || []

      return {
        options,
        hasMore: options.length > 9 && page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsSalesType: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadSalesType(q, page)

    const filteredProduct = responseOptions.filter(
      (itemParent) => !Boolean(listPrice.find((item) => itemParent.value === item.sales_type.value))
    )

    return {
      options: filteredProduct,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const handleChangeForm = (field: string, data: any) => (e: any) => {
    const updatedData = listPrice.map((item) => {
      if (item === data) {
        if (field === 'sales_type') {
          return {
            ...item,
            [field]: e,
          }
        } else if (field === 'is_active') {
          return {
            ...item,
            [field]: e.target.checked,
          }
        } else {
          let numberQty
          if (e.target.value !== '') {
            numberQty = parseInt(removeDots(e.target.value?.toString()))
          } else {
            numberQty = parseInt(removeDots('0'))
          }
          return {
            ...item,
            [field]: numberQty,
          }
        }
      } else {
        return item
      }
    })
    setListPrice(updatedData)
  }

  const calculateSellPrice = (data) => {
    if (data) {
      const updatedData = listPrice.map((item) => {
        if (item === data) {
          return {
            ...item,
            sell_price:
              item.price - (item.discount_outlet + item.discount_platform) + item.additional_amount,
          }
        } else {
          return item
        }
      })

      setListPrice(updatedData)
    }
  }

  const handleAddData = () => {
    const newData = {
      ...initialListPrice,
      action: 'create',
    }
    setListPrice((prevState) => [...prevState, newData])
  }

  const handleRemoveData = (data) => {
    setListPrice(listPrice.filter((item) => item !== data))
  }

  const handleSubmit = async () => {
    const updatePricedata = listPrice.map((item) => {
      if (item.sales_type.value !== '') {
        return {
          sales_type: undefined,
          sales_type_id: item.sales_type.value,
          additional_amount: parseFloat(item.additional_amount),
          discount_outlet: parseFloat(item.discount_outlet),
          discount_platform: parseFloat(item.discount_platform),
          hpp: 0,
          price: parseFloat(item.price),
          sell_price: parseFloat(item.sell_price),
          outlet_id: selectedOutlet.value,
          product_variant_sku: itemSku,
          product_price_id: item.product_price_id,
          discount: 0,
          discount_type: 'decimal',
          minimal_stock: 0,
          base_price: 0,
          is_active: item.is_active,
          action: item.action,
        }
      }
    })
    const body = {
      data: updatePricedata,
    }

    const res = await updateProductPrice(body)

    if (res?.response?.code === RESP.SUCCESS) {
      toast.success('Product price berhasil diupdate')
      refetch()
      setItemId!(undefined!)
    }

    return
  }

  useEffect(() => {
    if (priceList.length > 0) {
      setListPrice(
        priceList.map((item) => {
          return {
            ...item,
            sales_type: {
              label: item.sales_type?.name,
              value: item.sales_type?.id,
            },
            is_active: item.status,
            outlet_id: item.outlet_id,
            product_price_id: item.id,
            action: 'update',
          }
        })
      )
    }
  }, [priceList])

  useEffect(() => {
    if (selectedOutlet) {
      updateState({
        ...state,
        filter: {
          ...state.filter,
          set_outlet_id: Boolean(selectedOutlet?.value),
          outlet_id: selectedOutlet?.value,
        },
      })
    }
  }, [selectedOutlet])

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush'>
          <div className='card-body pt-0'>
            <table className='w-100'>
              <thead>
                <th className='px-4 w-200px'>
                  <label className='fw-bold'>Sales Type</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>Base Price</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>Discount Outlet</label>
                </th>
                {/* <th className='px-4'>
                  <label className='fw-bold'>Discount Platform</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>Additional Platform</label>
                </th> */}
                <th className='px-4'>
                  <label className='fw-bold'>Sell Price</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>Status</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'></label>
                </th>
              </thead>
              <tbody>
                {listPrice
                  .filter((item) => item.action !== 'delete')
                  .map((form, ix) => (
                    <tr key={ix} data-repeater-item='' className='border-bottom'>
                      <td className='p-4'>
                        <DropdownSelectAsyncPaginate
                          loadOptions={loadOptionsSalesType}
                          placeholder='-'
                          isDisabled={isReadOnly}
                          value={form.sales_type}
                          onChange={handleChangeForm('sales_type', form)}
                          cacheUniqs={listPrice.sales_type}
                        />
                      </td>
                      <td className='p-4'>
                        <input
                          value={formatRupiah(form.price)}
                          className='form-control py-2'
                          onChange={handleChangeForm('price', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        />
                      </td>
                      <td className='p-4'>
                        <input
                          value={formatRupiah(form.discount_outlet)}
                          className='form-control py-2'
                          onChange={handleChangeForm('discount_outlet', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        />
                      </td>
                      <td className='p-4 d-none'>
                        <input
                          value={formatRupiah(form.discount_platform)}
                          className='form-control py-2'
                          onChange={handleChangeForm('discount_platform', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        />
                      </td>
                      <td className='p-4 d-none'>
                        <input
                          value={formatRupiah(form.additional_amount)}
                          className='form-control py-2'
                          onChange={handleChangeForm('additional_amount', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        />
                      </td>
                      <td className='p-4'>
                        <input
                          value={formatRupiah(form.sell_price)}
                          className='form-control py-2 bg-gray-300'
                          onChange={handleChangeForm('sell_price', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          readOnly
                        />
                      </td>
                      <td className='p-4'>
                        <Toggle
                          // label="Is Active"
                          id={`isActive`}
                          checked={form.is_active}
                          onChange={handleChangeForm('is_active', form)}
                        />
                      </td>
                      {form.product_price_id === '' && (
                        <td>
                          <button
                            type='button'
                            data-repeater-delete=''
                            onClick={() => handleRemoveData(form)}
                            className='btn btn-sm btn-bg-light'
                          >
                            <KTIcon iconName='trash' className='fs-3 text-danger' />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
              </tbody>
            </table>
            {!isReadOnly && (
              <>
                <div className='form-group mt-5'>
                  <button
                    type='button'
                    data-repeater-create=''
                    className='btn btn-sm btn-light-primary'
                    onClick={() => handleAddData()}
                    disabled={isReadOnly || listPrice.find((item) => item.sales_type.value === '')}
                  >
                    <i className='ki-duotone ki-plus fs-2'></i>Add another price
                  </button>
                </div>
              </>
            )}
          </div>
          <div className='card-footer'>
            <div className='d-flex justify-content-end mt-5'>
              <div onClick={() => setItemId!(undefined!)} className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </div>
              {!isReadOnly && (
                <button
                  type='button'
                  className='btn btn-primary'
                  disabled={listPrice.find((item) => item.sales_type.value === '')}
                  onClick={() => handleSubmit()}
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}

export {ProductPriceModalForm}
