import * as Yup from 'yup'
import {ProductionRawMaterialInHouseProcessForm} from '../core/_models'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object().nullable(),
  production_number: Yup.object().nullable(),
  date: Yup.string().nullable(),
  due_date: Yup.string().nullable(),
  delivery_date: Yup.string().nullable(),
  status: Yup.object().nullable(),
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object().nullable(),
      qty: Yup.number().nullable(),
    })
  ),
  process: Yup.array().of(
    Yup.object().shape({
      supplier: Yup.object().nullable(),
      pic: Yup.object().nullable(),
      start_date: Yup.string().nullable(),
      end_date: Yup.string().nullable(),
      bill_of_material: Yup.array().of(
        Yup.object().shape({
          name: Yup.string().nullable(),
          quantity: Yup.number().nullable(),
          unit: Yup.string().nullable(),
          price: Yup.number().nullable(),
          total: Yup.number().nullable(),
        })
      ),
      overhead: Yup.array().of(
        Yup.object().shape({
          name: Yup.string().nullable(),
          quantity: Yup.number().nullable(),
          unit: Yup.string().nullable(),
          price: Yup.number().nullable(),
          total: Yup.number().nullable(),
        })
      ),
      additional_cost: Yup.number().nullable(),
    })
  ),
})

const collectionInitialValue: ProductionRawMaterialInHouseProcessForm = {
  outlet: '',
  production_number: '',
  date: '',
  due_date: '',
  delivery_date: '',
  status: '',
  raw_material: [
    {
      raw_material: {
        name: 'Arabika 1',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
    {
      raw_material: {
        name: 'Arabika 2',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
  ],
  process: [],
  bill_of_material: [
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
  ],
}

export {collectionScheme, collectionInitialValue}
