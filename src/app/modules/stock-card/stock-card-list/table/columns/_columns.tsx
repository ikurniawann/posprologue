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
      return <div className='d-flex flex-column min-w-150px'>
        <span className='fw-normal'>{props.data[props.row.index].raw_material_name}</span>
        <span className='text-muted'>{props.data[props.row.index].category_name}</span>
      </div>
    },
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Saldo Awal' className='min-w-125px' />,
    accessor: 'saldo_awal',
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='In' className='min-w-125px' />,
    id: 'in',
    Cell: (props) => {
      return <div className='d-flex flex-column min-w-150px'>
        <span className='text-success'>{props.data[props.row.index].in}</span>
      </div>
    },
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Out' className='min-w-125px' />,
    id: 'out',
    Cell: (props) => {
      return <div className='d-flex flex-column min-w-150px'>
        <span className='text-danger'>{props.data[props.row.index].out}</span>
      </div>
    },
  },
  {
    Header: (props) => <StockCardCustomHeader tableProps={props} title='Saldo Akhir' className='min-w-125px' />,
    accessor: 'saldo_akhir',
  },
]

export { stockCardColumns }

