import {FC, useState, useEffect} from 'react'
import {Modal} from 'react-bootstrap'
import {KTIcon} from '@/_metronic/helpers'
import type {CustomerV2} from '../core/_models'

type Props = {
  show: boolean
  customer: CustomerV2 | null
  onHide: () => void
  onConfirm: (cardUid: string) => void
}

const PairMemberCardModal: FC<Props> = ({show, customer, onHide, onConfirm}) => {
  const [cardUid, setCardUid] = useState<string | null>(null)

  useEffect(() => {
    if (!show) {
      setCardUid(null)
    }
  }, [show])

  const handleClose = () => {
    setCardUid(null)
    onHide()
  }

  const handleConfirm = () => {
    if (cardUid) {
      onConfirm(cardUid)
      setCardUid(null)
      onHide()
    }
  }

  const handleSimulateScan = () => {
    setCardUid('04A7F2B991')
  }

  if (!customer) return null

  return (
    <Modal show={show} onHide={handleClose} centered dialogClassName='modal-dialog-centered'>
      <div className='modal-content' onClick={(e) => e.stopPropagation()}>
        <div className='modal-header border-0 pt-5'>
          <h2 className='fw-bold text-gray-900'>Pair Member Card</h2>
          <button
            type='button'
            className='btn btn-sm btn-icon btn-active-color-primary'
            onClick={handleClose}
            aria-label='Close'
          >
            <KTIcon iconName='cross' className='fs-1' />
          </button>
        </div>
        <div className='modal-body scroll-y pt-0 pb-5'>
          <div className='mb-5'>
            <div className='text-uppercase fs-8 text-gray-500 mb-1'>Customer</div>
            <div className='fw-bold fs-4 text-primary'>{customer.fullName}</div>
          </div>

          <div className='d-flex flex-column align-items-center justify-content-center py-4'>
            <div
              className='rounded-circle border-2 border-gray-300 d-flex align-items-center justify-content-center bg-light position-relative mb-4 pair-nfc-circle'
              style={{width: 120, height: 120}}
            >
              <KTIcon iconName='tech-wifi' className='fs-2x text-primary' />
            </div>
            <p className='text-gray-600 mb-4'>Hold NFC card near the reader...</p>

            {cardUid ? (
              <div className='w-100 bg-light-primary border border-primary rounded p-4 mb-4'>
                <span className='fw-bold text-primary text-uppercase fs-7'>
                  CARD UID DETECTED: <span className='text-primary'>{cardUid}</span>
                </span>
              </div>
            ) : (
              <button
                type='button'
                className='btn btn-sm btn-light-primary btn-border-dashed mb-4'
                onClick={handleSimulateScan}
              >
                Simulate NFC scan
              </button>
            )}
          </div>

          <button
            type='button'
            className='btn btn-primary w-100'
            onClick={handleConfirm}
            disabled={!cardUid}
          >
            Confirm Pairing
          </button>
        </div>
      </div>
      <style>{`
        .pair-nfc-circle::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: var(--bs-primary);
          animation: pair-nfc-spin 1s linear infinite;
        }
        @keyframes pair-nfc-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Modal>
  )
}

export {PairMemberCardModal}
