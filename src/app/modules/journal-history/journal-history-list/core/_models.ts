export interface IOutlet {
    id?: number
    brand?: string
    sub_brand?: string
    area?: string
    created_by?: string
    created_at?: string
    reference?: string
    remarks?: string
  }
  
  export const IOutletDummyState: IOutlet[] = [
    {
      id: 1,
      brand: 'TXJ-1-25102023-1',
      sub_brand: 'Outlet 1',
      area: 'Journal Entry',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 1',
      remarks: 'Remarks 1',
    },
    {
      id: 2,
      brand: 'TXJ-1-25102023-2',
      sub_brand: 'Outlet 2',
      area: 'Purchase Order (Raw Material)',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 2',
      remarks: 'Remarks 2',
    },
    {
      id: 3,
      brand: 'TXJ-1-25102023-3',
      sub_brand: 'Outlet 3',
      area: 'Purchase Order (Raw Material) Payment',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 3',
      remarks: 'Remarks 3',
    },
    {
      id: 4,
      brand: 'TXJ-1-25102023-4',
      sub_brand: 'Outlet 4',
      area: 'Expenses',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 4',
      remarks: 'Remarks 4',
    },
  ]
  