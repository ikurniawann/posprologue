import {Column} from 'react-table'
import {PartnerInfoCell} from './PartnerInfoCell'
import {PartnerActionsCell} from './PartnerActionsCell'
import {PartnerSelectionCell} from './PartnerSelectionCell'
import {PartnerCustomHeader} from './PartnerCustomHeader'
import {PartnerSelectionHeader} from './PartnerSelectionHeader'
import {User} from '../../core/_models'
import { PartnerPersonInChargeCell } from './PartnerPersonInChargeCell'

const usersColumns: ReadonlyArray<Column<User>> = [
  {
    Header: (props) => <PartnerSelectionHeader tableProps={props} />,
    id: 'selection',
    Cell: ({...props}) => <PartnerSelectionCell id={props.data[props.row.index].id} />,
  },
  {
    Header: (props) => <PartnerCustomHeader tableProps={props} title='Name' className='min-w-125px' />,
    id: 'name',
    Cell: ({...props}) => <PartnerInfoCell user={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <PartnerCustomHeader tableProps={props} title='Organization' className='min-w-125px' />,
    accessor: 'email',
  },
  {
    Header: (props) => <PartnerCustomHeader tableProps={props} title='Person in Charger' className='min-w-125px' />,
    id: 'person-in-charger',
    Cell: ({...props}) => <PartnerPersonInChargeCell user={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <PartnerCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <PartnerActionsCell id={props.data[props.row.index].id} />,
  },
]

export {usersColumns}
