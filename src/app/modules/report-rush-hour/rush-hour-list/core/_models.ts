import {ID, Response} from '../../../../../_metronic/helpers'
export type IRevenueList = {
  time: string;
  qty: number;
  qty_perc: number;
  transaction: number;
  transaction_perc: number;
  sales: number;
  sales_perc: number;
}

export type UsersQueryResponse = Response<Array<IRevenueList>>

export const IRevenueListDummyState: IRevenueList[] = [
  {
    time: '00:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '01:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '02:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '03:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '04:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '05:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '06:00',
    qty: 3,
    qty_perc: 3,
    transaction: 3,
    transaction_perc: 3,
    sales: 300000,
    sales_perc: 3,
  },
  {
    time: '07:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
  {
    time: '08:00',
    qty: 5,
    qty_perc: 5,
    transaction: 5,
    transaction_perc: 5,
    sales: 500000,
    sales_perc: 5,
  },
  {
    time: '09:00',
    qty: 5,
    qty_perc: 5,
    transaction: 5,
    transaction_perc: 5,
    sales: 500000,
    sales_perc: 5,
  },
]
