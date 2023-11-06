const TopOutlets = () => {
  return (
    <div className='card card-flush shadow-wit-2 h-xl-100'>
      <div className='card-header pt-7'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold text-gray-800'>Top Outlets</span>

          <span className='text-gray-400 mt-1 fw-semibold fs-6'>Top 10</span>
        </h3>

        {/* <div className='card-toolbar'>
          <div className='card-toolbar'>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid w-250px ps-14'
              placeholder='Search user'
              value=''
            />
          </div>
        </div> */}
      </div>

      <div className='card-body pt-3 pb-4'>
        <div className='table-responsive'>
          <table className='table table-row-dashed align-middle gs-0 gy-4 my-0'>
            <thead>
              <tr className='fs-7 fw-bold text-gray-500 border-bottom-0'>
                <th className='p-0 min-w-20px'></th>
                <th className='p-0 min-w-200px'></th>
                <th className='p-0 min-w-150px'></th>
                <th className='p-0 min-w-125px'></th>
                <th className='p-0 min-w-100px'></th>
                <th className='p-0 w-50px'></th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    1
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Aston Mojokerto
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Timur
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    2
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Aryaduta Bandung
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Barat
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    3
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Grand Hyatt Jakarta
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - DKI Jakarta
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    4
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Padma Surabaya
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Timur
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    5
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Fontaine Semarang
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Tengah
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    6
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Grand Wahid Salatiga
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Tengah
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    7
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Grand Luxury Medan
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Sumatera Utara
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    8
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Vio Banjarmasin
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WITA - Kalimantan Selatan
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    9
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Novotel Pontianak
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WITA - Kalimantan Barat
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
                </td>
              </tr>
              <tr>
                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    10
                  </a>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      <a href='#' className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'>
                        Mondstadt Salatiga
                      </a>
                      <span className='text-gray-400 fw-semibold d-block fs-7'>
                        Area WIB - Jawa Tengah
                      </span>
                    </div>
                  </div>
                </td>

                <td className='text-end'>
                  <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>Rp. 58.000.000</span>
                  <span className='fw-semibold text-gray-400 d-block'>
                    Revenue after Tax & Service
                  </span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 920.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Revenue Sharing</span>
                </td>

                <td className='text-end'>
                  <a
                    href='#'
                    className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                  >
                    Rp. 1.300.000
                  </a>
                  <span className='text-gray-400 fw-semibold d-block fs-7'>Service Sharing</span>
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
