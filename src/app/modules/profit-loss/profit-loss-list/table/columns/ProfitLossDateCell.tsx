import { FC } from 'react'
import { ProfitLossParsed } from '../../../core/_models'
import moment from 'moment'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  profitLoss: ProfitLossParsed
}

const ProfitLossDateCell: FC<Props> = ({ profitLoss }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {profitLoss.data?.map((data, i_data) => {
        return <div key={data?.category?.guid!+data?.category?.assets_liability!} className='w-100'>
          <td className='fw-bold'>
            <span className='col-12'>{`${data?.category?.category_name?.en ?? ''}`}</span>
          </td>
          {data.accounts?.map((detail, i) => {
            return (
              <div
                key={detail.id}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '0.75rem' }}
              >
                <div className='me-8'>
                  {detail?.account_code!}
                </div>
                <div className='text-primary'>
                  {detail?.account_name?.en!}
                </div>
              </div>
            )
          })}
          <div
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '0.5rem' }}
              >
                <div className='me-8'>
                  <span className='fw-bold'>{`Total ${data?.category?.category_name?.en ?? ''}`}
                  </span>
                </div>
              </div>
          {/* <tr>
            <td style={{ paddingLeft: '0.75rem' }}>
              <span className='h5'>{`Total ${data?.category?.category_name?.en ?? ''}`}
              </span>
            </td>
            <td className='fw-bold' style={{ paddingLeft: '0.75rem' }}>
              <span className={data?.total_balance_category! < 0 ? 'h5 text-danger' : 'h5'}>
                <IntlProvider locale='id'>
                  <FormattedNumber
                    value={
                      data?.total_balance_category || 0
                    }
                  />
                </IntlProvider>
              </span>
            </td>
          </tr> */}
        </div>
      })}
    </div>
  </div>

}

export { ProfitLossDateCell }
