import {FC, useState, useEffect, useMemo} from 'react'
import {Link, useParams, useNavigate, useLocation} from 'react-router-dom'
import moment from 'moment'
import {KTCard, KTCardBody, KTIcon} from '@/_metronic/helpers'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {
  dummyCustomerDetail,
  dummyTopupHistory,
  dummyMembershipHistory,
  OUTLET_OPTIONS,
  GENDER_OPTIONS,
  PROVINCE_OPTIONS,
  CITY_OPTIONS,
  MEMBERSHIP_STATUS_OPTIONS,
  MEMBERSHIP_LEVEL_OPTIONS,
  type CustomerDetailV2 as CustomerDetailV2Type,
  type TopupHistoryItem,
  type MembershipHistoryItem,
} from '../core/_models'
import clsx from 'clsx'

const CustomerDetailV2: FC = () => {
  const {id} = useParams<{id: string}>()
  const navigate = useNavigate()
  const location = useLocation()
  const [isEditMode, setIsEditMode] = useState(false)
  const [detail, setDetail] = useState<CustomerDetailV2Type | null>(null)
  const [formValues, setFormValues] = useState<Partial<CustomerDetailV2Type>>({})

  const isEditRoute = location.pathname.includes('/edit/')

  useEffect(() => {
    setDetail(dummyCustomerDetail)
    setFormValues({
      outlet: dummyCustomerDetail.outlet,
      fullName: dummyCustomerDetail.fullName,
      email: dummyCustomerDetail.email,
      gender: dummyCustomerDetail.gender,
      province: dummyCustomerDetail.province,
      membershipLevel: dummyCustomerDetail.membershipLevel,
      referralCode: dummyCustomerDetail.referralCode,
      phoneNumber: dummyCustomerDetail.phoneNumber,
      dateOfBirth: dummyCustomerDetail.dateOfBirth,
      city: dummyCustomerDetail.city,
      downline: dummyCustomerDetail.downline,
      status: dummyCustomerDetail.status,
    })
  }, [id])

  const cityOptions = useMemo(() => {
    const province = formValues.province ?? ''
    return CITY_OPTIONS[province] ?? []
  }, [formValues.province])

  const dateOfBirthMoment = useMemo(() => {
    const d = formValues.dateOfBirth
    if (!d) return undefined
    const m = moment(d, ['DD-MM-YYYY', 'YYYY-MM-DD'], true)
    return m.isValid() ? m : undefined
  }, [formValues.dateOfBirth])

  useEffect(() => {
    if (isEditRoute) setIsEditMode(true)
  }, [isEditRoute])

  if (!detail) return null

  const handleSave = () => {
    setDetail((prev) => (prev ? ({...prev, ...formValues} as CustomerDetailV2Type) : null))
    setIsEditMode(false)
    if (isEditRoute) navigate(`/sales-marketing/customer/detail/${id}`)
  }

  const handleCancel = () => {
    setFormValues({
      outlet: detail.outlet,
      fullName: detail.fullName,
      email: detail.email,
      gender: detail.gender,
      province: detail.province,
      membershipLevel: detail.membershipLevel,
      referralCode: detail.referralCode,
      phoneNumber: detail.phoneNumber,
      dateOfBirth: detail.dateOfBirth,
      city: detail.city,
      downline: detail.downline,
      status: detail.status,
    })
    setIsEditMode(false)
    if (isEditRoute) navigate(`/sales-marketing/customer/detail/${id}`)
  }

  return (
    <>
      <div className='mb-5'>
        <div className='d-flex flex-wrap align-items-center justify-content-between gap-2'>
          <h1 className='fs-2hx fw-bold text-gray-900'>Customer Detail</h1>
          <div className='d-flex gap-2'>
            {!isEditMode ? (
              <>
                <button
                  type='button'
                  className='btn btn-light-primary'
                  onClick={() => setIsEditMode(true)}
                >
                  Edit Profile
                </button>
                <button
                  type='button'
                  className='btn btn-primary'
                  onClick={() => navigate(`/sales-marketing/customer/topup/${id}`)}
                >
                  Topup Balance
                </button>
              </>
            ) : (
              <>
                <button type='button' className='btn btn-light' onClick={handleCancel}>
                  Cancel
                </button>
                <button type='button' className='btn btn-primary' onClick={handleSave}>
                  Save
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Balance cards */}
      <div className='row g-5 mb-5'>
        <div className='col-md-4'>
          <KTCard className='shadow-sm h-100'>
            <KTCardBody className='d-flex align-items-center'>
              <div className='symbol symbol-50px me-4 bg-light-success'>
                <KTIcon iconName='chart-pie-simple' className='fs-2x text-success' />
              </div>
              <div>
                <span className='text-gray-600 fs-7 d-block'>CREDIT BALANCE</span>
                <span className='fw-bold fs-3 text-gray-900'>
                  Rp{' '}
                  <IntlProvider locale='id'>
                    <FormattedNumber value={detail.creditBalance} />
                  </IntlProvider>
                </span>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
        <div className='col-md-4'>
          <KTCard className='shadow-sm h-100'>
            <KTCardBody className='d-flex align-items-center'>
              <div className='symbol symbol-50px me-4 bg-light-danger'>
                <KTIcon iconName='credit-cart' className='fs-2x text-danger' />
              </div>
              <div>
                <span className='text-gray-600 fs-7 d-block'>DEBIT BALANCE</span>
                <span className='fw-bold fs-3 text-gray-900'>
                  Rp{' '}
                  <IntlProvider locale='id'>
                    <FormattedNumber value={detail.debitBalance} />
                  </IntlProvider>
                </span>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
        <div className='col-md-4'>
          <KTCard className='shadow-sm h-100'>
            <KTCardBody className='d-flex align-items-center'>
              <div className='symbol symbol-50px me-4 bg-light-primary'>
                <KTIcon iconName='bank' className='fs-2x text-primary' />
              </div>
              <div>
                <span className='text-gray-600 fs-7 d-block'>TOTAL BALANCE</span>
                <span className='fw-bold fs-3 text-gray-900'>
                  Rp{' '}
                  <IntlProvider locale='id'>
                    <FormattedNumber value={detail.totalBalance} />
                  </IntlProvider>
                </span>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
      </div>

      {/* Profile summary */}
      <KTCard className='shadow-sm mb-5'>
        <KTCardBody className='py-5'>
          <div className='d-flex flex-wrap align-items-center'>
            <div className='symbol symbol-80px symbol-circle me-5'>
              <div className='symbol-label bg-light-primary'>
                <span className='text-primary fs-2 fw-bold'>{detail.avatarInitials ?? 'AW'}</span>
              </div>
            </div>
            <div className='flex-grow-1'>
              <h2 className='fw-bold text-gray-900 mb-2'>{detail.fullName}</h2>
              <div className='d-flex flex-wrap gap-4 fs-6 text-gray-600'>
                <span className='d-flex align-items-center'>
                  <KTIcon iconName='sms' className='fs-4 me-2' />
                  {detail.email}
                </span>
                <span className='d-flex align-items-center'>
                  <KTIcon iconName='phone' className='fs-4 me-2' />
                  {detail.phoneNumber}
                </span>
              </div>
            </div>
            <div className='d-flex flex-wrap gap-5'>
              <div>
                <span className='text-gray-600 fs-7 d-block'>MEMBERSHIP TIER</span>
                <span className='badge badge-light-primary fs-7'>
                  {detail.membershipLevel ?? detail.membershipType}
                </span>
              </div>
              <div>
                <span className='text-gray-600 fs-7 d-block'>XP BALANCE</span>
                <span className='fw-bold'>{detail.xpBalance.toLocaleString()} XP</span>
              </div>
              <div>
                <span className='text-gray-600 fs-7 d-block'>NFC CARD UID</span>
                <span className='fw-bold'>{detail.nfcCardUid ?? '-'}</span>
              </div>
            </div>
          </div>
        </KTCardBody>
      </KTCard>

      {/* General form */}
      <KTCard className='shadow-sm mb-5'>
        <KTCardBody>
          <h3 className='fw-bold mb-5'>General</h3>
          <div className='row g-5'>
            <div className='col-md-6'>
              <label className='form-label'>Outlet *</label>
              <select
                className='form-select form-select-solid'
                value={formValues.outlet ?? ''}
                disabled={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, outlet: e.target.value}))
                }
              >
                <option value=''>Pilih Outlet</option>
                {OUTLET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Phone Number</label>
              <input
                type='text'
                className='form-control form-control-solid'
                value={formValues.phoneNumber ?? ''}
                readOnly={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, phoneNumber: e.target.value}))
                }
              />
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Full Name *</label>
              <input
                type='text'
                className='form-control form-control-solid'
                value={formValues.fullName ?? ''}
                readOnly={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, fullName: e.target.value}))
                }
              />
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Date of Birth</label>
              {isEditMode ? (
                <SingleDatePicker
                  startDate={dateOfBirthMoment ?? moment()}
                  placeholder='Pilih Tanggal Lahir'
                  readOnly={false}
                  onCallback={(start) => {
                    setFormValues((p) => ({
                      ...p,
                      dateOfBirth: start ? start.format('DD-MM-YYYY') : '',
                    }))
                  }}
                />
              ) : (
                <input
                  type='text'
                  className='form-control form-control-solid'
                  value={formValues.dateOfBirth ?? ''}
                  readOnly
                />
              )}
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Email</label>
              <input
                type='text'
                className='form-control form-control-solid'
                value={formValues.email ?? ''}
                readOnly={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, email: e.target.value}))
                }
              />
            </div>
            <div className='col-md-6'>
              <label className='form-label'>City</label>
              <select
                className='form-select form-select-solid'
                value={formValues.city ?? ''}
                disabled={!isEditMode}
                onChange={(e) => isEditMode && setFormValues((p) => ({...p, city: e.target.value}))}
              >
                <option value=''>Pilih Kota</option>
                {cityOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Gender *</label>
              <select
                className='form-select form-select-solid'
                value={formValues.gender ?? ''}
                disabled={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, gender: e.target.value}))
                }
              >
                <option value=''>Pilih Gender</option>
                {GENDER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Membership Level *</label>
              <select
                className='form-select form-select-solid'
                value={formValues.membershipLevel ?? ''}
                disabled={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, membershipLevel: e.target.value}))
                }
              >
                <option value=''>Pilih Level</option>
                {MEMBERSHIP_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Province</label>
              <select
                className='form-select form-select-solid'
                value={formValues.province ?? ''}
                disabled={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, province: e.target.value, city: ''}))
                }
              >
                <option value=''>Pilih Provinsi</option>
                {PROVINCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Downline</label>
              <input
                type='text'
                className='form-control form-control-solid'
                placeholder='Enter Downline Name'
                value={formValues.downline ?? ''}
                readOnly={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, downline: e.target.value}))
                }
              />
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Membership Status *</label>
              <select
                className='form-select form-select-solid'
                value={formValues.status ?? detail.status ?? ''}
                disabled={!isEditMode}
                onChange={(e) =>
                  isEditMode &&
                  setFormValues((p) => ({
                    ...p,
                    status: e.target.value as CustomerDetailV2Type['status'],
                  }))
                }
              >
                {MEMBERSHIP_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className='col-md-6'>
              <label className='form-label'>Referral Code</label>
              <input
                type='text'
                className='form-control form-control-solid'
                placeholder='Enter Referral Code'
                value={formValues.referralCode ?? ''}
                readOnly={!isEditMode}
                onChange={(e) =>
                  isEditMode && setFormValues((p) => ({...p, referralCode: e.target.value}))
                }
              />
            </div>
          </div>
        </KTCardBody>
      </KTCard>

      {/* History tables */}
      <div className='row g-5'>
        <div className='col-lg-6'>
          <KTCard className='shadow-sm'>
            <KTCardBody>
              <div className='d-flex justify-content-between align-items-center mb-4'>
                <h3 className='fw-bold mb-0'>Recent Topup History</h3>
                <Link to='#' className='btn btn-sm btn-light-primary'>
                  View All
                </Link>
              </div>
              <div className='table-responsive'>
                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-3'>
                  <thead>
                    <tr className='fw-bold text-muted text-uppercase fs-7'>
                      <th>DATE</th>
                      <th>AMOUNT (RP)</th>
                      <th>XP RECEIVED</th>
                      <th>PAYMENT METHOD</th>
                      <th>ADMIN</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyTopupHistory.map((r: TopupHistoryItem) => (
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td>
                          <IntlProvider locale='id'>
                            <FormattedNumber value={r.amount} />
                          </IntlProvider>
                        </td>
                        <td className='text-primary'>+{r.xpReceived.toLocaleString()} XP</td>
                        <td>{r.paymentMethod}</td>
                        <td>{r.admin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
        <div className='col-lg-6'>
          <KTCard className='shadow-sm'>
            <KTCardBody>
              <div className='d-flex justify-content-between align-items-center mb-4'>
                <h3 className='fw-bold mb-0'>Membership History</h3>
                <Link to='#' className='btn btn-sm btn-light-primary'>
                  View All
                </Link>
              </div>
              <div className='table-responsive'>
                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-3'>
                  <thead>
                    <tr className='fw-bold text-muted text-uppercase fs-7'>
                      <th>DATE</th>
                      <th>MEMBERSHIP TIER</th>
                      <th>STATUS</th>
                      <th>NOTE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyMembershipHistory.map((r: MembershipHistoryItem) => (
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td>{r.membershipTier}</td>
                        <td>
                          <span
                            className={clsx(
                              'badge',
                              r.status === 'ACTIVE' ? 'badge-light-success' : 'badge-light'
                            )}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td>{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </KTCardBody>
          </KTCard>
        </div>
      </div>
    </>
  )
}

export {CustomerDetailV2}
