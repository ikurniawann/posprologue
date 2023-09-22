const TransactionReportHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div className='row'>
        <div className='d-flex align-items-center position-relative my-1 col-lg-6'>
        <div className='card-toolbar'>
          <ul className='nav'>
            <li className='nav-item'>
              <a
                className='nav-link btn btn-lg btn-color-muted btn-active btn-active-light-primary active fw-bold px-4 me-5'
                data-bs-toggle='tab'
                href='#kt_table_widget_5_tab_1'
              >
                Today
              </a>
            </li>
            <li className='nav-item'>
              <a
                className='nav-link btn btn-lg btn-color-muted btn-active btn-active-light-primary fw-bold px-4 me-5'
                data-bs-toggle='tab'
                href='#kt_table_widget_5_tab_2'
              >
                Yesterday
              </a>
            </li>
          </ul>
        </div>
          <select
            className='form-select fw-bolder px-6 w-200px'
            data-kt-select2='true'
            data-placeholder='Select option'
            data-allow-clear='true'
            data-hide-search='true'
            // onChange={(e) => setStatus(e.target.value)}
            // value={status}
          >
            <option value='Shift'>Shift</option>
            <option value='End of Day'>End of Day</option>
          </select>
          {/* end::Input group */}
        </div>
        <div className='card-toolbar col-lg-6'>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              //   disabled={isLoading}
              //   onClick={resetData}
              className='btn btn-success fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export {TransactionReportHeader}
