// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { SalesByOutletData } from '../../../core/_models'

type Props = {
  column: ColumnInstance<SalesByOutletData>
  isFreeze?: boolean
}

const CustomHeaderColumn: FC<Props> = ({ column, isFreeze = false }) => (
  <>
    {column.Header && typeof column.Header === 'string' ? (
      <th {...column.getHeaderProps()} className={isFreeze ? 'freeze-table' : ''}>
        {column.render('Header')}
      </th>
    ) : (
      column.render('Header')
    )}
  </>
)

export { CustomHeaderColumn }
