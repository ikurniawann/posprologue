export type Customer = {
  id: number
  name?: string
  group?: string
  phone?: string
  benefit?: string
}

export const CUSTOMERS: Customer[] = [
  {
    id: 1,
    name: 'Ben Bell',
    group: 'Lorem Ipsum 1',
    phone: '082249434123',
    benefit: '-',
  },
  {
    id: 2,
    name: 'Melody Parsons',
    group: 'Lorem Ipsum 2',
    phone: '082249434785',
    benefit: '-',
  },
]
