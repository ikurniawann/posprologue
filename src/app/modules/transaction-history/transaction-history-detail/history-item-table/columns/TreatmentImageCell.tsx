/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useState} from 'react'
import {Modal} from 'react-bootstrap'

type Props = {
  data: string
}

const TreatmentImageCell: FC<Props> = ({data}) => {
  const [showProfile, setShowProfile] = useState<boolean>(false)

  return (
    <>
      <div className='d-flex align-items-center'>
        <div className='symbol symbol-50px overflow-hidden me-3'>
          {data ? (
            <div className='symbol-label'>
              <img
                src={data}
                alt={'No Photo'}
                className='w-100 cursor-pointer object-fit-cover h-100'
                onClick={() => setShowProfile(true)}
              />
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
      <Modal
        show={showProfile}
        dialogClassName='modal-sm modal-dialog-centered'
        onHide={() => setShowProfile(false)}
      >
        <div className='modal-content'>
          <div className='modal-body'>
            <img src={data} alt='no picture' width='100%' height='100%' />
          </div>
        </div>
      </Modal>
    </>
  )
}

export {TreatmentImageCell}
