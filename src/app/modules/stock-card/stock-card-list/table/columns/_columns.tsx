// @ts-nocheck
import {Column} from 'react-table'
import {StockCardCustomHeader} from './StockCardCustomHeader'
import {StockCard} from '../../../core/_models'
import {formatRupiah} from '@/app/utils'

const stockCardColumns: ReadonlyArray<Column<StockCard>> = [
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='No' className='min-w-125px' />
    ),
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='Tanggal' className='min-w-125px' />
    ),
    accessor: 'tanggal',
  },
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    accessor: 'outlet_name',
  },
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='Raw Material' className='min-w-125px' />
    ),
    id: 'raw_material',
    Cell: (props) => {
      return (
        <div className='d-flex flex-column min-w-150px'>
          <span className='fw-normal'>{props.data[props.row.index].raw_material_name}</span>
          <span className='text-muted'>{props.data[props.row.index].category_name}</span>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <StockCardCustomHeader
        tableProps={props}
        title='Saldo Awal'
        className='min-w-125px text-center'
      />
    ),
    id: 'saldo_awal',
    Cell: (props) => {
      return (
        <div className='w-100 d-flex justify-content-end gap-2'>
          <label>{formatRupiah(props.row.original?.saldo_awal || 0)}</label>
          <span>{props.row.original?.small_unit_name}</span>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='In' className='min-w-125px text-center' />
    ),
    id: 'in',
    Cell: (props) => {
      return (
        <div className='d-flex justify-content-end gap-2 min-w-150px'>
          <span className='text-success'>{formatRupiah(props.row.original?.in || 0)}</span>
          <span className='text-success'>{props.row.original?.small_unit_name}</span>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <StockCardCustomHeader tableProps={props} title='Out' className='min-w-125px text-center' />
    ),
    id: 'out',
    Cell: (props) => {
      return (
        <div className='d-flex justify-content-end gap-2 min-w-150px'>
          <span className='text-danger'>{formatRupiah(props.row.original?.out || 0)}</span>
          <span className='text-danger'>{props.row.original?.small_unit_name}</span>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <StockCardCustomHeader
        tableProps={props}
        title='Saldo Akhir'
        className='min-w-125px text-center'
      />
    ),
    id: 'saldo_akhir',
    Cell: (props) => {
      return (
        <div className='w-100 d-flex justify-content-end gap-2'>
          <label>{formatRupiah(props.row.original?.saldo_akhir || 0)}</label>
          <span>{props.row.original?.small_unit_name}</span>
        </div>
      )
    },
  },
]

export {stockCardColumns}
