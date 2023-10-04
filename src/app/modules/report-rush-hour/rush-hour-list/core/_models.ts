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
    time: '00:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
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
    time: '00:00',
    qty: 0,
    qty_perc: 0,
    transaction: 0,
    transaction_perc: 0,
    sales: 0,
    sales_perc: 0,
  },
]
