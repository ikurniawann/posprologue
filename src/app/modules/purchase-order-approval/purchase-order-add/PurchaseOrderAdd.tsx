import {useSwal} from '@/app/core/SwalProvider'
import {formatRupiah, removeDots} from '@/app/utils'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import {useMemo, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {DetailResponseProvider, useDetailResponse} from '../core/DetailResponseProvider'
import {approveOrder, rejectOrder} from '../core/_requests'
import {toast} from 'react-toastify'

const PurchaseOrderAdd = () => {
  const {id} = useParams()
  const {data} = useDetailResponse()
  const {swal} = useSwal()
  const navigate = useNavigate()

  const onlyView = useMemo(() => {
    return data?.status?.toLowerCase() === 'approved' || data?.status?.toLowerCase() === 'rejected'
  }, [data])

  const sumSubtotal = useMemo(() => {
    let subtotal = 0
    data?.request_value_data?.po_details?.forEach((x) => {
      const price = parseInt(removeDots(x?.price?.toString()) || '0')
      const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
      // const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

      const sub = price * qty
      subtotal += sub
    })

    return subtotal
  }, [data?.request_value_data?.po_details])

  const sumTax = useMemo(() => {
    let taxes = 0
    data?.request_value_data?.po_details?.forEach((x) => {
      const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
      const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

      const sub = tax * qty
      taxes += sub
    })

    return taxes
  }, [data?.request_value_data?.po_details])

  const confirmApprove = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin approve order ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-primary',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {
          const res = await approveOrder(id || '')
          if (res?.response?.code === RESP.SUCCESS) {
            // swal.fire({
            //   title: 'Data berhasil di-approve',
            //   icon: 'success',
            //   buttonsStyling: false,
            //   confirmButtonText: 'Ok, mengerti!',
            //   customClass: {
            //     confirmButton: 'btn fw-bold btn-primary',
            //   },
            // })
            toast.success('PO berhasil di-approve')
            navigate('/raw-material/purchase-order/approval/list')
            return
          }

          swal.fire({
            title: res?.response?.message_id,
            icon: 'error',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })
        }
      })
  }

  const confirmReject = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin reject order ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-primary',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {
          const res = await rejectOrder(id || '')
          if (res?.response?.code === RESP.SUCCESS) {
            // swal.fire({
            //   title: 'Data berhasil di-approve',
            //   icon: 'success',
            //   buttonsStyling: false,
            //   confirmButtonText: 'Ok, mengerti!',
            //   customClass: {
            //     confirmButton: 'btn fw-bold btn-primary',
            //   },
            // })
            toast.success('PO berhasil di-reject')
            navigate('/raw-material/purchase-order/approval/list')
            return
          }

          swal.fire({
            title: res?.response?.message_id,
            icon: 'error',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })
        }
      })
  }

  return (
    <>
      <div className='card card-flush'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>General</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <div className='row'>
            <div className='col-6'>
              <label>Outlet</label>
              <DropdownSelect
                value={{
                  label: data?.request_value_data?.outlet_name,
                  value: data?.request_value_data?.outlet_id,
                }}
                isDisabled
              />
            </div>
            <div className='col-6'>
              <label>PIC</label>
              <DropdownSelect
                value={{
                  label: data?.request_value_data?.pic_name,
                  value: data?.request_value_data?.pic_id,
                }}
                isDisabled
              />
            </div>
          </div>
          <div className='row mt-3'>
            <div className='col-4'>
              <label>Supplier</label>
              <DropdownSelect
                value={{
                  label: data?.request_value_data?.supplier_name,
                  value: data?.request_value_data?.supplier_id,
                }}
                isDisabled
              />
            </div>
            <div className='col-4'>
              <label>Tanggal Purchase</label>
              <SingleDatePicker
                disabled
                customInput={
                  <input
                    type='text'
                    className='form-control w-100 pe-10'
                    disabled={true}
                    readOnly={true}
                    value={moment(data?.request_value_data?.po_date).format('DD MMMM yyyy')}
                  />
                }
              />
            </div>
            <div className='col-4'>
              <label>Tanggal Kirim</label>
              <SingleDatePicker
                disabled
                customInput={
                  <input
                    type='text'
                    className='form-control w-100 pe-10'
                    disabled={true}
                    readOnly={true}
                    value={moment(data?.request_value_data?.due_date_receive).format(
                      'DD MMMM yyyy'
                    )}
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>
      <div className='card card-flush mt-5'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Detail</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <table
            id='kt_table_users'
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                <th>No</th>
                <th>Raw Material</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Tax</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6'>
              {(data?.request_value_data?.po_details || []).length > 0 &&
                (data?.request_value_data?.po_details || []).map((x, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td className='min-w-125px'>{x?.raw_material_name}</td>
                    <td className='w-125px'>{`${x?.quantity} ${x?.unit_large_name}`}</td>
                    <td className='w-125px'>
                      {`${formatRupiah(x?.price || 0)}/${x?.unit_large_name}`}
                    </td>
                    <td className='w-125px'>
                      {`${formatRupiah(x?.tax || 0)}/${x?.unit_large_name}`}
                    </td>
                    <td className='w-125px'>{formatRupiah(x?.subtotal || 0)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <div className='row mt-10'>
            <div className='col-6'>
              <label>Description</label>
              <textarea
                className='form-control'
                value={data?.request_value_data?.remarks}
                readOnly
              />
            </div>
            <div className='col-1'></div>
            <div className='col-5'>
              <div className='border-dashed border-gray-300 card-rounded p-9 bg-lighten h-100 d-flex flex-column justify-content-center w-100'>
                <IntlProvider locale='id'>
                  <div className='d-flex flex-row justify-content-between mb-3'>
                    <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</span>
                    <span className='fw-bold fs-6 text-gray-800'>
                      <FormattedNumber value={data?.request_value_data?.po_details?.length || 0} />
                    </span>
                  </div>
                  <div className='d-flex flex-row justify-content-between mb-3'>
                    <span className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</span>
                    <span className='fw-bold fs-6 text-gray-800'>
                      Rp. <FormattedNumber value={sumSubtotal} />
                    </span>
                  </div>
                  <div className='d-flex flex-row justify-content-between mb-3'>
                    <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Tax</span>
                    <span className='fw-bold fs-6 text-gray-800'>
                      Rp. <FormattedNumber value={sumTax} />
                    </span>
                  </div>
                  <div className='d-flex flex-row justify-content-between'>
                    <span className='text-muted fs-3 fw-bold'>Grand Total</span>
                    <span className='fs-3 fw-bold'>
                      Rp. <FormattedNumber value={sumSubtotal + sumTax} />
                    </span>
                  </div>
                </IntlProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='d-flex justify-content-end gap-3 mt-5'>
        <Link to='/raw-material/purchase-order/approval/list'>
          <a href='#' className='btn btn-light'>
            Cancel
          </a>
        </Link>
        {!onlyView && (
          <>
            <button className='btn btn-danger' type='button' onClick={confirmReject}>
              Reject
            </button>
            <button className='btn btn-primary' type='button' onClick={confirmApprove}>
              Approve
            </button>
          </>
        )}
      </div>
    </>
  )
}

const PurchaseOrderApprovalDetailWrapper = () => {
  return (
    <>
      <DetailResponseProvider>
        <PurchaseOrderAdd />
      </DetailResponseProvider>
    </>
  )
}

export {PurchaseOrderApprovalDetailWrapper}
