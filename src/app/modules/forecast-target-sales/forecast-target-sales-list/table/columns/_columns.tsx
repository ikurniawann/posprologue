// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { ForecastTargetSalesActionsCell } from './ForecastTargetSalesActionsCell'
import { ForecastTargetSalesCustomHeader } from './ForecastTargetSalesCustomHeader'

const forecaseTargetSalesColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Year' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Month' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Sales Target' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <ForecastTargetSalesCustomHeader tableProps={props} title='Treatment' className='min-w-125px' />,
    accessor: 'region',
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ForecastTargetSalesActionsCell id={props.data[props.row.index].id} />,
  },
]

export { forecaseTargetSalesColumns }

