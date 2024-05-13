import {BmoRawMaterial} from './_models'

export const bmoRawMaterialDummy: BmoRawMaterial[] = [
  {
    product: 'Americano',
    sku: 234234234,
    variant: 'ICE',
    hpp_before: 3000,
    hpp: 5000,
  },
  {
    product: 'Americano',
    sku: 234234234,
    variant: 'HOT',
    hpp_before: 4000,
    hpp: 4500,
  },
  {
    product: 'Avocado',
    sku: 234234234,
    variant: 'BIG',
    hpp_before: 7000,
    hpp: 6500,
  },
]

export const statuses = ['Draft', 'Waiting for Approval', 'In Process', 'Partial', 'Finished']
export const priorities = ['Low', 'Medium', 'High', 'Very High']
