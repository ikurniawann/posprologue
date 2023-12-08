export type Treatment = {
  id: number
  name?: string
  price?: number
  duration?: number
}

export const TREATMENTS: Treatment[] = [
  {
    id: 1,
    name: 'Body Massage',
    price: 350000,
    duration: 90,
  },
  {
    id: 2,
    name: 'Foot Scrub',
    price: 150000,
    duration: 60,
  },
  {
    id: 3,
    name: 'Body Scrub',
    price: 350000,
    duration: 120,
  },
]
