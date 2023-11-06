import {KTCard, KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useEffect, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link} from 'react-router-dom'

const PurchaseOrderAdd = () => {
  const [details, setDetails] = useState<any[]>([
    {
      raw_material: null,
      qty: '',
      price: '',
      tax: '',
      subtotal: '',
    },
  ])
  const detailsRef = useRef<any>()

  useEffect(() => {
    detailsRef.current = details
  }, [details])

  const onAddDetail = () => {
    const tmpDetails = detailsRef.current.slice(0)
    tmpDetails.push({
      raw_material: null,
      qty: '',
      price: '',
      tax: '',
      subtotal: '',
    })
    setDetails(tmpDetails)
  }

  const onDeleteDetail = (index: number) => {
    const tmpDetails = detailsRef.current.slice(0)
    console.log({tmpDetails})
    const newDetails = tmpDetails.filter((_, i) => i !== index)
    console.log({newDetails})
    if (newDetails.length === 0) {
      newDetails.push({
        raw_material: null,
        qty: '',
        price: '',
        tax: '',
        subtotal: '',
      })
    }
    setDetails(newDetails)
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
            <div className='col-3'>
              <label>Outlet</label>
              <DropdownSelect value={{label: 'Outlet Bandung', value: '1'}} isDisabled />
            </div>
            <div className='col-3'>
              <label>PIC</label>
              <DropdownSelect value={{label: 'Banu Rusman', value: 'asdf'}} isDisabled />
            </div>
          </div>
          <div className='row mt-3'>
            <div className='col-3'>
              <label>Supplier</label>
              <DropdownSelect value={{label: 'Pasar', value: 'ss'}} isDisabled />
            </div>
            <div className='col-3'>
              <label>Tanggal Purchase</label>
              <SingleDatePicker disabled />
            </div>
            <div className='col-3'>
              <label>Tanggal Kirim</label>
              <SingleDatePicker disabled />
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
              {details.length > 0 &&
                details.map((x, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td className='min-w-125px'>
                      {/* <DropdownSelect /> */}
                      Oil Jasmine
                    </td>
                    <td className='w-125px'>
                      {/* <input className='form-control py-3 w-125px' /> */}
                      10 pcs
                    </td>
                    <td className='w-125px'>
                      {/* <input className='form-control py-3 w-125px' /> */}
                      5.000/pcs
                    </td>
                    <td className='w-125px'>
                      {/* <input className='form-control py-3 w-125px' /> */}
                      550/pcs
                    </td>
                    <td className='w-125px'>
                      {/* <input className='form-control py-3 w-125px' /> */}
                      5.550/pcs
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <button className='btn btn-primary' type='button' onClick={onAddDetail}>
            Add Raw Material
          </button>
          <div className='row mt-10'>
            <div className='col-6'>
              <label>Description</label>
              <textarea className='form-control' value='Lakukan quality control' readOnly />
            </div>
            <div className='col-2'></div>
            <div className='col-4'>
              <div className='border rounded p-3 h-100 d-flex flex-column justify-content-center'>
                <IntlProvider locale='id'>
                  <div className='d-flex flex-row justify-content-between'>
                    <span className='text-muted'>Subtotal</span>
                    <span>
                      Rp. <FormattedNumber value={50000} />
                    </span>
                  </div>
                  <div className='d-flex flex-row justify-content-between'>
                    <span className='text-muted'>Total Tax</span>
                    <span>
                      Rp. <FormattedNumber value={5500} />
                    </span>
                  </div>
                  <div className='d-flex flex-row justify-content-between'>
                    <span className='text-muted fs-3 fw-bold'>Grand Total</span>
                    <span className='fs-3 fw-bold'>
                      Rp. <FormattedNumber value={55500} />
                    </span>
                  </div>
                </IntlProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='d-flex justify-content-end gap-3 mt-5'>
        <Link to='/master-data/raw-material/purchase-order/list'>
          <a href='#' className='btn btn-light me-5'>
            Cancel
          </a>
        </Link>

        <button
          className='btn btn-primary'
          // disabled={!isValid || !isGeneratedVariantsValid()}
          //   type='submit'
        >
          Approve
        </button>
      </div>
    </>
  )
}

export {PurchaseOrderAdd}
