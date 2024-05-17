declare type ProductionRawMaterialInHouse = {
  guid?: string
  id_production_raw_material_in_house?: string
  outlet_id?: string
  outlet_name?: string
  pic_id?: string
  pic_name?: string
  date_in_house?: Date
  due_date?: Date
  delivery_date?: Date
  subtotal?: number
  total_cost_bom?: number
  total_cost_overhead?: number
  total_cost_custom?: number
  total_cost_outstanding?: number
  grandtotal?: number
  delta_percentage?: number
  status_production?: string
  status_priority?: string
  remarks?: string
  production_details?: ProductionDetail[]
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}

declare type ProductionDetail = {
  guid?: string
  id_production_raw_material_in_house?: string
  raw_material_id?: string
  raw_material_name?: null
  unit_large_id?: string
  unit_large_name?: string
  unit_type?: string
  conversion?: number
  total_cost_bom?: number
  total_cost_overhead?: number
  total_cost_custom?: number
  total_cost?: number
  target_qty?: number
  target_amount?: number
  actual_qty?: number
  actual_amount?: number
  outstanding_qty?: number
  outstanding_amount?: number
  process_id?: string
  process_name?: string
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}
