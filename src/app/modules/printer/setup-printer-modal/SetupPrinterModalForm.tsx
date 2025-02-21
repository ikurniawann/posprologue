import { isNotEmpty } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { useProductPrice } from '@/app/modules/product-price/core/PriceProvider'
import { useProductPriceResponseData } from '@/app/modules/product-price/core/ProductPriceResponseProvider'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { useProductPriceRequest } from '../../product-price/core/ProductPriceRequestProvider'
import { useQueryResponse } from '../../product-price/core/QueryResponseProvider'
import { Printer } from '../core/_models'
import { createPrinter, updatePrinter } from '../core/_requests'
import { useListView } from '../core/ListViewProvider'

type Props = {
  isLoading?: boolean
  data?: Printer
}

const printerScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  ip_address: Yup.string().required('Kode tidak boleh kosong'),
  outlet_id: Yup.string().nullable().default(''),
  is_main: Yup.bool().nullable().default(false),
  status: Yup.bool().nullable().default(false),
  category_product_guid: Yup.array().nullable().default([]),
})

const printerInitialValue = {
  name: '',
  outlet_id: '',
  ip_address: '',
  is_main: false,
  status: false,
  category_product_guid: [''],
}

const SetupPrinterModalForm: React.FC<Props> = ({data}) => {
  console.log('SetupPrinterModalForm', data)
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [listPrice, setListPrice] = useState<any>([printerInitialValue])
  const {itemId, setItemId} = useListView()
  const navigate = useNavigate()
  const priceList = useProductPriceResponseData()
  const {selectedOutlet, itemSku} = useProductPrice()
  const {refetch} = useQueryResponse()
  const {state, updateState} = useProductPriceRequest()

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = useFormik({
    validationSchema: printerScheme,
    initialValues: printerInitialValue,
    onSubmit: (values) => {
      if (!data) {
        createPrinter(values)
          .then((data) => {
            toast.success('Printer berhasil dibuat')
            // navigate(`/master-data/outlet/printer/${id}`)
            refetch()
            setItemId!(undefined!)
          })
          .catch((err) => console.error(err))
        return
      }

      updatePrinter(data.guid ?? '', values)
        .then((data) => {
          toast.success('Printer berhasil diubah')
          // navigate(`/master-data/outlet/printer/${id}`)
          refetch()
          setItemId!(undefined!)
        })
        .catch((err) => console.error(err))
    },
  })

  const handleChangeForm = (field: string, data: any) => (e: any) => {
    const updatedData = listPrice.map((item) => {
      if (item === data) {
        if (field === 'status' || field === 'is_main') {
          setFieldValue(field, !data)
        } else {
          setFieldValue(field, data)
        }
      } else {
        return item
      }
    })
    setListPrice(updatedData)
  }

  useEffect(() => {
    if (data) {
      setValues({
        name: data?.name || '',
        ip_address: data?.ip_address || '',
        is_main: data?.is_main || false,
        status: data?.status || false,
        outlet_id: data.outlet_id?.guid || '',
        category_product_guid: data.category_product_guid || []
      })
    }
  }, [])

  // const handleSubmit = async () => {
  //   const updatePricedata = listPrice.map((item) => {
  //     if (item.sales_type.value !== '') {
  //       return {
  //         sales_type: undefined,
  //         sales_type_id: item.sales_type.value,
  //         additional_amount: parseFloat(item.additional_amount),
  //         discount_outlet: parseFloat(item.discount_outlet),
  //         discount_platform: parseFloat(item.discount_platform),
  //         hpp: 0,
  //         price: parseFloat(item.price),
  //         sell_price: parseFloat(item.sell_price),
  //         outlet_id: selectedOutlet.value,
  //         product_variant_sku: itemSku,
  //         product_price_id: item.product_price_id,
  //         discount: 0,
  //         discount_type: 'decimal',
  //         minimal_stock: 0,
  //         base_price: 0,
  //         is_active: item.is_active,
  //         action: item.action,
  //       }
  //     }
  //   })
  //   const body = {
  //     data: updatePricedata,
  //   }

  //   const res = await updateProductPrice(body)

  //   if (res?.response?.code === RESP.SUCCESS) {
  //     toast.success('Printer berhasil diupdate')
  //     refetch()
  //     setItemId!(undefined!)
  //   }

  //   return
  // }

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
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush'>
          <div className='card-body pt-0'>
            <table className='w-100'>
              <thead>
                <th className='px-4'>
                  <label className='fw-bold'>Name</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>IP Address</label>
                </th>
                <th className='px-4'>
                  <label className='fw-bold'>Status</label>
                </th>
                {/* <th className='px-4'>
                  <label className='fw-bold'></label>
                </th> */}
              </thead>
              <tbody>
                {listPrice
                  .filter((item) => item.action !== 'delete')
                  .map((form, ix) => (
                    <tr key={ix} data-repeater-item='' className='border-bottom'>
                      <td className='p-4'>
                        {/* <input
                          value={form.name}
                          className='form-control py-2'
                          onChange={handleChangeForm('name', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        /> */}
                        <InputGroup
                          isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                          errorMessage={errors?.name}
                          value={values.name}
                          onChange={handleChange('name')}
                          onBlur={handleBlur('name')}
                          disabled={isReadOnly}
                        />
                      </td>
                      <td className='p-4'>
                        {/* <input
                          value={form.ip_address}
                          className='form-control py-2'
                          onChange={handleChangeForm('ip_address', form)}
                          style={{borderRadius: '0 0 0 0'}}
                          onBlur={() => calculateSellPrice(form)}
                        /> */}
                        <InputGroup
                          isValid={!(Boolean(errors?.ip_address) && Boolean(touched.ip_address))}
                          errorMessage={errors?.ip_address}
                          value={values.ip_address}
                          onChange={handleChange('ip_address')}
                          onBlur={handleBlur('ip_address')}
                          disabled={isReadOnly}
                        />
                      </td>
                      <td className='p-4'>
                        <Toggle
                          // label="Is Active"
                          id={`status`}
                          checked={values.status}
                          onChange={handleChangeForm('status', values.status)}
                        />
                      </td>
                      {/* <td>
                          <button
                            type='button'
                            data-repeater-delete=''
                            onClick={() => handleRemoveData(form)}
                            className='btn btn-sm btn-bg-light'
                          >
                            <KTIcon iconName='trash' className='fs-3 text-danger' />
                          </button>
                        </td> */}
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* {!isReadOnly && (
              <>
                <div className='form-group mt-5'>
                  <button
                    type='button'
                    data-repeater-create=''
                    className='btn btn-sm btn-light-primary'
                    onClick={() => handleAddData()}
                    disabled={isReadOnly || listPrice.find((item) => item.name === '' && item.ip_address === '')}
                  >
                    <i className='ki-duotone ki-plus fs-2'></i>Add another price
                  </button>
                </div>
              </>
            )} */}
          </div>
          <div className='card-footer'>
            <div className='d-flex justify-content-end'>
              <div onClick={() => setItemId!(undefined!)} className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </div>
              {!isReadOnly && <button className='btn btn-primary'>Save Changes</button>}
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}

export { SetupPrinterModalForm }

