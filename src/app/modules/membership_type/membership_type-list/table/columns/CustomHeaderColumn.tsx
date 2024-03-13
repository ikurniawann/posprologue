// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { MembershipType } from '../../../core/MembershipType'

type Props = {
  column: ColumnInstance<MembershipType>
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

