// @ts-nocheck
import clsx from 'clsx'
import { FC } from 'react'
import { Row } from 'react-table'
import { GeneralLedger } from '../../../core/_models'

type Props = {
  row: Row<GeneralLedger>
}

const CustomRow: FC<Props> = ({row}) => (
  <tr {...row.getRowProps()}>
    {row.cells.map((cell, index) => {
      return (
        <td
          {...cell.getCellProps()}
          className={clsx({'text-end w-100px': cell.column.id === 'actions'})}
          style={{ paddingLeft: '20px' }}
        >
          {cell.render('Cell')}
        </td>
      )
    })}
  </tr>
)

export { CustomRow }

