import {useEffect} from 'react'
import {MappingOutletPicEditModalHeader} from './MappingOutletPicEditModalHeader'
import { MappingOutletPicForm } from '../mapping-outlet-pic-edit/components/MappingOutletPicForm'
import { MappingOutletPicEditModalFormWrapper } from './MappingOutletPicEditModalFormWrapper'


const MappingOutletPicEditModal = ()  => {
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
        <div className='modal-dialog modal-dialog-centered'>
          {/* begin::Modal content */}
          <div className='modal-content'>
            <MappingOutletPicEditModalHeader />
            {/* begin::Modal body */}
            <div className='modal-body scroll-y mx-5 mx-xl-15 my-7'>
              <MappingOutletPicEditModalFormWrapper />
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

export {MappingOutletPicEditModal}
