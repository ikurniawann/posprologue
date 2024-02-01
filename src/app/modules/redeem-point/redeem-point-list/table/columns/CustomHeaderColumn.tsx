// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { RedeemPoint } from '../../../core/RedeemPoint'

type Props = {
  column: ColumnInstance<RedeemPoint>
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

