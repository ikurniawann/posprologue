const dummyData = [
  {
    receive_number: 'R0001',
    po_number: '12345',
    outlet: {
      name: 'Outlet Bandung',
    },
    supplier: {
      name: 'Pasar',
    },
    pic: 'Banu Rusman',
    created_at: '2023-12-01 00:00:00',
    grand_total: 1000000,
    status: 'draft',
  },
]

export type PurchaseOrderDummy = {
  receive_number: string
  po_number: string
  outlet: PurchaseOrderOutletDummy
  supplier: PurchaseOrderSupplierDummy
  pic: string
  created_at: string
  grand_total: number
  status: string
}

export type PurchaseOrderOutletDummy = {
  name: string
}

export type PurchaseOrderSupplierDummy = {
  name: string
}

export {dummyData}
