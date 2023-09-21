import {ID, Response} from '../../../../../../_metronic/helpers'
export type User = {
  id?: ID
  name?: string
  avatar?: string
  email?: string
  position?: string
  role?: string
  last_login?: string
  two_steps?: boolean
  joined_day?: string
  online?: boolean
  initials?: {
    label: string
    state: string
  }
}

export type UsersQueryResponse = Response<Array<User>>

export const initialUser: User = {
  avatar: 'avatars/300-6.jpg',
  position: 'Art Director',
  role: 'Administrator',
  name: '',
  email: '',
}

export interface ITransactionHistory {
  id?: number
  id_transaction?: string
  employee?: string
  order_date?: string
  type?: string
  therapist?: string
  facility?: string
  customer?: string
  grand_total?: string
  status?: string
}

export const ITransactionHistoryDummyState: ITransactionHistory[] = [
  {
    id: 1,
    id_transaction: 'TRX-003',
    employee: 'Icha',
    order_date: '21 September 2023',
    type: 'Type 3',
    therapist: 'Therapist 1',
    facility: 'Cabin',
    customer: 'Dedi',
    grand_total: '200.000',
    status: 'Awaiting Payment',
  },
  {
    id: 2,
    id_transaction: 'TRX-001',
    employee: 'Icha',
    order_date: '20 September 2023',
    type: 'Type 1',
    therapist: 'Therapist 1',
    facility: 'Room 1023',
    customer: 'Budi',
    grand_total: '250.000',
    status: 'Completed',
  },
  {
    id: 3,
    id_transaction: 'TRX-002',
    employee: 'Lisa',
    order_date: '20 September 2023',
    type: 'Type 2',
    therapist: 'Therapist 2',
    facility: 'Room 2011',
    customer: 'Adi',
    grand_total: '300.000',
    status: 'Completed',
  },
]
