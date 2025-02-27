import { useEffect } from 'react'
import { SetupTableOutletModalHeader } from './SetupTableOutletModalHeader'
import { SetupTableOutletModalFormWrapper } from './SetupTableOutletModalFormWrapper'


const SetupTableOutletModal = ()  => {
  useEffect(() => {
    document.body.classList.add('modal-open')
    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [])

  return (
    <>
      <div
        className='modal fade show d-block modal-xl'
        id='kt_modal_add_user'
        role='dialog'
        tabIndex={-1}
        aria-modal='true'
      >
        {/* begin::Modal dialog */}
        <div className='modal-dialog modal-dialog-centered w-100' style={{maxWidth: '1400px'}}>
          {/* begin::Modal content */}
          <div className='modal-content'>
            <SetupTableOutletModalHeader />
            {/* begin::Modal body */}
            <div className='modal-body scroll-y my-7'>
              <SetupTableOutletModalFormWrapper />
            </div>
            {/* end::Modal body */}
          </div>
          {/* end::Modal content */}
        </div>
        {/* end::Modal dialog */}
      </div>
      {/* begin::Modal Backdrop */}
      <div className='modal-backdrop fade show'></div>
      {/* end::Modal Backdrop */}
    </>
  )
}

export { SetupTableOutletModal }
