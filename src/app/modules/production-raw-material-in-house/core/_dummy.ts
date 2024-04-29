<<<<<<< HEAD
import { ProductionRawMaterialInHouse } from './_models'
=======
import {ProductionRawMaterialInHouse} from './_models'
>>>>>>> 9313367e6218db3794a6072dae3a4b959b43753e

export const productionRawMaterialInHouseDummy: ProductionRawMaterialInHouse[] = [
  {
    priority: 'Very High',
    production_number: '01RB-24-02-28-000001',
    date: '28 February 2024',
    supplier: 'PT. SABAR SUBUR',
    pic: 'Kang Asep',
    subtotal: 100000000,
    actual_amount: 85000000,
    outstanding_amount: 15000000,
    delta_percentage: 15,
    status: 'Partial',
  },
]

export const statuses = ['Draft', 'Waiting for Approval', 'In Process', 'Partial', 'Finished']
export const priorities = ['Low', 'Medium', 'High', 'Very High']
