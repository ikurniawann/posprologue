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
      brand: '123456',
      sub_brand: 'Outlet 1',
      area: 'Category 1',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 1',
      remarks: 'Remarks 1',
    },
    {
      id: 2,
      brand: '123456',
      sub_brand: 'Outlet 2',
      area: 'Category 2',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 2',
      remarks: 'Remarks 2',
    },
    {
      id: 3,
      brand: '123456',
      sub_brand: 'Outlet 3',
      area: 'Category 3',
      created_at: '2023-10-25',
      created_by: 'Jhon Doe',
      reference: 'Reference 3',
      remarks: 'Remarks 3',
    },
  ]
  