import {ProductionRawMaterialInHouseProcess} from './_models'

export const productionRawMaterialInHouseDummy: ProductionRawMaterialInHouseProcess[] = [
  {
    process_name: 'Process 1',
    production_number: '01RB-24-02-28-000001',
    process_date: '28 February 2024',
    due_date: '28 February 2024',
    supplier: 'PT. SABAR SUBUR',
    pic: 'Kang Asep',
    target_quantity: 100,
    target_amount: 100000000,
    actual_quantity: 100,
    actual_amount: 85000000,
    outstanding_quantity: 15000000,
    outstanding_amount: 15000000,
    status: 'Partial',
  },
]

export const billOfMaterialDummy = [
  {
    name: 'Biji Kopi Arabika',
    unit: 'Kg',
    qty: 1000,
    price: 5000,
    subtotal: 5000000,
  },
  {
    name: 'Label',
    unit: 'Pcs',
    qty: 1000,
    price: 500,
    subtotal: 500000,
  },
  {
    name: 'Kardus',
    unit: 'Pcs',
    qty: 1000,
    price: 500,
    subtotal: 500000,
  },
  {
    name: 'Plastik',
    unit: 'Pcs',
    qty: 1000,
    price: 500,
    subtotal: 500000,
  },
]

export const dummyOverhead = [
  {
    name: 'Biaya Listrik',
    price: 1000000,
  },
  {
    name: 'Biaya Air',
    price: 500000,
  },
  {
    name: 'Biaya Tenaga Kerja',
    price: 5000000,
  },
]

export const dummyLainLain = [
  {
    name: 'Biaya Lain-lain',
    price: 500000,
  },
]

export const processOptions = [
  {label: 'Process 1', value: 'Process 1'},
  {label: 'Process 2', value: 'Process 2'},
  {label: 'Process 3', value: 'Process 3'},
  {label: 'Process 4', value: 'Process 4'},
]
