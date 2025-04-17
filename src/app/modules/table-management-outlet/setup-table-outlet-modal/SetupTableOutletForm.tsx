import { isNotEmpty, KTIcon } from '@/_metronic/helpers'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { useProductPrice } from '@/app/modules/product-price/core/PriceProvider'
import { formatRupiah, removeDots } from '@/app/utils'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { initialFilterTableGroup } from '../../table-management-group/core/_models'
import { getTableGroup } from '../../table-management-group/core/_requests'
import { useListView } from '../core/ListViewProvider'
import { useQueryRequest } from '../core/QueryRequestProvider'
import { useQueryResponse } from '../core/QueryResponseProvider'
import { TableOutlet } from '../core/_models'
import { createTableOutlet, updateTableOutlet } from '../core/_requests'

type Props = {
  isLoading?: boolean
  data?: TableOutlet
}

const tableOutletScheme = Yup.object().shape({
  table_group: Yup.object().required('Group tidak boleh kosong'),
})

const tableOutletInitialValue = {
  table_group: {label: '', value: ''},
}

const initialListTable = {
  table_master_guid: '',
  name: '',
  pax: 0,
  status: 'nonactive',
  action: 'create',
}

const SetupTableOutletModalForm: React.FC<Props> = ({data}) => {
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {itemId, setItemId, itemIdForUpdate, outletGuid} = useListView()
  const {selectedOutlet, itemSku} = useProductPrice()
  const {refetch} = useQueryResponse()
  const {state, updateState} = useQueryRequest()
  const [listTable, setListTable] = useState<any>([initialListTable])

  const loadGroupTable = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterTableGroup
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name_value = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getTableGroup(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid || '',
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

  const loadOptionsGroupTable: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadGroupTable(q, page)

    // const filteredProduct = responseOptions.filter(
    //   (itemParent) => !Boolean(itemParent.value === data?.table_group?.guid)
    // )

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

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
    validationSchema: tableOutletScheme,
    initialValues: tableOutletInitialValue,
    onSubmit: (values) => {
      if (!data) {
        const request = {
          table_group_guid: values.table_group.value,
          outlet_guid: outletGuid,
          table_master: listTable.map((table) => ({
            name: table.name,
            status: table.status,
            pax: table.pax,
          })),
        }

        createTableOutlet(request)
          .then((data) => {
            toast.success('Table Outlet berhasil dibuat')
            // navigate(`/master-data/outlet/printer/${id}`)
            refetch()
            setItemId!(undefined!)
          })
          .catch((err) => console.error(err))
        return
      }

      const request = {
        table_group_guid: values.table_group.value,
        name: listTable[0].name,
        pax: listTable[0].pax,
        status: listTable[0].status,
      }

      updateTableOutlet(data.guid ?? '', request)
        .then((data) => {
          toast.success('Table Outlet berhasil diubah')
          // navigate(`/master-data/outlet/printer/${id}`)
          refetch()
          setItemId!(undefined!)
        })
        .catch((err) => console.error(err))
    },
  })

  const handleChangeForm = (field: string, data: any) => (e: any) => {
    const updatedData = listTable.map((item) => {
      if (item === data) {
        if (field === 'name') {
          return {
            ...item,
            [field]: e.target.value,
          }
        } else if (field === 'status') {
          return {
            ...item,
            [field]: e.target.checked ? 'active' : 'nonactive',
          }
        } else {
          let pax
          if (e.target.value !== '') {
            pax = parseInt(removeDots(e.target.value?.toString()))
          } else {
            pax = parseInt(removeDots('0'))
          }
          return {
            ...item,
            [field]: pax,
          }
        }
      } else {
        return item
      }
    })
    setListTable(updatedData)
  }

  const handleAddData = () => {
    const newData = {
      ...initialListTable,
      action: 'create',
    }
    setListTable((prevState) => [...prevState, newData])
  }

  const handleRemoveData = (data) => {
    setListTable(listTable.filter((item) => item !== data))
  }

  useEffect(() => {
    if (data) {
      setValues({
        table_group: {value: data?.table_group?.guid || '', label: data.table_group?.name || ''},
      })

      setListTable([
        {
          status: data.status,
          name: data.name,
          pax: data.pax,
          table_master_guid: data.guid,
          action: 'update',
        },
      ])

      if (itemIdForUpdate === 1) {
        setIsReadOnly(false)
      } else {
        setIsReadOnly(true)
      }
    } else {
      setValues({
        table_group: {label: '', value: ''},
      })
    }
  }, [])

  // useEffect(() => {
  // if (selectedOutlet) {
  //   updateState({
  //     ...state,
  //     filter: {
  //       ...state.filter,
  //       set_outlet_id: Boolean(selectedOutlet?.value),
  //       outlet_id_value: selectedOutlet?.value,
  //     },
  //   })
  // }
  // }, [selectedOutlet])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10 py-4'>
        <div className='row border-bottom'>
          <div className='col-md-3 mb-5 ms-4'>
            <label className='form-label fw-bold'>Group</label>
            <DropdownSelectAsyncPaginate
              loadOptions={loadOptionsGroupTable}
              placeholder='-'
              isDisabled={isReadOnly}
              value={values.table_group}
              onChange={(e: any) => {
                setFieldValue('table_group', e)
              }}
              onBlur={handleBlur('table_group')}
            />
          </div>
        </div>
        <table className='w-100'>
          <thead>
            <th className='px-4'>
              <label className='fw-bold'>Nama</label>
            </th>
            <th className='px-4'>
              <label className='fw-bold'>Pax</label>
            </th>
            <th className='px-4'>
              <label className='fw-bold'>Status</label>
            </th>
            <th className='px-4'>
              <label className='fw-bold'></label>
            </th>
          </thead>
          <tbody>
            {listTable
              .filter((item) => item.action !== 'delete')
              .map((form, ix) => (
                <tr key={ix} data-repeater-item='' className='border-bottom'>
                  <td className='p-4'>
                    <input
                      value={form.name}
                      className='form-control py-2'
                      onChange={handleChangeForm('name', form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='p-4'>
                    <input
                      value={formatRupiah(form.pax)}
                      className='form-control py-2'
                      onChange={handleChangeForm('pax', form)}
                      style={{borderRadius: '0 0 0 0'}}
                    />
                  </td>
                  <td className='p-4'>
                    <Toggle
                      id={`status`}
                      checked={form.status.toLowerCase() === 'active'}
                      disabled={isReadOnly}
                      onChange={handleChangeForm('status', form)}
                    />
                  </td>
                  {form.table_master_guid === '' && (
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
        {!isReadOnly && itemIdForUpdate !== 1 && (
          <>
            <div className='form-group mt-5'>
              <button
                type='button'
                data-repeater-create=''
                className='btn btn-sm btn-light-primary'
                onClick={() => handleAddData()}
                disabled={isReadOnly || listTable.find((item) => item.name === '')}
              >
                <i className='ki-duotone ki-plus fs-2'></i>Add another table
              </button>
            </div>
          </>
        )}
        <div className='card-footer'>
          <div className='d-flex justify-content-end'>
            <div onClick={() => setItemId!(undefined!)} className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </div>
            {!isReadOnly && (
              <button
                className='btn btn-primary'
                disabled={
                  !Boolean(values.table_group?.value) || listTable.find((item) => item.name === '')
                }
              >
                Save Changes
              </button>
            )}
          </div>
        </div>
      </div>
    </form>
  )
}

export { SetupTableOutletModalForm }

