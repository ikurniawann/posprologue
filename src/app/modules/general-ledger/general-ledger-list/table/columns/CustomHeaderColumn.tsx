// @ts-nocheck
import { FC } from 'react'
import { ColumnInstance } from 'react-table'
import { GeneralLedger } from '../../../core/_models'

type Props = {
  column: ColumnInstance<GeneralLedger>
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

