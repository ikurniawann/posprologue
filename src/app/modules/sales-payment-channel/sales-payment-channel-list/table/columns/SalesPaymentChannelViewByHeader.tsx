import clsx from 'clsx'
import {FC, PropsWithChildren, useMemo} from 'react'
import {HeaderProps} from 'react-table'
import {ListReportByPaymentChannel} from '../../core/_models'
import { initialQueryState } from '../../../../../../_metronic/helpers'
import { capitalizeEachWord } from '@/app/utils'
import { useQueryRequest } from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryRequestProvider'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<ListReportByPaymentChannel>>
}
const SalesPaymentChannelViewByHeader: FC<Props> = ({className, title, tableProps}) => {
  const id = tableProps.column.id
  const {state, updateState} = useQueryRequest()

  return (
    <th
      {...tableProps.column.getHeaderProps()}
      className={clsx(
        className,
        'freeze-table d-flex flex-row bg-white gap-8'
      )}
      style={{
        cursor: 'pointer',
        width: '400px',
        boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
        border: 'none',

      }}
    >
      <div>No</div>
      <div className='min-w-200px'>Outlet</div>
      {/* {capitalizeEachWord(state.view_by as string)} */}
    </th>
  )
}

export {SalesPaymentChannelViewByHeader}
