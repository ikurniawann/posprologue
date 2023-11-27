export type RatingByOrder = {
  order_id: string
  brand: RatingByOrderBrand
  sub_brand: RatingByOrderSubBrand
  area: string
  province: string
  outlet: RatingByOrderOutlet
  therapist: RatingByOrderEmployee
  customer: RatingByOrderCustomer
  total: number
  rating: number
}

export type RatingByOrderBrand = {
  name: string
}

export type RatingByOrderSubBrand = {
  name: string
}

export type RatingByOrderOutlet = {
  name: string
}

export type RatingByOrderEmployee = {
  name: string
}

export type RatingByOrderCustomer = {
  name: string
  phone: string
}

export const dummyDataRatingByOrder: Array<RatingByOrder> = [
  {
    order_id: 'ORD0001',
    brand: {
      name: 'Brand Name',
    },
    sub_brand: {
      name: 'Sub Brand Name',
    },
    area: 'WIB',
    province: 'Banten',
    outlet: {
      name: 'Outlet Tanggerang',
    },
    therapist: {
      name: 'Banu Rusman',
    },
    customer: {
      name: 'Arie Anggono',
      phone: '081234567890',
    },
    total: 500000,
    rating: 5,
  },
  {
    order_id: 'ORD0002',
    brand: {
      name: 'Brand Name',
    },
    sub_brand: {
      name: 'Sub Brand Name',
    },
    area: 'WIB',
    province: 'Jawa Barat',
    outlet: {
      name: 'Outlet Bandung',
    },
    therapist: {
      name: 'Yogie',
    },
    customer: {
      name: 'Arie Anggono',
      phone: '081234567890',
    },
    total: 350000,
    rating: 3,
  },
]
