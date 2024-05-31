import { KTIcon, isNotEmpty } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilter } from '@/app/modules/human-resources/employee/core/_models'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { initialFilter as initialFilterProduct } from '@/app/modules/product/core/_models'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { useListView } from '../../../core/ListViewProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { forIn } from 'lodash'
import { Spinner } from 'react-bootstrap'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { getProducts } from '@/app/modules/product/core/_requests'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { Product, initialFilterSalesType } from '../../../core/_models'
import { getSalesTypes } from '../../../core/_requests'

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
  discount_type: 'nominal',
  minimal_stock: 0,
  sales_type: {
    label: '',
    value: ''
  },
  base_price: 0,
  discount_outlet: 0,
  discount_platform: 0,
  additional_amount: 0,
  sell_price: 0,
  is_active: false,
  action: 'update'
}

const ProductPriceModalForm: React.FC<Props> = ({ data }) => {
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [listPrice, setListPrice] = useState<any>([initialListPrice])
  const {itemId, setItemId} = useListView()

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
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadSalesType(q, page)

    const filteredProduct = responseOptions.filter((itemParent) => !Boolean(listPrice.find(item =>
      itemParent.value === item.sales_type_id
    )))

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
        if (field === "sales_type") {
          return {
            ...item,
            [field]: e
          }
        } else {
          return {
            ...item,
            [field]: e.target.value
          }
        }
      } else {
        return item
      }
    })
    setListPrice(updatedData)
  }

  const handleDeleteData = (data) => {
    const updatedData = listPrice.map((item) => {
      if (item === data) {
        return {
          ...item,
          action: "delete"
        }
      } else {
        return item
      }
    })
    console.log(updatedData)
    setListPrice(updatedData)
  }

  const handleAddData = () => {
    const newData = {
      ...initialListPrice,
      action: "create"
    }
    setListPrice((prevState) => ([
      ...prevState,
      newData
    ]))
  }

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush'>
          <div className='card-body pt-0'>
            <table>
              <thead>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Sales Type</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>HPP</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Base Price</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Discount Outlet</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Discount Platform</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Additional Platform</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Sell Price</label>
                </th>
                <th className='w-100 w-md-200px'>
                  <label className='fw-bold'>Status</label>
                </th>
              </thead>
              <tbody>
              {listPrice.filter((item) => item.action !== "delete").map((form, ix) => (
                <tr
                  key={ix}
                  data-repeater-item=''
                  className='border-bottom'
                >
                  <td className='py-4'>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsSalesType}
                      placeholder='-'
                      isDisabled={enabledQuery || isReadOnly}
                      value={form.sales_type}
                      onChange={handleChangeForm("sales_type", form)}
                      cacheUniqs={listPrice}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.hpp}
                      className='form-control py-2'
                      onChange={handleChangeForm("hpp", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.price}
                      className='form-control py-2'
                      onChange={handleChangeForm("price", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.discount_outlet}
                      className='form-control py-2'
                      onChange={handleChangeForm("discount_outlet", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.discount_platform}
                      className='form-control py-2'
                      onChange={handleChangeForm("discount_platform", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.additional_amount}
                      className='form-control py-2'
                      onChange={handleChangeForm("additional_amount", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <input
                      value={form.sell_price}
                      className='form-control py-2'
                      onChange={handleChangeForm("sell_price", form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='py-4'>
                    <Toggle
                    // label="Is Active"
                    id={`isActive`}
                    checked={form.is_active}
                    onChange={() => handleChangeForm("is_active", form)} />
                  </td>
                  <td>
                  {!isReadOnly && (
                    <button
                      type='button'
                      data-repeater-delete=''
                      disabled={isReadOnly}
                      onClick={() => handleDeleteData(form)}
                      className='btn btn-sm btn-icon btn-light-danger'
                    >
                      <KTIcon iconName='cross' className='fs-1' />
                    </button>
                  )}
                  </td>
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
                    disabled={isReadOnly}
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
                  className='btn btn-primary'
                  // disabled={!generalFormValid || !isGeneratedVariantsValid()}
                  // onClick={handleSubmit}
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

export { ProductPriceModalForm }
