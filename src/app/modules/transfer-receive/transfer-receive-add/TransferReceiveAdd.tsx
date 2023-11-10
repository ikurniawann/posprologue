import {KTCard, KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useEffect, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation} from 'react-router-dom'
import Select from 'react-select'

const TransferReceiveAdd = () => {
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
              <label>Outlet Request</label>
              <DropdownSelect
                value={{label: 'Outlet Bandung', value: 'Outlet Bandung'}}
                isDisabled={isReadOnly}
              />
            </div>
            <div className='col-3'>
              <label>PIC</label>
              <DropdownSelect value={{label: 'Banu Rusman', value: 'ss'}} isDisabled={isReadOnly} />
            </div>
            <div className='col-3'>
              <label>Request Date</label>
              <SingleDatePicker disabled={isReadOnly} />
            </div>
          </div>
          <div className='row mt-3'>
            <div className='col-3'>
              <label>Outlet Source</label>
              <DropdownSelect
                value={{label: 'Outlet Jakarta', value: 'Outlet Jakarta'}}
                isDisabled={isReadOnly}
              />
            </div>
            <div className='col-3'>
              <label>PIC</label>
              <DropdownSelect value={{label: 'John Doe', value: 'ss'}} isDisabled={isReadOnly} />
            </div>
            <div className='col-3'>
              <label>Transfer Date</label>
              <SingleDatePicker disabled={isReadOnly} />
            </div>
          </div>
          <div className='row mt-3'>
            <div className='col-3'>
              <label>Outlet Destination</label>
              <DropdownSelect
                value={{label: 'Outlet Jakarta', value: 'Outlet Jakarta'}}
                isDisabled={isReadOnly}
              />
            </div>
            <div className='col-3'>
              <label>PIC</label>
              <DropdownSelect value={{label: 'John Doe', value: 'ss'}} isDisabled={isReadOnly} />
            </div>
            <div className='col-3'>
              <label>Receive Date</label>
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
                <th>Category</th>
                <th>Stock Outlet</th>
                <th>Request</th>
                <th>Transfer</th>
                <th></th>
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6'>
              {details.length > 0 &&
                details.map((x, i) => (
                  <tr key={i}>
                    <td className='w-50px'>{i + 1}</td>
                    <td className='w-125px min-w-125px'>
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
                              disabled
                              value={'Category 1'}
                            />
                          </div>
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? (
                        '5000 pcs (50 Dus)'
                      ) : (
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Price'
                              aria-describedby='price'
                              disabled
                              value={'5000 pcs (50 Dus)'}
                            />
                          </div>
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? (
                        '5000 pcs (50 Dus)'
                      ) : (
                        <div className='d-flex gap-2'>
                          <input
                            type='text'
                            className='form-control'
                            aria-label='Tax'
                            aria-describedby='tax'
                          />
                          <Select
                            value={{label: 'Dus', value: 'Dus'}}
                            styles={{
                              control: (base) => ({
                                ...base,
                                width: '100px',
                                borderRadius: '5px',
                                height: '100%',
                              }),
                            }}
                          />
                        </div>
                      )}
                    </td>
                    <td className='w-125px'>
                      {isReadOnly ? (
                        '550/pcs'
                      ) : (
                        <div className='d-flex gap-2'>
                          <input
                            type='text'
                            className='form-control'
                            aria-label='Tax'
                            aria-describedby='tax'
                          />
                          <Select
                            value={{label: 'Dus', value: 'Dus'}}
                            styles={{
                              control: (base) => ({
                                ...base,
                                width: '100px',
                                borderRadius: '5px',
                                height: '100%',
                              }),
                            }}
                          />
                        </div>
                      )}
                    </td>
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
                    <span className='text-muted'>Total Item</span>
                    <span>1</span>
                  </div>
                  <div className='d-flex flex-row justify-content-between'>
                    <span className='text-muted fs-3 fw-bold'>Total Quantity</span>
                    <span className='fs-3 fw-bold'>500</span>
                  </div>
                </IntlProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='d-flex justify-content-end gap-3 mt-5'>
        <Link to='/raw-material/transfer/receive/list'>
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

export {TransferReceiveAdd}
