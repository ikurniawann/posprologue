// @ts-nocheck
import { Column } from 'react-table'
import { ForecastTargetSalesActionsCell } from './ForecastTargetSalesActionsCell'
import { ForecastTargetSalesCustomHeader } from './ForecastTargetSalesCustomHeader'
import { ForecastTargetSales } from '../../../core/_models'

const forecaseTargetSalesColumns: ReadonlyArray<Column<ForecastTargetSales>> = [
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Year' className='min-w-125px' />,
    accessor: 'year',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Month' className='min-w-125px' />,
    accessor: 'month',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Sales Target' className='min-w-125px' />,
    accessor: 'sales_target',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Treatment' className='min-w-125px' />,
    accessor: 'product_quantity_target',
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ForecastTargetSalesActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { forecaseTargetSalesColumns }

