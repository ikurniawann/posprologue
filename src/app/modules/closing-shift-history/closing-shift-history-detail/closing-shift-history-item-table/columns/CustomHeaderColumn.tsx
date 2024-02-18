// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { ClosingShiftHistory } from '../../../closing-shift-history-list/core/_models'

type Props = {
  column: ColumnInstance<ClosingShiftHistory>
}

const CustomHeaderColumn: FC<Props> = ({column}) => (
  <>
    {column.Header && typeof column.Header === 'string' ? (
      <th {...column.getHeaderProps()}>{column.render('Header')}</th>
    ) : (
      column.render('Header')
    )}
  </>
)

export { CustomHeaderColumn }

