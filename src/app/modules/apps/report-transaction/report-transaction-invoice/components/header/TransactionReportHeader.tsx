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
            className='btn btn-primary fw-bold px-6'
            data-kt-menu-dismiss='true'
            data-kt-user-table-filter='filter'
          >
            Yesterday
          </button>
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
