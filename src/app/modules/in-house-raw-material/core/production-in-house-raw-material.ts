declare type InHouseRawMaterial = {
  guid?: string
  po_in_house_number?: string
  outlet_id?: string
  outlet_name?: string
  pic_id?: string
  pic_name?: string
  start_date?: Date
  due_date?: Date
  subtotal?: number
  total_bom?: number
  total_overhead?: number
  total_cost_custom?: number
  grand_total?: number
  status_po?: string
  status_po_hpp?: string
  remarks?: string
  po_detail?: PoDetail[]
  po_detail_bom?: PoDetailBOM[]
  po_detail_overhead?: PoDetailOverhead[]
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

declare type PoDetail = {
  guid?: string
  po_in_house_number?: string
  raw_material_id?: string
  raw_material_name?: string
  unit_large_id?: string
  unit_large_name?: string
  unit_type?: string
  conversion?: number
  bom?: number
  overhead?: number
  qty?: number
  subtotal?: number
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}

declare type PoDetailBOM = {
  guid?: string
  po_in_house_number?: string
  raw_material_id?: string
  raw_material_name?: string
  unit_large_id?: string
  unit_large_name?: string
  unit_type?: string
  conversion?: number
  price?: number
  qty_requirement?: number
  subtotal_requirement?: number
  qty_sent?: number
  qty_outstanding?: number
  subtotal_outstanding?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date | null
  updated_by?: null | string
}

declare type PoDetailOverhead = {
  guid?: string
  po_in_house_number?: string
  overhead_id?: string
  overhead_name?: string
  overhead_cost_perqty?: number
  total_overhead_cost?: number
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}
