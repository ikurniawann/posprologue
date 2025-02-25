import { isNotEmpty } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { useProductPrice } from '@/app/modules/product-price/core/PriceProvider'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { FilterProductCategory } from '../../product-category/core/_models'
import { getProductCategories } from '../../product-category/core/_requests'
import { CreatedBy, Printer } from '../core/_models'
import { createPrinter, updatePrinter } from '../core/_requests'
import { useListView } from '../core/ListViewProvider'
import { useQueryRequest } from '../core/QueryRequestProvider'
import { useQueryResponse } from '../core/QueryResponseProvider'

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
  category_product: Yup.array().nullable().default([]),
})

const printerInitialValue = {
  name: '',
  outlet_id: '',
  ip_address: '',
  is_main: false,
  status: false,
  category_product: [''],
}

const SetupPrinterModalForm: React.FC<Props> = ({data}) => {
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {itemId, setItemId, itemIdForUpdate, outletGuid} = useListView()
  const {selectedOutlet, itemSku} = useProductPrice()
  const {refetch} = useQueryResponse()
  const {state, updateState} = useQueryRequest()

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
      console.log('values', values)
      if (!data) {

        const transformedObject = {
          ...values,
          category_product_guid: values.category_product.map((item: any) => item.value)
        };
        console.log('createPrinter', transformedObject)
        createPrinter(transformedObject)
          .then((data) => {
            toast.success('Printer berhasil dibuat')
            // navigate(`/master-data/outlet/printer/${id}`)
            refetch()
            setItemId!(undefined!)
          })
          .catch((err) => console.error(err))
        return
      }

      const transformedObject = {
        ...values,
        category_product_guid: values.category_product.map((item: any) => item.value)
      };
      console.log('updatePrinter', transformedObject)
      updatePrinter(data.guid ?? '', transformedObject)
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
    setFieldValue(field, e.target.checked)
  }

  const loadProductCategory = async (inputValue: any, page: number) => {
    try {
      const requestBody = {
        filter: {
          name: '',
          set_name: false,
          set_code_category: false,
          code_category: '',
          set_description: false,
          description: '',
          set_order_number: false,
          order_number: 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterProductCategory>
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getProductCategories(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.id || '',
          label: item.name || '',
        })) || []

      options = options.filter(
        (itemParent) =>
          !Boolean(values.category_product.find((item: any) => itemParent.value === item.value))
      )

      if (page === 1 && options.length > 1 && !requestBody!.filter!.set_name) {
        options = [
          ...options,
        ]
      }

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

  const loadOptionsCatgoryProduct: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadProductCategory(q, page)

    const filteredList = responseOptions?.filter(
      (itemParent) =>
        !Boolean(values.category_product.find((item: any) => itemParent.value === item.guid))
    )

    return {
      options: filteredList,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    if (data) {
      setValues({
        name: data?.name || '',
        ip_address: data?.ip_address || '',
        is_main: data?.is_main || false,
        status: data?.status || false,
        outlet_id: data.outlet_id?.guid || '',
        category_product: data?.category_product?.map((x: CreatedBy) => ({value: x.guid, label: x.name})) as any[] || [],
      })
      
      if (itemIdForUpdate === 1) {
        setIsReadOnly(false)
      } else {
        setIsReadOnly(true)
      }
    } else {
      setValues({
        name: '',
        ip_address: '',
        is_main: false,
        status: false,
        outlet_id: outletGuid || '',
        category_product: [],
      })
    }

  }, [])

  useEffect(() => {
    if (selectedOutlet) {
      updateState({
        ...state,
        filter: {
          ...state.filter,
          set_outlet_id: Boolean(selectedOutlet?.value),
          outlet_id_value: selectedOutlet?.value,
        },
      })
    }
  }, [selectedOutlet])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-12 col-lg-5 mb-10'>
                <InputGroup
                  label='Name'
                  isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                  errorMessage={errors?.name}
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-5 mb-10'>
                <InputGroup
                  label='IP Address'
                  isValid={!(Boolean(errors?.ip_address) && Boolean(touched.ip_address))}
                  errorMessage={errors?.ip_address}
                  value={values.ip_address}
                  onChange={handleChange('ip_address')}
                  onBlur={handleBlur('ip_address')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-1 mb-10'>
                <label className='form-label'>Status</label>
                <Toggle
                  id={`status`}
                  checked={values.status}
                  disabled={isReadOnly}
                  onChange={handleChangeForm('status', values.status)}
                />
              </div>
              <div className='col-12 col-lg-1 mb-10'>
                <label className='form-label'>Main</label>
                <Toggle
                  id={`is_main`}
                  checked={values.is_main}
                  disabled={isReadOnly}
                  onChange={handleChangeForm('is_main', values.is_main)}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-12 col-lg-5 mb-10'>
                <label className='form-label'>Category</label>
                <DropdownSelectAsyncPaginate
                  loadOptions={loadOptionsCatgoryProduct}
                  placeholder='Select Product Category'
                  isMulti
                  isDisabled={isReadOnly}
                  value={values?.category_product}
                  cacheUniqs={values?.category_product}
                  onChange={(e: any) => {
                    setFieldValue('category_product', e);
                  }}
                />
              </div>
            </div>
          </div>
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
    </form>
  )
}

export { SetupPrinterModalForm }

