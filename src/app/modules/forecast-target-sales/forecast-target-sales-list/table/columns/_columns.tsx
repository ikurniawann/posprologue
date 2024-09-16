// @ts-nocheck
import {Column} from 'react-table'
import {ForecastTargetSalesActionsCell} from './ForecastTargetSalesActionsCell'
import {ForecastTargetSalesCustomHeader} from './ForecastTargetSalesCustomHeader'
import {ForecastTargetSales} from '../../../core/_models'
import {SalesTargetCell} from './SalesTargetCell'
import {TreatmentTargetCell} from './TreatmentTargetCell'
import {MonthCell} from './MonthCell'
import {IndexCell} from './IndexCell'

const forecaseTargetSalesColumns: ReadonlyArray<Column<ForecastTargetSales>> = [
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    accessor: 'outlet_name',
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Year' className='min-w-125px' />
    ),
    accessor: 'year',
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Month' className='min-w-125px' />
    ),
    id: 'month',
    Cell: ({...props}) => <MonthCell forecastTargetSales={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader
        tableProps={props}
        title='Sales Target'
        className='min-w-125px'
      />
    ),
    id: 'sales_target',
    Cell: ({...props}) => <SalesTargetCell forecastTargetSales={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader tableProps={props} title='Product' className='min-w-125px' />
    ),
    id: 'product_quantity_target',
    Cell: ({...props}) => <TreatmentTargetCell forecastTargetSales={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ForecastTargetSalesCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <ForecastTargetSalesActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {forecaseTargetSalesColumns}
