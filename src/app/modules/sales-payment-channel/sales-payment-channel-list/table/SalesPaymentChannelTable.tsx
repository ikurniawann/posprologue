import {KTCardBody} from '@/_metronic/helpers'
import {useMemo} from 'react'
import {FormattedNumber} from 'react-intl'
import {useSalesPaymentChannel} from '../core/RequestProvider'

const availablePaymentChannel = [
  'CASH',
  'CHARGE',
  'TO ROOM',
  'VOUCHER HOTEL',
  'GOPAY',
  'OVO',
  'SHOPEEPAY',
]

const SalesPaymentChannelTable = () => {
  const {start, end} = useSalesPaymentChannel()
  const diff = useMemo(() => {
    const dffs = end?.diff(start, 'days')
    if (start?.isSame(end, 'days')) {
      return 1
    }
    return (dffs || -1) + 1
  }, [start, end])

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        {Boolean(start) && Boolean(end) && (
          <table
            id='kt_table_sales_payment_channel'
            className='table align-middle table-row-dashed fs-6 gy-5 no-footer mb-0'
          >
            <thead>
              <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                <th
                  className='freeze-table d-flex flex-row bg-white gap-3'
                  style={{
                    minWidth: '462px',
                    boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                    border: 'none',
                  }}
                >
                  <div>No</div>
                  <div className='min-w-200px'>Outlet</div>
                  <div className='min-w-200px'>Date</div>
                </th>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <th
                        key={pc}
                        style={{whiteSpace: 'nowrap', paddingLeft: '478px', minWidth: '662px'}}
                      >
                        {pc}
                      </th>
                    )
                  }
                  return (
                    <th key={pc} style={{whiteSpace: 'nowrap'}}>
                      {pc}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody className='text-dark mb-1 fs-6'>
              <>
                <tr>
                  <td
                    className='freeze-table d-flex flex-row bg-light-success gap-3 fs-4'
                    style={{
                      minWidth: '462px',
                      paddingTop: '16px',
                      boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                      borderWidth: '0px !important',
                    }}
                  >
                    <div className='w-100 h-100 text-white'>&nbsp;</div>
                  </td>
                  {availablePaymentChannel.map((pc, i) => {
                    if (i === 0) {
                      return (
                        <td
                          className='fw-bold bg-light-success fs-4'
                          style={{
                            paddingLeft: '478px',
                            minWidth: '662px',
                            whiteSpace: 'nowrap',
                            borderWidth: '0px !important',
                          }}
                        >
                          Rp. <FormattedNumber value={12331129} />
                        </td>
                      )
                    }

                    return (
                      <td className='min-w-200px fw-bold bg-light-success fs-4'>
                        Rp. <FormattedNumber value={12331129} />
                      </td>
                    )
                  })}
                </tr>
                <tr>
                  <td
                    className='freeze-table d-flex flex-row bg-light-secondary gap-3 fs-4'
                    style={{
                      minWidth: '462px',
                      paddingTop: '16px',
                      boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                      borderWidth: '0px !important',
                    }}
                  >
                    <div className='w-100 h-100 text-white'>&nbsp;</div>
                  </td>
                  {availablePaymentChannel.map((pc, i) => {
                    if (i === 0) {
                      return (
                        <td
                          className='bg-light-secondary fs-4'
                          style={{
                            paddingLeft: '478px',
                            minWidth: '662px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {Number((i * 3) / 5)}%
                        </td>
                      )
                    }

                    return (
                      <td className='min-w-200px bg-light-secondary fs-4'>
                        {Number((i * 3) / 5)}%
                      </td>
                    )
                  })}
                </tr>

                {Array.from({length: diff}).map((x, i) => {
                  const currStart = start?.clone()
                  currStart?.add(i, 'days').format('DD MMMM yyyy')
                  return (
                    <tr>
                      <td
                        className='freeze-table d-flex flex-row bg-white gap-3'
                        style={{
                          minWidth: '462px',
                          paddingTop: '16px',
                          boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                        }}
                      >
                        <div>{i + 1}</div>
                        <div className='min-w-200px'>Outlet Bandung</div>
                        <div className='min-w-200px'>{currStart?.format('DD MMMM yyyy')}</div>
                      </td>

                      {availablePaymentChannel.map((pc, i) => {
                        if (i === 0) {
                          return (
                            <td
                              style={{
                                paddingLeft: '478px',
                                minWidth: '662px',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Rp. <FormattedNumber value={12331129} />
                            </td>
                          )
                        }
                        return (
                          <td className='min-w-200px'>
                            Rp. <FormattedNumber value={12331129} />
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
                <tr>
                  <td
                    className='freeze-table d-flex flex-row bg-light-secondary gap-3 fs-4'
                    style={{
                      minWidth: '462px',
                      paddingTop: '16px',
                      boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                    }}
                  >
                    <div className='w-100 h-100 text-white'>&nbsp;</div>
                  </td>
                  {availablePaymentChannel.map((pc, i) => {
                    if (i === 0) {
                      return (
                        <td
                          className='bg-light-secondary fs-4'
                          style={{
                            paddingLeft: '478px',
                            minWidth: '662px',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {Number((i * 3) / 5)}%
                        </td>
                      )
                    }

                    return (
                      <td className='min-w-200px bg-light-secondary'>{Number((i * 3) / 5)}%</td>
                    )
                  })}
                </tr>
                <tr>
                  <td
                    className='freeze-table d-flex flex-row bg-light-success gap-3 fs-4'
                    style={{
                      minWidth: '462px',
                      paddingTop: '16px',
                      boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
                    }}
                  >
                    <div className='w-100 h-100 text-white'>&nbsp;</div>
                  </td>
                  {availablePaymentChannel.map((pc, i) => {
                    if (i === 0) {
                      return (
                        <td
                          className='fw-bold bg-light-success fs-4'
                          style={{
                            paddingLeft: '478px',
                            minWidth: '662px',
                            whiteSpace: 'nowrap',
                            borderWidth: '0px !important',
                          }}
                        >
                          Rp. <FormattedNumber value={12331129} />
                        </td>
                      )
                    }

                    return (
                      <td className='min-w-200px fw-bold bg-light-success fs-4'>
                        Rp. <FormattedNumber value={12331129} />
                      </td>
                    )
                  })}
                </tr>
              </>
            </tbody>
          </table>
        )}
      </div>
    </KTCardBody>
  )
}

export {SalesPaymentChannelTable}
