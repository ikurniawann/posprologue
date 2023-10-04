const TopOutlets = () => {
  return (
    <div className='card card-flush h-xl-100'>
      <div className='card-header pt-7'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold text-gray-800'>Top Outlets</span>

          <span className='text-gray-400 mt-1 fw-semibold fs-6'>Top 10</span>
        </h3>

        <div className='card-toolbar'>
          <div className='card-toolbar'>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid w-250px ps-14'
              placeholder='Search user'
              value=''
            />
          </div>
        </div>
      </div>

      <div className='card-body pt-3 pb-4'>
        <div className='table-responsive'>
          <table className='table table-row-dashed align-middle gs-0 gy-4 my-0'>
            <thead>
              <tr className='fs-7 fw-bold text-gray-500 border-bottom-0'>
                <th className='p-0 min-w-200px'></th>
                <th className='p-0 min-w-150px'></th>
                <th className='p-0 min-w-125px'></th>
                <th className='p-0 min-w-100px'></th>
                <th className='p-0 w-50px'></th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='symbol symbol-circle symbol-40px me-3'>
                      <img
                        src={process.env.PUBLIC_URL + '/media/avatars/300-1.jpg'}
                        className=''
                        alt=''
                      />
                    </div>

                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Brooklyn Simmons
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>Zuid Area</span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>5.830.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    28
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                </td>

                <td className='float-end text-end border-0'>
                  <div className='rating'>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                  </div>

                  <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>Rating: 4.7</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                  >
                    <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='symbol symbol-circle symbol-40px me-3'>
                      <img
                        src={process.env.PUBLIC_URL + '/media/avatars/300-2.jpg'}
                        className=''
                        alt=''
                      />
                    </div>

                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Annette Black
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>Zuid Area</span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>28.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    120
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                </td>

                <td className='float-end text-end border-0'>
                  <div className='rating'>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                  </div>

                  <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>Rating: 4.6</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                  >
                    <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='symbol symbol-circle symbol-40px me-3'>
                      <img
                        src={process.env.PUBLIC_URL + '/media/avatars/300-12.jpg'}
                        className=''
                        alt=''
                      />
                    </div>

                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Esther Howard
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>Zuid Area</span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 9.300.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    67
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                </td>

                <td className='float-end text-end border-0'>
                  <div className='rating'>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                  </div>

                  <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>Rating: 4.5</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                  >
                    <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='symbol symbol-circle symbol-40px me-3'>
                      <img
                        src={process.env.PUBLIC_URL + '/media/avatars/300-11.jpg'}
                        className=''
                        alt=''
                      />
                    </div>

                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Guy Hawkins
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>Zuid Area</span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 8.150.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    51
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                </td>

                <td className='float-end text-end border-0'>
                  <div className='rating'>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label '>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                  </div>

                  <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>Rating : 4</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                  >
                    <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='symbol symbol-circle symbol-40px me-3'>
                      <img
                        src={process.env.PUBLIC_URL + '/media/avatars/300-3.jpg'}
                        className=''
                        alt=''
                      />
                    </div>

                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Marvin McKinney
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>Zuid Area</span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 15.500.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    70
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                </td>

                <td className='float-end text-end border-0'>
                  <div className='rating'>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                    <div className='rating-label checked'>
                      <i className='ki-duotone ki-star fs-6'></i>{' '}
                    </div>
                  </div>

                  <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>Rating: 4.8</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                  >
                    <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default TopOutlets
