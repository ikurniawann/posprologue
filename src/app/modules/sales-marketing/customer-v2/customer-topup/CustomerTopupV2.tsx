import {FC, useState, useMemo} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {KTCard, KTCardBody, KTIcon} from '@/_metronic/helpers'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {dummyCustomerDetail, type MembershipTierType} from '../core/_models'
import clsx from 'clsx'

const MEMBERSHIP_BADGE_CLASS: Record<MembershipTierType, string> = {
  platinum: 'badge badge-dark',
  gold: 'badge bg-warning',
  silver: 'badge bg-secondary',
  basic: 'badge bg-light text-dark',
}

const PAYMENT_METHODS = [
  { value: 'bank_transfer', label: 'Bank Transfer' },
  { value: 'qris', label: 'QRIS' },
  { value: 'edc', label: 'EDC Machine' },
  { value: 'cash', label: 'Cash' },
] as const

type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value']

const QUICK_AMOUNTS = [100000, 500000, 1000000]
const QUICK_CASH_AMOUNTS = [50000, 100000, 200000]

const CONVERSION_RATE = 1000
const BONUS_PERCENT = 12.5
const MULTIPLIER = 1.125

const CustomerTopupV2: FC = () => {
  const {id} = useParams<{ id: string }>()
  const navigate = useNavigate()
  const customer = dummyCustomerDetail

  const [topupAmount, setTopupAmount] = useState(1000000)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [cashReceived, setCashReceived] = useState(0)

  const baseXp = useMemo(() => Math.floor(topupAmount / CONVERSION_RATE), [topupAmount])
  const bonusXp = useMemo(() => Math.floor(baseXp * (BONUS_PERCENT / 100)), [baseXp])
  const totalXp = useMemo(() => baseXp + bonusXp, [baseXp, bonusXp])
  const change = useMemo(() => Math.max(0, cashReceived - topupAmount), [cashReceived, topupAmount])
  const currentBalance = customer?.xpBalance ?? 0
  const newBalanceAfterTopup = currentBalance + totalXp

  const isCash = paymentMethod === 'cash'
  const cashInsufficient = isCash && topupAmount > 0 && cashReceived < topupAmount
  const cashExact = isCash && topupAmount > 0 && cashReceived === topupAmount
  const canConfirm = !isCash || (isCash && cashReceived >= topupAmount && topupAmount > 0)

  const handleConfirm = () => {
    if (!canConfirm) return
    navigate(`/sales-marketing/customer/detail/${id}`)
  }

  if (!customer) return null

  return (
    <div className='customer-topup-v2'>
      <style>{`
        .customer-topup-v2 .btn.option-selected-primary,
        .customer-topup-v2 .btn.option-selected-primary:hover,
        .customer-topup-v2 .btn.option-selected-primary:focus,
        .customer-topup-v2 .btn.option-selected-primary:active {
          border-color: var(--bs-primary) !important;
          border-width: 2px !important;
          color: var(--bs-gray-900);
        }
      `}</style>

      <div className='mb-5'>
        <h1 className='fs-2hx fw-bold text-gray-900 mb-4'>Topup</h1>
        <KTCard className='shadow-sm'>
          <KTCardBody className='p-4'>
            <div className='d-flex align-items-center gap-4'>
              <div className='symbol symbol-80px symbol-circle'>
                <div className='symbol-label bg-light-primary'>
                  <span className='text-primary fs-2 fw-bold'>{customer.avatarInitials ?? 'BS'}</span>
                </div>
              </div>
              <div>
                <div className='d-flex align-items-center gap-2 mb-1'>
                  <h2 className='fw-bold text-gray-900 mb-0'>{customer.fullName}</h2>
                  <span className={clsx('text-uppercase', MEMBERSHIP_BADGE_CLASS[customer.membershipType])}>
                    {customer.membershipType}
                  </span>
                </div>
                <div className='text-gray-600 fs-7'>Customer ID: #XP-99281</div>
                <div className='d-flex gap-4 mt-2'>
                  <span className='text-gray-700'>Current Balance: <strong>{currentBalance.toLocaleString()} XP</strong></span>
                  <span className='text-gray-700'>Points Multiplier: <strong>{MULTIPLIER}x</strong></span>
                </div>
              </div>
            </div>
          </KTCardBody>
        </KTCard>
      </div>

      <div className='row g-5'>
        <div className='col-lg-7'>
          <KTCard className='shadow-sm'>
            <KTCardBody>
              <div className='d-flex align-items-center gap-2 mb-4'>
                <KTIcon iconName='wallet' className='fs-2 text-primary' />
                <h3 className='fw-bold mb-0'>Topup Details</h3>
              </div>
              <div className='mb-4'>
                <label className='form-label'>Topup Amount (IDR)</label>
                <div className='input-group'>
                  <span className='input-group-text'>Rp</span>
                  <input
                    type='number'
                    className='form-control form-control-solid'
                    value={topupAmount === 0 ? '' : topupAmount}
                    onChange={(e) => setTopupAmount(Math.max(0, Number(e.target.value) || 0))}
                    min={0}
                  />
                </div>
                <div className='d-flex gap-2 mt-2'>
                  {QUICK_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type='button'
                      className={clsx(
                        'btn btn-sm btn-light border',
                        topupAmount === amt ? 'option-selected-primary border-2' : 'border-gray-300'
                      )}
                      onClick={() => setTopupAmount(amt)}
                    >
                      Rp {amt >= 1000000 ? `${amt / 1000000}M` : `${amt / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className='form-label'>Payment Method</label>
                <div className='d-flex flex-wrap gap-2'>
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      key={pm.value}
                      type='button'
                      className={clsx(
                        'btn btn-light border',
                        paymentMethod === pm.value ? 'option-selected-primary border-2' : 'border-gray-300'
                      )}
                      onClick={() => setPaymentMethod(pm.value)}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
              </div>

              {isCash && (
                <div className='mt-5 pt-5 border-top'>
                  <div className='d-flex align-items-center gap-2 mb-4'>
                    <KTIcon iconName='wallet' className='fs-2 text-primary' />
                    <h3 className='fw-bold mb-0'>Cash Payment Details</h3>
                  </div>
                  <div className='mb-4'>
                    <label className='form-label'>CASH RECEIVED (IDR)</label>
                    <div className='input-group'>
                      <span className='input-group-text'>Rp</span>
                      <input
                        type='number'
                        className={clsx(
                          'form-control form-control-solid',
                          cashInsufficient && 'is-invalid'
                        )}
                        value={cashReceived === 0 ? '' : cashReceived}
                        onChange={(e) => setCashReceived(Math.max(0, Number(e.target.value) || 0))}
                        min={0}
                      />
                    </div>
                    {cashInsufficient && (
                      <div className='text-danger fs-7 mt-1'>
                        Cash received must be at least Rp {topupAmount.toLocaleString('id-ID')} to cover the topup amount.
                      </div>
                    )}
                    <div className='d-flex flex-wrap gap-2 mt-2'>
                      {QUICK_CASH_AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          type='button'
                          className={clsx(
                            'btn btn-sm btn-light border',
                            cashReceived === amt ? 'option-selected-primary border-2' : 'border-gray-300'
                          )}
                          onClick={() => setCashReceived(amt)}
                        >
                          Rp {amt >= 1000000 ? `${amt / 1000000}M` : `${amt / 1000}k`}
                        </button>
                      ))}
                      {topupAmount > 0 && (
                        <button
                          type='button'
                          className={clsx(
                            'btn btn-sm btn-light border',
                            cashExact ? 'option-selected-primary border-2' : 'border-gray-300'
                          )}
                          onClick={() => setCashReceived(topupAmount)}
                        >
                          Exact Amount
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className='form-label'>Change (Kembalian)</label>
                    <div className='form-control form-control-solid py-3'>
                      <IntlProvider locale='id'>
                        Rp <FormattedNumber value={change} />
                      </IntlProvider>
                    </div>
                    {change > 0 && (
                      <div className='form-text'>Return to customer</div>
                    )}
                  </div>
                </div>
              )}
            </KTCardBody>
          </KTCard>
        </div>

        <div className='col-lg-5'>
          <KTCard className='shadow-sm overflow-hidden'>
            <div className='bg-primary bg-opacity-10 px-5 pt-5 pb-4'>
              <div className='d-flex align-items-center gap-2 mb-2'>
                <KTIcon iconName='chart-simple' className='fs-2 text-primary' />
                <h3 className='fw-bold mb-0 text-gray-900'>Conversion Preview</h3>
              </div>
              <p className='text-gray-600 fs-7 mb-0'>
                Rp 1.000 = 1 XP · Bonus from {customer.membershipType.charAt(0).toUpperCase() + customer.membershipType.slice(1)} tier
              </p>
            </div>
            <KTCardBody className='pt-4'>
              <div className='d-flex justify-content-between align-items-center mb-3'>
                <span className='text-gray-700'>Topup amount</span>
                <span className='fw-semibold'>
                  <IntlProvider locale='id'>
                    Rp <FormattedNumber value={topupAmount} />
                  </IntlProvider>
                </span>
              </div>
              <div className='separator separator-dashed my-3' />
              <div className='d-flex justify-content-between align-items-center mb-2'>
                <span className='text-gray-600'>Base XP</span>
                <span className='fw-semibold'>{baseXp.toLocaleString()} XP</span>
              </div>
              <div className='d-flex justify-content-between align-items-center mb-3'>
                <span className='text-gray-600'>Bonus ({BONUS_PERCENT}%)</span>
                <span className='fw-semibold text-success'>+{bonusXp.toLocaleString()} XP</span>
              </div>
              <div className='separator separator-dashed my-3' />
              <div className='d-flex justify-content-between align-items-center mb-3'>
                <span className='fw-bold text-gray-800'>Total XP received</span>
                <span className='fs-3 fw-bold text-primary'>{totalXp.toLocaleString()} XP</span>
              </div>
              <div className='rounded bg-light-primary bg-opacity-50 p-4'>
                <div className='d-flex justify-content-between align-items-center'>
                  <span className='text-gray-700'>Balance after topup</span>
                  <span className='fs-4 fw-bold text-primary'>{newBalanceAfterTopup.toLocaleString()} XP</span>
                </div>
                <div className='fs-8 text-gray-500 mt-1'>
                  Current {currentBalance.toLocaleString()} + {totalXp.toLocaleString()} new
                </div>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
      </div>

      <div className='d-flex gap-3 mt-5'>
        <button
          type='button'
          className='btn btn-light'
          onClick={() => navigate(`/sales-marketing/customer/detail/${id}`)}
        >
          Cancel
        </button>
        <button
          type='button'
          className='btn btn-primary'
          onClick={handleConfirm}
          disabled={!canConfirm || topupAmount <= 0}
        >
          <KTIcon iconName='check' className='fs-2' />
          Confirm Topup
        </button>
      </div>
    </div>
  )
}

export {CustomerTopupV2}
