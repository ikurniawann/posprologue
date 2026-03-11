import {FC, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {KTIcon} from '@/_metronic/helpers'
import {MEMBERSHIP_TIERS, type MembershipTierType} from '../core/_models'
import clsx from 'clsx'

type Props = {
  show: boolean
  onHide: () => void
  onSave: (data: {
    fullName: string
    phoneNumber: string
    membershipTier: MembershipTierType
  }) => void
}

const AddCustomerModal: FC<Props> = ({show, onHide, onSave}) => {
  const [fullName, setFullName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [membershipTier, setMembershipTier] = useState<MembershipTierType>('silver')

  const handleSave = () => {
    onSave({fullName, phoneNumber, membershipTier})
    setFullName('')
    setPhoneNumber('')
    setMembershipTier('silver')
    onHide()
  }

  const handleClose = () => {
    setFullName('')
    setPhoneNumber('')
    setMembershipTier('silver')
    onHide()
  }

  return (
    <Modal show={show} onHide={handleClose} centered dialogClassName='modal-dialog-centered add-customer-modal-v2'>
      <style>{`
        .add-customer-modal-v2 .btn.option-selected-primary,
        .add-customer-modal-v2 .btn.option-selected-primary:hover,
        .add-customer-modal-v2 .btn.option-selected-primary:focus,
        .add-customer-modal-v2 .btn.option-selected-primary:active {
          border-color: var(--bs-primary) !important;
          border-width: 2px !important;
        }
      `}</style>
      <div className='modal-content' onClick={(e) => e.stopPropagation()}>
        <div className='modal-header border-0 pt-5'>
          <h2 className='fw-bold'>Add New Customer</h2>
          <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleClose}>
            <KTIcon iconName='cross' className='fs-1' />
          </div>
        </div>
        <div className='modal-body scroll-y pt-0'>
          <p className='text-gray-600 mb-5'>Register a new member to the loyalty program.</p>
          <div className='mb-5'>
            <label className='form-label required'>Full Name</label>
            <div className='input-group'>
              <span className='input-group-text border-end-0'>
                <KTIcon iconName='user' className='fs-4 text-gray-500' />
              </span>
              <input
                type='text'
                className='form-control border-start-0'
                placeholder='contoh: Budi Santoso'
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </div>
          <div className='mb-5'>
            <label className='form-label required'>Phone Number</label>
            <div className='input-group'>
              <span className='input-group-text border-end-0'>
                <KTIcon iconName='phone' className='fs-4 text-gray-500' />
              </span>
              <span className='input-group-text border-start-0 bg-light'>+62</span>
              <input
                type='tel'
                className='form-control'
                placeholder='812-3456-7890'
                title='Mobile phone number in Indonesia'
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            <div className='form-text'>Mobile phone number in Indonesia</div>
          </div>
          <div className='mb-5'>
            <label className='form-label'>Membership Tier</label>
            <div className='row g-3'>
              {MEMBERSHIP_TIERS.map((tier) => {
                const isSelected = membershipTier === tier.value
                return (
                  <div key={tier.value} className='col-6'>
                    <button
                      type='button'
                      className={clsx(
                        'btn w-100 d-flex flex-column align-items-center justify-content-center py-4 rounded position-relative border',
                        isSelected ? 'btn-light option-selected-primary border-2' : 'btn-light border-gray-300'
                      )}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setMembershipTier(tier.value)
                      }}
                      onMouseDown={(e) => e.stopPropagation()}
                    >
                      <span className='fw-bold text-gray-900'>
                        {tier.label}
                      </span>
                      <span className='fs-7 text-muted'>
                        {tier.subLabel}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <div className='modal-footer border-0 gap-2'>
          <button type='button' className='btn btn-light' onClick={handleClose}>
            Cancel
          </button>
          <button type='button' className='btn btn-primary' onClick={handleSave}>
            <KTIcon iconName='check' className='fs-2' />
            Save Customer
          </button>
        </div>
      </div>
    </Modal>
  )
}

export {AddCustomerModal}
