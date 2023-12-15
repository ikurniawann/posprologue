import clsx from 'clsx'
import {FC, PropsWithChildren, useMemo} from 'react'
import {HeaderProps} from 'react-table'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter, KpiEmployee} from '../../../core/_models'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<KpiEmployee>>
}
const EmployeeCustomHeader: FC<Props> = ({className, title, tableProps}) => {
  return (
    <th
      {...tableProps.column.getHeaderProps()}
      className={clsx(
        className,
      )}
      style={{cursor: 'pointer'}}
    >
      {title}
    </th>
  )
}

export {EmployeeCustomHeader}
