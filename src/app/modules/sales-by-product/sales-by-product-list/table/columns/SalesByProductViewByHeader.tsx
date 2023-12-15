import clsx from 'clsx'
import {FC, PropsWithChildren, useMemo} from 'react'
import {HeaderProps} from 'react-table'
import {IOutlet} from '../../core/_models'
import { initialQueryState } from '../../../../../../_metronic/helpers'
import { capitalizeEachWord } from '@/app/utils'
import { useQueryRequest } from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryRequestProvider'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<IOutlet>>
}
const SalesByProductViewByHeader: FC<Props> = ({className, title, tableProps}) => {
  const id = tableProps.column.id
  const {state, updateState} = useQueryRequest()

  return (
    <th
      {...tableProps.column.getHeaderProps()}
      className={clsx(
        className
      )}
      style={{cursor: 'pointer'}}
    >
      {capitalizeEachWord(state.view_by as string)}
    </th>
  )
}

export {SalesByProductViewByHeader}
