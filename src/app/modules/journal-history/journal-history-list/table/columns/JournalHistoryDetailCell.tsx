/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { ID } from '../../../../../../_metronic/helpers'

type Props = {
  id: ID
}

const JournalHistoryDetailCell: FC<Props> = ({ id }) => {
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
              <th className='min-w-150px columnheader'>Account</th>
              <th className='min-w-150px columnheader'>Debit</th>
              <th className='min-w-150px columnheader'>Credit</th>
            </tr>
          </thead>
          {/* end::Table head */}
          {/* begin::Table body */}
          <tbody>
            <tr>
              <td>
                <label>
                  Account 1
                </label>
              </td>
              <td>
                <label>
                  500.000.000
                </label>
              </td>
              <td>
                <label>
                  500.000.000
                </label>
              </td>
            </tr>
            <tr>
              <td>
                <label>
                  Account 2
                </label>
              </td>
              <td>
                <label>
                  500.000.000
                </label>
              </td>
              <td>
                <label>
                  500.000.000
                </label>
              </td>
            </tr>
          </tbody>
          {/* end::Table body */}
        </table>
        {/* end::Table */}
      </div>
    </>
  )
}

export { JournalHistoryDetailCell }
