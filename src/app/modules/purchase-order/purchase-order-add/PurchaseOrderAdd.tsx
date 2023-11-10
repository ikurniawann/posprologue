import {KTCard, KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useEffect, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation} from 'react-router-dom'

const PurchaseOrderAdd = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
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

  useEffect(() => {
    if (window?.location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [window?.location])

  const onAddDetail = () => {
    const tmpDetails = detailsRef.current.slice(0)
    tmpDetails.push({
      raw_material: null,
      qty: '0',
      price: '0',
      tax: '0',
      subtotal: '0',
    })
    setDetails(tmpDetails)
  }

  const onDeleteDetail = (index: number) => {
    const tmpDetails = detailsRef.current.slice(0)
    const newDetails = tmpDetails.filter((_, i) => i !== index)
    if (newDetails.length === 0) {
      newDetails.push({
        raw_material: null,
        qty: '0',
        price: '0',
        tax: '0',
        subtotal: '0',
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
              <DropdownSelect
                value={{label: 'Outlet Bandung', value: 'asdf'}}
                isDisabled={isReadOnly}
              />
            </div>
            <div className='col-3'>
              <label>PIC</label>
              <DropdownSelect value={{label: 'Banu Rusman', value: 'ss'}} isDisabled={isReadOnly} />
            </div>
          </div>
          <div className='row mt-3'>
            <div className='col-3'>
              <label>Supplier</label>
              <DropdownSelect value={{label: 'Pasar', value: 'as'}} />
            </div>
            <div className='col-3'>
              <label>Tanggal Purchase</label>
              <SingleDatePicker disabled={isReadOnly} />
            </div>
            <div className='col-3'>
              <label>Tanggal Kirim</label>
              <SingleDatePicker disabled={isReadOnly} />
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
                {!isReadOnly && <th></th>}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6'>
              {details.length > 0 &&
                details.map((x, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td className='min-w-125px'>
                      {isReadOnly ? 'Oil Jasmine' : <DropdownSelect />}
                    </td>
                    <td className='w-125px min-w-125px'>
                      {isReadOnly ? (
                        '10 pcs'
                      ) : (
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Quantity'
                              aria-describedby='qty'
                            />
                            <span className='input-group-text' id='qty'>
                              pcs
                            </span>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? (
                        '5000/pcs'
                      ) : (
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Price'
                              aria-describedby='price'
                            />
                            <span className='input-group-text' id='price'>
                              /pcs
                            </span>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? (
                        '550/pcs'
                      ) : (
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Tax'
                              aria-describedby='tax'
                            />
                            <span className='input-group-text' id='tax'>
                              /pcs
                            </span>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? '5.550' : <input className='form-control py-3 w-125px' />}
                    </td>
                    {!isReadOnly && (
                      <td className='w-125px'>
                        <button
                          className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-5'
                          onClick={() => {
                            onDeleteDetail(i)
                          }}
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
            <button className='btn btn-primary' type='button' onClick={onAddDetail}>
              Add Raw Material
            </button>
          )}
          <div className='row mt-10'>
            <div className='col-6'>
              <label>Description</label>
              <textarea
                className='form-control'
                value='Lakukan quality control'
                readOnly={isReadOnly}
              />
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
        <Link to='/raw-material/purchase-order/list'>
          <a href='#' className='btn btn-light me-5'>
            {isReadOnly ? 'Back' : 'Cancel'}
          </a>
        </Link>
        {!isReadOnly && (
          <>
            <button
              className='btn btn-light-primary'
              // disabled={!isValid || !isGeneratedVariantsValid()}
              //   type='submit'
            >
              Save as Draft
            </button>
            <button
              className='btn btn-primary'
              // disabled={!isValid || !isGeneratedVariantsValid()}
              //   type='submit'
            >
              Submit for Approval
            </button>
          </>
        )}
      </div>
    </>
  )
}

export {PurchaseOrderAdd}
