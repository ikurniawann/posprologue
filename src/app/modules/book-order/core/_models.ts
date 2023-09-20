export interface Appoinment {
  id: number
  status: string
  treatments: string[]
  room: string
}

export interface EventItem {
  start?: Date | string
  end?: Date | string
  data?: {appoinment?: Appoinment}
  isDraggable?: boolean
  isResizable?: boolean
  resourceId?: number
}
