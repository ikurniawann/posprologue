import {FC, useState, useMemo} from 'react'
import {useNavigate} from 'react-router-dom'
import {KTCard, KTCardBody, KTIcon} from '@/_metronic/helpers'
import {ColumnInstance, Row, useTable} from 'react-table'
import CustomPagination from '@/_metronic/partials/layout/pagination/CustomPagination'
import {useSwal} from '@/app/core/SwalProvider'
import {dummyCustomers, type CustomerV2, type MembershipTierType} from '../core/_models'
import {AddCustomerModal} from '../components/AddCustomerModal'
import {PairMemberCardModal} from '../components/PairMemberCardModal'
import clsx from 'clsx'

const MEMBERSHIP_BADGE_CLASS: Record<MembershipTierType, string> = {
  platinum: 'badge badge-dark',
  gold: 'badge bg-warning',
  silver: 'badge bg-secondary',
  basic: 'badge bg-light text-dark',
}

const CustomerListV2: FC = () => {
  const navigate = useNavigate()
  const {swal} = useSwal()
  const [search, setSearch] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [customerForPair, setCustomerForPair] = useState<CustomerV2 | null>(null)
  const [customers, setCustomers] = useState<CustomerV2[]>(dummyCustomers)
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filteredData = useMemo(() => {
    if (!search.trim()) return customers
    const s = search.toLowerCase()
    return customers.filter(
      (c) =>
        c.fullName.toLowerCase().includes(s) ||
        c.phoneNumber.replace(/\s/g, '').includes(s.replace(/\s/g, ''))
    )
  }, [customers, search])

  const totalCount = filteredData.length

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, page])

  const columns = useMemo(
    () => [
      {
        Header: 'NO',
        id: 'no',
        width: 40,
        Cell: ({row}: {row: Row<CustomerV2>}) => (
          <span className='text-gray-600'>{(page - 1) * pageSize + row.index + 1}</span>
        ),
      },
      {
        Header: 'FULL NAME',
        accessor: 'fullName' as const,
        Cell: ({row}: {row: Row<CustomerV2>}) => {
          const c = row.original
          return (
            <div className='d-flex align-items-center'>
              <div className='symbol symbol-circle symbol-35px me-4 bg-light-primary'>
                <span className='symbol-label text-primary fw-bold'>
                  {c.avatarInitials ?? c.fullName.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div>
                <span className='text-dark fw-bold d-block'>{c.fullName}</span>
                <span className='text-muted fs-7'>{c.phoneNumber}</span>
              </div>
            </div>
          )
        },
      },
      {
        Header: 'MEMBERSHIP TYPE',
        accessor: 'membershipType' as const,
        Cell: ({row}: {row: Row<CustomerV2>}) => (
          <span
            className={clsx('text-uppercase', MEMBERSHIP_BADGE_CLASS[row.original.membershipType])}
          >
            {row.original.membershipType}
          </span>
        ),
      },
      {
        Header: 'XP BALANCE',
        accessor: 'xpBalance' as const,
        Cell: ({row}: {row: Row<CustomerV2>}) => (
          <span className='text-gray-700'>
            <KTIcon iconName='star' className='fs-5 text-warning me-1' />
            {row.original.xpBalance.toLocaleString()} XP
          </span>
        ),
      },
      {
        Header: 'STATUS',
        accessor: 'status' as const,
        Cell: ({row}: {row: Row<CustomerV2>}) => (
          <span
            className={clsx(
              'badge',
              row.original.status === 'active' ? 'badge-light-success' : 'badge-light-danger'
            )}
          >
            {row.original.status.toUpperCase()}
          </span>
        ),
      },
      {
        Header: 'CARD STATUS',
        accessor: 'cardStatus' as const,
        Cell: ({row}: {row: Row<CustomerV2>}) => (
          <span
            className={clsx(
              'badge',
              row.original.cardStatus === 'linked' ? 'badge-light-success' : 'badge-light'
            )}
          >
            <span
              className={clsx(
                'bullet bullet-dot h-6px w-6px me-2',
                row.original.cardStatus === 'linked' ? 'bg-success' : 'bg-gray-500'
              )}
            />
            {row.original.cardStatus === 'linked' ? 'Linked' : 'Not Linked'}
          </span>
        ),
      },
      {
        Header: 'ACTIONS',
        id: 'actions',
        Cell: ({row}: {row: Row<CustomerV2>}) => {
          const c = row.original
          return (
            <div className='d-flex justify-content-end gap-1'>
              <button
                type='button'
                className='btn btn-icon btn-sm btn-light-primary'
                title='Topup balance'
                onClick={() => navigate(`/sales-marketing/customer/topup/${c.id}`)}
              >
                <KTIcon iconName='wallet' className='fs-4' />
              </button>
              <button
                type='button'
                className='btn btn-icon btn-sm btn-light-info'
                title='Detail'
                onClick={() => navigate(`/sales-marketing/customer/detail/${c.id}`)}
              >
                <KTIcon iconName='eye' className='fs-4' />
              </button>
              <button
                type='button'
                className='btn btn-icon btn-sm btn-light-warning'
                title='Edit'
                onClick={() => navigate(`/sales-marketing/customer/edit/${c.id}`)}
              >
                <KTIcon iconName='pencil' className='fs-4' />
              </button>
              <button
                type='button'
                className='btn btn-icon btn-sm btn-light'
                title='Pair member card (NFC)'
                onClick={() => setCustomerForPair(c)}
              >
                <KTIcon iconName='scan-barcode' className='fs-4' />
              </button>
              <button
                type='button'
                className='btn btn-icon btn-sm btn-light-danger'
                title='Delete'
                onClick={() => {
                  swal
                    ?.fire({
                      html: 'Are you sure you want to delete this customer?',
                      icon: 'warning',
                      buttonsStyling: false,
                      showCancelButton: true,
                      confirmButtonText: 'Yes, delete',
                      cancelButtonText: 'Cancel',
                      customClass: {
                        confirmButton: 'btn btn-danger',
                        cancelButton: 'btn btn-light',
                      },
                    })
                    .then((value) => {
                      if (value?.isConfirmed) {
                        setCustomers((prev) => prev.filter((x) => x.id !== c.id))
                        swal?.fire({
                          title: 'Deleted',
                          text: 'Customer has been deleted.',
                          icon: 'success',
                          buttonsStyling: false,
                          confirmButtonText: 'OK',
                          customClass: {confirmButton: 'btn btn-primary'},
                        })
                      }
                    })
                }}
              >
                <KTIcon iconName='trash' className='fs-4' />
              </button>
            </div>
          )
        },
      },
    ],
    [navigate, page, pageSize]
  )

  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data: paginatedData,
  })

  const handleAddSave = (data: {
    fullName: string
    phoneNumber: string
    membershipTier: MembershipTierType
  }) => {
    const newCustomer: CustomerV2 = {
      id: String(Date.now()),
      fullName: data.fullName,
      phoneNumber: data.phoneNumber,
      membershipType: data.membershipTier,
      xpBalance: 0,
      status: 'active',
      cardStatus: 'not_linked',
      avatarInitials: data.fullName.slice(0, 2).toUpperCase(),
    }
    setCustomers((prev) => [newCustomer, ...prev])
  }

  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalCount)

  return (
    <>
      {/* <div className='mb-5'>
        <h1 className='fs-2hx fw-bold text-gray-900 mb-2'>Customers</h1>
        <p className='text-gray-600 fs-5'>Manage and monitor your loyalty members.</p>
      </div> */}
      <KTCard className='shadow-sm'>
        <div className='d-flex flex-wrap align-items-center gap-2 mt-6 mx-8 justify-content-between'>
          <div className='d-flex flex-wrap gap-2'>
            <button
              type='button'
              className='btn btn-icon btn-outline'
              title='Filter'
              aria-label='Filter'
            >
              <KTIcon iconName='filter' className='fs-2' />
            </button>
            <div className='position-relative flex-grow-1' style={{maxWidth: 320}}>
              <KTIcon
                iconName='magnifier'
                className='fs-2 position-absolute top-50 translate-middle-y ms-4 text-gray-500'
              />
              <input
                type='text'
                className='form-control form-control-solid ps-13'
                placeholder='Search by name or phone...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <button
            type='button'
            className='btn btn-primary d-flex align-items-center'
            onClick={() => setShowAddModal(true)}
          >
            <KTIcon iconName='people' className='fs-2 me-2' />
            Add Customer
          </button>
        </div>
        <KTCardBody className='py-4'>
          <div className='table-responsive'>
            <table
              className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'
              {...getTableProps()}
            >
              <thead>
                <tr className='fw-bold text-muted text-uppercase fs-7'>
                  {headers.map((col: ColumnInstance<CustomerV2>) => (
                    <th
                      key={col.id}
                      className={
                        col.id === 'actions'
                          ? 'text-end min-w-100px'
                          : col.id === 'no'
                          ? ''
                          : 'min-w-125px'
                      }
                      style={col.id === 'no' ? {width: 40, minWidth: 40} : undefined}
                    >
                      {col.render('Header')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className='text-gray-900' {...getTableBodyProps()}>
                {rows.length > 0 ? (
                  rows.map((row) => {
                    prepareRow(row)
                    return (
                      <tr {...row.getRowProps()} key={row.id}>
                        {row.cells.map((cell) => (
                          <td
                            {...cell.getCellProps()}
                            key={cell.column.id}
                            className={cell.column.id === 'actions' ? 'text-end' : ''}
                            style={cell.column.id === 'no' ? {width: 40, minWidth: 40} : undefined}
                          >
                            {cell.render('Cell')}
                          </td>
                        ))}
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={columns.length} className='text-center py-10'>
                      No matching records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className='row align-items-center pt-4'>
            <div className='col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start'>
              <p className='text-gray-600 fs-7 mb-0'>
                Showing {totalCount ? start : 0} to {end} of {totalCount} customers
              </p>
            </div>
            <div className='col-sm-12 col-md-7 d-flex align-items-center justify-content-center justify-content-md-end'>
              <CustomPagination
                totalCount={totalCount}
                pageSize={pageSize}
                currentPage={page}
                onPageChange={(p) => setPage(p)}
              />
            </div>
          </div>
        </KTCardBody>
      </KTCard>
      <AddCustomerModal
        show={showAddModal}
        onHide={() => setShowAddModal(false)}
        onSave={handleAddSave}
      />
      <PairMemberCardModal
        show={!!customerForPair}
        customer={customerForPair}
        onHide={() => setCustomerForPair(null)}
        onConfirm={(cardUid) => {
          if (customerForPair) {
            setCustomers((prev) =>
              prev.map((c) =>
                c.id === customerForPair.id ? {...c, cardStatus: 'linked' as const} : c
              )
            )
            swal?.fire({
              title: 'Card paired',
              text: `Card ${cardUid} linked to ${customerForPair.fullName}`,
              icon: 'success',
            })
          }
          setCustomerForPair(null)
        }}
      />
    </>
  )
}

export {CustomerListV2}
