import clsx from 'clsx'
import { FC, PropsWithChildren, useMemo } from 'react'
import { HeaderProps } from 'react-table'
import { initialFilterTableGroup, TableGroup } from '../../../core/_models'
import { useQueryRequest } from '../../../core/QueryRequestProvider'

type Props = {
  className?: string
  title?: string
  tableProps: PropsWithChildren<HeaderProps<TableGroup>>
}
const TableGroupCustomHeader: FC<Props> = ({className, title, tableProps}) => {
  const id = tableProps.column.id
  const {state, updateState} = useQueryRequest()

  const isSelectedForSorting = useMemo(() => {
    return state.sort && state.sort === id
  }, [state, id])
  const sort: 'ASC' | 'DESC' | undefined = useMemo(() => state.sort, [state])

  const sortColumn = () => {
    // avoid sorting for these columns
    if (id === 'actions' || id === 'selection') {
      return
    }

    if (!isSelectedForSorting) {
      // enable sort asc
      updateState({order: id, sort: 'ASC', ...initialFilterTableGroup})
      return
    }

    if (isSelectedForSorting && sort !== undefined) {
      if (sort === 'ASC') {
        // enable sort desc
        updateState({order: id, sort: 'DESC', ...initialFilterTableGroup})
        return
      }

      // disable sort
      updateState({sort: undefined, order: undefined, ...initialFilterTableGroup})
    }
  }

  return (
    <th
      {...tableProps.column.getHeaderProps()}
      className={clsx(
        className,
        isSelectedForSorting && sort !== undefined && `table-sort-${sort}`
      )}
      style={{cursor: 'pointer'}}
      onClick={sortColumn}
    >
      {title}
    </th>
  )
}

export { TableGroupCustomHeader }

