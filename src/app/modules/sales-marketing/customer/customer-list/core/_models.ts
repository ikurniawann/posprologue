export interface IOutlet {
    id?: number
    brand?: string
    sub_brand?: string
    area?: string
    total_order?: string
    city?: string
    outlet_name?: string
  }
  
  export const IOutletDummyState: IOutlet[] = [
    {
      id: 1,
      brand: 'Irfan Arsandi',
      sub_brand: '082893289382',
      area: 'irfan@wit.id',
      total_order: '275',
      city: 'Bandung',
      outlet_name: 'Hotel Bandung 1',
    },
    {
      id: 2,
      brand: 'Ganjar Rizkiawan',
      sub_brand: '082893289382',
      area: 'ganjar@wit.id',
      total_order: '153',
      city: 'Jakarta',
      outlet_name: 'Hotel Jakarta',
    },
    {
      id: 3,
      brand: 'Fajar Abdal',
      sub_brand: '08289123456',
      area: 'fajar@wit.id',
      total_order: '100',
      city: 'Bandung',
      outlet_name: 'Hotel Bandung 2',
    },
    {
      id: 4,
      brand: 'Yogie Septianto Nugroho',
      sub_brand: '082218889245',
      area: 'yogie@wit.id',
      total_order: '60',
      city: 'Bogor',
      outlet_name: 'Hotel Bogor 1',
    },
    {
      id: 5,
      brand: 'Muhammad Taufik Andrian',
      sub_brand: '08123758838',
      area: 'taufikandrian@wit.id',
      total_order: '33',
      city: 'Bogor',
      outlet_name: 'Hotel Bogor 2',
    },
  ]
  