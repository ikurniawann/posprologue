const TransactionReportHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div className='row'>
        <div className='d-flex align-items-center position-relative my-1 col-lg-6'>
          <button
            type='button'
            //   disabled={isLoading}
            //   onClick={resetData}
            className='btn btn-primary fw-bold px-6 me-3'
            data-kt-menu-dismiss='true'
            data-kt-user-table-filter='filter'
          >
            Today
          </button>
          <button
            type='button'
            //   disabled={isLoading}
            //   onClick={resetData}
            className='btn btn-primary fw-bold px-6 me-3'
            data-kt-menu-dismiss='true'
            data-kt-user-table-filter='filter'
          >
            Yesterday
          </button>
          {/* begin::Input group */}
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
