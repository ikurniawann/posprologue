/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { ID } from '../../../../../../_metronic/helpers'
import { JournalHistory } from '../../../core/_models'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  journalHistory: JournalHistory
}

const JournalHistoryDetailCell: FC<Props> = ({ journalHistory }) => {
  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  return (
    <>
      <div className='table-responsive'>
        {/* begin::Table */}
        <table className='table align-start table-row-dashed fs-6 gy-5 dataTable no-footer gs-0 gy-5'>
          {/* begin::Table head */}
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              <th className='min-w-150px columnheader'>Code</th>
              <th className='min-w-150px columnheader'>Account</th>
              <th className='min-w-150px columnheader'>Debit</th>
              <th className='min-w-150px columnheader'>Credit</th>
            </tr>
          </thead>
          {/* end::Table head */}
          {/* begin::Table body */}
          <tbody>
            {journalHistory?.detail?.map((detail, index) => (
              <tr key={detail?.id!}>
                <td>
                  <label>
                    {detail.account_code}
                  </label>
                </td>
                <td>
                  <label>
                    {detail.account_name?.en}
                  </label>
                </td>
                <td>
                  <label>
                    <IntlProvider locale='id'>
                      <FormattedNumber
                        value={
                          detail.debit! || 0
                        }
                      />
                    </IntlProvider>
                  </label>
                </td>
                <td>
                  <label>
                    <IntlProvider locale='id'>
                      <FormattedNumber
                        value={
                          detail.credit! || 0
                        }
                      />
                    </IntlProvider>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
          {/* end::Table body */}
        </table>
        {/* end::Table */}
      </div>
    </>
  )
}

export { JournalHistoryDetailCell }
