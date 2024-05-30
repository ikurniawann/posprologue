import * as Yup from 'yup'
import {InHousePayload, InHouseProcess} from '../core/_models'

const collectionScheme = Yup.object().shape({
  production_raw_material_in_house_detail_id: Yup.string().required(
    'Production Raw Material In House Detail ID is required'
  ),
  production_raw_material_in_house_id: Yup.string().required(
    'Production Raw Material In House ID is required'
  ),
  outlet_id: Yup.string().required('Outlet ID is required'),
  outlet_name: Yup.string().required('Outlet name is required'),
  raw_material_id: Yup.string().required('Raw material ID is required'),
  raw_material_name: Yup.string().required('Raw material name is required'),
  unit_large_id: Yup.string().required('Unit large ID is required'),
  unit_large_name: Yup.string().required('Unit large name is required'),
  unit_type: Yup.string().required('Unit type is required'),
  conversion: Yup.number().required('Conversion is required'),
  target_qty: Yup.number().required('Target quantity is required'),
  actual_qty: Yup.number().required('Actual quantity is required'),
  outstanding_qty: Yup.number().required('Outstanding quantity is required'),
  process: Yup.array().of(
    Yup.object().shape({
      process_id: Yup.string().required('Process ID is required'),
      process_name: Yup.string().required('Process name is required'),
      pic_processing_id: Yup.string().required('PIC Processing ID is required'),
      pic_processing_name: Yup.string().required('PIC Processing name is required'),
      supplier_id: Yup.string().required('Supplier ID is required'),
      supplier_name: Yup.string().required('Supplier name is required'),
      start_date: Yup.date().required('Start date is required'),
      due_date: Yup.date().required('Due date is required'),
      duration: Yup.number().required('Duration is required'),
      status_process: Yup.string().required('Process status is required'),
      total_cost_custom: Yup.number().required('Total cost custom is required'),
      bom: Yup.array().of(
        Yup.object().shape({
          raw_material_id: Yup.string().required('Raw material ID is required'),
          raw_material_name: Yup.string().required('Raw material name is required'),
          unit_large_id: Yup.string().required('Unit large ID is required'),
          unit_large_name: Yup.string().required('Unit large name is required'),
          unit_type: Yup.string().required('Unit type is required'),
          conversion: Yup.number().required('Conversion is required'),
          target_qty: Yup.number().required('Target quantity is required'),
          actual_qty: Yup.number().required('Actual quantity is required'),
          raw_material_price: Yup.number().required('Raw material price is required'),
          qty_requirement: Yup.number().required('Quantity requirement is required'),
          qty_outstanding: Yup.number().required('Quantity outstanding is required'),
          qty_sent: Yup.number().required('Quantity sent is required'),
        })
      ),
      overhead: Yup.array().of(
        Yup.object().shape({
          overhead_id: Yup.string().required('Overhead ID is required'),
          overhead_name: Yup.string().required('Overhead name is required'),
          overhead_cost_perqty: Yup.number().required('Overhead cost per quantity is required'),
          total_overhead_cost: Yup.number().required('Total overhead cost is required'),
        })
      ),
    })
  ),
})

const collectionInitialValue: InHousePayload = {
  production_raw_material_in_house_detail_id: '',
  production_raw_material_in_house_id: '',
  outlet_id: '',
  outlet_name: '',
  raw_material_id: '',
  raw_material_name: '',
  unit_large_id: '',
  unit_large_name: '',
  unit_type: '',
  conversion: 0,
  target_qty: 0,
  actual_qty: 0,
  outstanding_qty: 0,
  process: [],
  remarks: '',
}

const inHouseProcessInitialValue: InHouseProcess = {
  process_id: '',
  process_name: '',
  pic_processing_id: '',
  pic_processing_name: '',
  supplier_id: '',
  supplier_name: '',
  start_date: new Date().toString(),
  due_date: new Date().toString(),
  duration: 0,
  status_process: '',
  bom: [],
  overhead: [],
  total_cost_custom: 0,
}

export {collectionScheme, collectionInitialValue, inHouseProcessInitialValue}
