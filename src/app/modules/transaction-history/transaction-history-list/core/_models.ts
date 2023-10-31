import {ID, Response} from '../../../../../_metronic/helpers'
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
    id_transaction: 'TRX-001',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Guest Hotel',
    therapist: 'Icha',
    facility: 'Cabin',
    customer: 'John',
    grand_total: '200.000',
    status: 'Awaiting Payment',
  },
  {
    id: 2,
    id_transaction: 'TRX-002',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Walk In',
    therapist: 'Vera Indriyani',
    facility: 'Cabin',
    customer: 'Dedi',
    grand_total: '200.000',
    status: 'Awaiting Payment',
  },
  {
    id: 3,
    id_transaction: 'TRX-003',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Guest Hotel',
    therapist: 'Icha',
    facility: 'Room 1023',
    customer: 'Budi',
    grand_total: '250.000',
    status: 'Completed',
  },
  {
    id: 4,
    id_transaction: 'TRX-004',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Guest Hotel',
    therapist: 'Lisa',
    facility: 'Room 2011',
    customer: 'Adi',
    grand_total: '300.000',
    status: 'Completed',
  },
  {
    id: 5,
    id_transaction: 'TRX-005',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Guest Hotel',
    therapist: 'Vera Indriyani',
    facility: 'Room 2011',
    customer: 'John',
    grand_total: '300.000',
    status: 'Completed',
  },
  {
    id: 6,
    id_transaction: 'TRX-006',
    employee: 'Cashier',
    order_date: '31 Oktober 2023',
    type: 'Guest Hotel',
    therapist: 'Vera Indriyani',
    facility: 'Room 2011',
    customer: 'Adi',
    grand_total: '300.000',
    status: 'Completed',
  },
]
