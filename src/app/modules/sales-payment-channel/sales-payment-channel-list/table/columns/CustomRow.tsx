// @ts-nocheck
import clsx from 'clsx'
import { FC } from 'react'
import { Row } from 'react-table'
import { ReportByProduct } from '../../core/_models'

type Props = {
  row: Row<ReportByProduct>
}

const CustomRow: FC<Props> = ({row}) => (
  <tr {...row.getRowProps()}>
    {row.cells.map((cell) => {
      return (
        <td
          {...cell.getCellProps()}
          className={cell.column.id === "view_by" ? 'min-w-200px freeze-table freeze-table d-flex flex-row bg-white gap-8' : 'min-w-100px'
          }
          style={cell.column.id === "view_by" ? {
              width: '400px',
              paddingTop: '16px',
              boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
            } : {}
          }
        >
          {cell.render('Cell')}
        </td>
      )
    })}
  </tr>
)

export { CustomRow }

