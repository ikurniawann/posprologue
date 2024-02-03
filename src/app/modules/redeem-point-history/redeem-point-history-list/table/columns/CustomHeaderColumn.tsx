// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { RedeemPointHistory } from '../../../core/RedeemPointHistory'

type Props = {
  column: ColumnInstance<RedeemPointHistory>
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

