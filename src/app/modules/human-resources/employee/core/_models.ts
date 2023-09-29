export interface IPegawai {
    id?: number
    url_image?: string
    fullname?: string
    nickname?: string
    job_title?: string
    phone_number?: string
    email?: string
    join_date?: string
  }
  
  export const IPegawaiDummyState: IPegawai[] = [
    {
      id: 1,
      url_image: '300-1.jpg',
      fullname: 'Dewi Ningsih',
      nickname: 'Icha',
      job_title: 'Therapist',
      phone_number: '081122334455',
      email: 'icha.alaya@gmail.com',
      join_date: '20 September 2020',
    },
    {
      id: 2,
      url_image: '300-2.jpg',
      fullname: 'Santi Astuti',
      nickname: 'Lisa',
      job_title: 'Therapist',
      phone_number: '081122334455',
      email: 'lisa.alaya@gmail.com',
      join_date: '2 February 2020',
    },
    {
      id: 3,
      url_image: '300-3.jpg',
      fullname: 'Lila Astrid',
      nickname: 'Jane',
      job_title: 'Therapist',
      phone_number: '081122334455',
      email: 'jane.alaya@gmail.com',
      join_date: '11 January 2021',
    },
  ]
  