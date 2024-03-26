import clsx from 'clsx'
import { FC, PropsWithChildren, useMemo } from 'react'
import { HeaderProps } from 'react-table'
import { initialQueryState } from '@/_metronic/helpers'
import { useQueryRequest } from '@/app/modules/apps/user-management/users-list/core/QueryRequestProvider'
import { ReportBillingClientResponseData } from '../../../core/_models'
import { freezedTableReportSalesByOutlet } from './_columns'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<ReportBillingClientResponseData>>
}
const SalesByOutletCustomHeader: FC<Props> = ({ className, title, tableProps }) => {
  const id = tableProps.column.id
  const { state, updateState } = useQueryRequest()

  const isSelectedForSorting = useMemo(() => {
    return state.sort && state.sort === id
  }, [state, id])
  const order: 'asc' | 'desc' | undefined = useMemo(() => state.order, [state])

  const sortColumn = () => {
    // avoid sorting for these columns
    if (id === 'actions' || id === 'selection') {
      return
    }

    if (!isSelectedForSorting) {
      // enable sort asc
      updateState({ sort: id, order: 'asc', ...initialQueryState })
      return
    }

    if (isSelectedForSorting && order !== undefined) {
      if (order === 'asc') {
        // enable sort desc
        updateState({ sort: id, order: 'desc', ...initialQueryState })
        return
      }

      // disable sort
      updateState({ sort: undefined, order: undefined, ...initialQueryState })
    }
  }

  return (
    <th
      {...tableProps.column.getHeaderProps()}
      className={clsx(
        className,
        isSelectedForSorting && order !== undefined && `table-sort-${order}`,
        freezedTableReportSalesByOutlet.includes(tableProps.column.id)
          ? 'freeze-table min-w-100px'
          : ''
      )}
      style={tableProps.column.id === 'total_quantity' ? { cursor: 'pointer' } : { cursor: 'pointer' }}
      onClick={sortColumn}
    >
      {title}
    </th>
  )
}

export { SalesByOutletCustomHeader }
