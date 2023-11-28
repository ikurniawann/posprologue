import {Column} from 'react-table'
import {Rating, RatingByOrder} from '../../../core/_models'
import {RatingByOrderActionsCell} from './RatingByOrderActionsCell'
import {RatingByOrderBrandCell} from './RatingByOrderBrandCell'
import {RatingByOrderCommonCell} from './RatingByOrderCommonCell'
import {RatingByOrderCustomHeader} from './RatingByOrderCustomHeader'
import {RatingByOrderObjectNameCell} from './RatingByOrderObjectNameCell'
import {RatingByOrderOrderDateCell} from './RatingByOrderOrderDateCell'
import {RatingByOrderOrderIdCell} from './RatingByOrderOrderIdCell'
import {RatingByOrderOutletCell} from './RatingByOrderOutletCell'
import {RatingByOrderRatingCell} from './RatingByOrderRatingCell'
import {RatingByOrderSubBrandCell} from './RatingByOrderSubBrandCell'
import {RatingByOrderTherapistCell} from './RatingByOrderTherapistCell'
import {RatingByOrderTotalCell} from './RatingByOrderTotalCell'

const ratingByOrderColumns: ReadonlyArray<Column<Rating>> = [
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      //   return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Order ID' />,
    id: 'order_id',
    Cell: (props) => (
      <RatingByOrderOrderIdCell order={props.data[props.row.index]} name='order_id' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Brand' />,
    id: 'brand',
    Cell: (props) => <RatingByOrderBrandCell order={props.data[props.row.index]} name='brand' />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Sub Brand' />,
    id: 'sub_brand',
    Cell: (props) => (
      <RatingByOrderSubBrandCell order={props.data[props.row.index]} name='sub_brand' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Outlet' />,
    id: 'outlet',
    Cell: (props) => <RatingByOrderOutletCell order={props.data[props.row.index]} name='outlet' />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Therapist' />,
    id: 'therapist',
    Cell: (props) => (
      <RatingByOrderTherapistCell order={props.data[props.row.index]} name='therapist' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Total' />,
    id: 'total',
    Cell: (props) => <RatingByOrderTotalCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Order Date' />,
    id: 'order_date',
    Cell: (props) => <RatingByOrderOrderDateCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Rating' />,
    id: 'rating',
    Cell: (props) => <RatingByOrderRatingCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RatingByOrderCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <RatingByOrderActionsCell order={props.data[props.row.index]} />,
  },
]

export {ratingByOrderColumns}
