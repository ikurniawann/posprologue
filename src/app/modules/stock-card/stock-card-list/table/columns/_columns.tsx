// @ts-nocheck
import { Column } from 'react-table'
import { StockCardCustomHeader } from './StockCardCustomHeader'
import { StockCard } from '../../../core/_models'

const stockCardColumns: ReadonlyArray<Column<StockCard>> = [
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='No' className='min-w-125px' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Tanggal' className='min-w-125px' />,
    accessor: 'tanggal',
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Raw Material' className='min-w-125px' />,
    id: 'raw_material',
    Cell: (props) => {
      return <label>{props.data[props.row.index].raw_material_name+' ('+props.data[props.row.index].category_name+') '}</label>
    },
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Saldo Awal' className='min-w-125px' />,
    accessor: 'saldo_awal',
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='In' className='min-w-125px' />,
    accessor: 'in',
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Out' className='min-w-125px' />,
    accessor: 'out',
  },
]

export { stockCardColumns }

