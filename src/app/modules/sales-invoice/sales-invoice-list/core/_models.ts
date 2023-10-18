export interface IOutlet {
    id?: number
    brand?: string
    sub_brand?: string
    area?: string
    region?: string
    city?: string
    outlet_name?: string
    total?: string
  }
  
  export const IOutletDummyState: IOutlet[] = [
    {
      id: 1,
      brand: 'SI-1-31122023-1',
      sub_brand: '10 Oktober 2023',
      area: '10 November 2023',
      region: '10',
      city: '0',
      outlet_name: 'Paid',
      total: '50.000.000',
    },
    {
      id: 2,
      brand: 'SI-1-31122023-1',
      sub_brand: '11 Oktober 2023',
      area: '11 November 2023',
      region: '11',
      city: '50.000.000',
      outlet_name: 'Partial',
      total: '100.000.000',
    },
    {
      id: 3,
      brand: 'SI-1-31122023-1',
      sub_brand: '12 Oktober 2023',
      area: '13 November 2023',
      region: '23',
      city: '70.000.000',
      outlet_name: 'Awaiting Payment',
      total: '70.000.000',
    },
    {
      id: 4,
      brand: 'SI-1-31122023-1',
      sub_brand: '13 Oktober 2023',
      area: '13 November 2023',
      region: '13',
      city: '80.000.000',
      outlet_name: 'Awaiting Payment',
      total: '80.000.000',
    },
    {
      id: 5,
      brand: 'SI-1-31122023-1',
      sub_brand: '14 Oktober 2023',
      area: '14 November 2023',
      region: '14',
      city: '90.000.000',
      outlet_name: 'Awaiting Payment',
      total: '90.000.000',
    },
  ]
  