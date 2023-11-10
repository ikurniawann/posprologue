const dummyData = [
  {
    number: '12345',
    outlet_request: 'Outlet Request',
    request_date: '1 January 2023',
    outlet_source: 'Outlet Source',
    transfer_date: '1 February 2023',
    created_at: '2023-12-01 00:00:00',
    status: 'Draft Transfer',
  },
  {
    number: '12345',
    outlet_request: 'Outlet Request',
    request_date: '1 February 2023',
    outlet_source: 'Outlet Source',
    transfer_date: '1 Maret 2023',
    created_at: '2023-12-01 00:00:00',
    status: 'Draft Transfer',
  },
]

export type TransferDummy = {
  number?: string
  outlet_request?: string
  request_date?: string
  outlet_source?: string
  transfer_date?: string
  outlet_destination?: string
  recieve_date?: string
  created_at?: string
  status?: string
}

export {dummyData}
