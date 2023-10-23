// @ts-nocheck
import { Column } from 'react-table'
import { MappingOutletPicActionsCell } from './MappingOutletPicActionsCell'
import { MappingOutletPicCustomHeader } from './MappingOutletPicCustomHeader'
import { ForecastTargetSales } from '../../../core/_models'
import { SalesTargetCell } from './SalesTargetCell'
import { TreatmentTargetCell } from './TreatmentTargetCell'
import { MonthCell } from './MonthCell'
import { IndexCell } from './IndexCell'

const forecaseTargetSalesColumns: ReadonlyArray<Column<ForecastTargetSales>> = [
  {
    Header: (props) => <MappingOutletPicCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => <MappingOutletPicCustomHeader tableProps={props} title='Full Name' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <MappingOutletPicCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />,
    accessor: 'year',
  },
  {
    Header: (props) => <MappingOutletPicCustomHeader tableProps={props} title='Role' className='min-w-125px' />,
    id: 'month',
    Cell: ({ ...props }) => <MonthCell forecastTargetSales={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <MappingOutletPicCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    id: 'sales_target',
    Cell: ({ ...props }) => <SalesTargetCell forecastTargetSales={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <MappingOutletPicCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <MappingOutletPicActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { forecaseTargetSalesColumns }

