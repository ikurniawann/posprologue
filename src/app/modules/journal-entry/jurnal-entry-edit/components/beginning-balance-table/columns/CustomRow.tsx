// @ts-nocheck
import clsx from 'clsx'
import { FC } from 'react'
import { Row } from 'react-table'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'

type Props = {
  row: Row<BalanceSheet>
}

const absoluteTdContents = ['debit', 'credit', 'balance']

const CustomRow: FC<Props> = ({row}) => (
  <tr {...row.getRowProps()}>
    {row.cells.map((cell, index) => {
      return (
        <td
          {...cell.getCellProps()}
          className={clsx({
            'text-start': absoluteTdContents.includes(cell.column.id)
          })}
          style={{ 
            paddingLeft: index === 0? '20px' : '0', 
            paddingRight: '0',
            paddingBottom: '0' 
          }}
        >
          {cell.render('Cell')}
        </td>
      )
    })}
  </tr>
)

export { CustomRow }

