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
  const diff = useMemo(() => (end?.diff(start, 'days') || -1) + 1, [start, end])
  console.log({diff})

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_sales_payment_channel'
          className='table align-middle table-row-dashed fs-6 gy-5 no-footer'
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              <th
                className='freeze-table d-flex flex-row bg-white gap-3'
                style={{minWidth: '462px'}}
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
                      style={{whiteSpace: 'nowrap', paddingLeft: '462px', minWidth: '662px'}}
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
                  className='freeze-table d-flex flex-row bg-white gap-3'
                  style={{minWidth: '462px', paddingTop: '16px'}}
                >
                  <div className='w-100 bg-white h-100 text-white'>asdf</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td
                        style={{
                          paddingLeft: '462px',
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
                    <td className='min-w-200px'>
                      Rp. <FormattedNumber value={12331129} />
                    </td>
                  )
                })}
              </tr>
              <tr>
                <td
                  className='freeze-table d-flex flex-row bg-white gap-3'
                  style={{minWidth: '462px', paddingTop: '16px'}}
                >
                  <div className='w-100 bg-white h-100 text-white'>asdf</div>
                </td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td
                        style={{
                          paddingLeft: '462px',
                          minWidth: '662px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {Number((i * 3) / 5)}%
                      </td>
                    )
                  }

                  return <td className='min-w-200px'>{Number((i * 3) / 5)}%</td>
                })}
              </tr>

              {/* <tr>
                <td className='w-30px freeze-table'></td>
                {availablePaymentChannel.map((pc, i) => {
                  if (i === 0) {
                    return (
                      <td style={{paddingLeft: '442x', minWidth: '662px'}}>
                        {Number((i * 3) / 5)}%
                      </td>
                    )
                  }

                  return <td className='min-w-200px'>{Number((i * 3) / 5)}%</td>
                })}
              </tr> */}
              {Array.from({length: diff}).map((x, i) => {
                console.log({i})
                const currStart = start?.clone()
                currStart?.add(i, 'days').format('DD MMMM yyyy')
                return (
                  <tr>
                    <td
                      className='freeze-table d-flex flex-row bg-white gap-3'
                      style={{minWidth: '462px', paddingTop: '16px'}}
                    >
                      <div>{i + 1}</div>
                      <div className='min-w-200px'>Outlet Bandung</div>
                      <div className='min-w-200px'>{currStart?.format('DD MMMM yyyy')}</div>
                    </td>
                    {/* <td className='min-w-200px' style={{whiteSpace: 'nowrap'}}>
                      Outlet Bandung
                    </td>
                    <td className='w-200px min-w-200px' style={{whiteSpace: 'nowrap'}}>
                      {currStart?.format('DD MMMM yyyy')}
                    </td> */}
                    {availablePaymentChannel.map((pc, i) => {
                      if (i === 0) {
                        return (
                          <td
                            style={{
                              paddingLeft: '462px',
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
            </>
          </tbody>
        </table>
      </div>
    </KTCardBody>
  )
}

export {SalesPaymentChannelTable}
