export interface IContractEmployee {
  id?: number
  avatar?: string
  name?: string
  outlet_name?: string
  contract_type?: string
  contract_status?: string
  department?: string
  job_title?: string
  length_of_contract?: string
  status?: string
  initials?: {
    label: string
    state: string
  }
}

export const IContractEmployeeDummyState: IContractEmployee[] = [
  {
    id: 1,
    avatar: 'avatars/300-6.jpg',
    name: 'Jhon Doe',
    outlet_name: 'Lorem Ipsum',
    contract_type: 'Consultant',
    contract_status: 'Contract',
    department: 'Human Capital',
    job_title: 'Supervisor Logistic',
    length_of_contract: '5 year',
    status: 'Active',
  },
  {
    id: 2,
    avatar: 'avatars/300-16.jpg',
    name: 'Jhon Wayne Khan',
    outlet_name: 'Lorem Ipsum',
    contract_type: 'Consultant',
    contract_status: 'Contract',
    department: 'Human Capital',
    job_title: 'Supervisor Logistic',
    length_of_contract: '1 year',
    status: 'Active',
  },
  {
    id: 3,
    avatar: 'avatars/300-26.jpg',
    name: 'Katy Parrish',
    outlet_name: 'Lorem Ipsum',
    contract_type: 'Outsourcing',
    contract_status: 'Promotion',
    department: 'Supervisor Logistic',
    job_title: 'Supervisor Logistic',
    length_of_contract: '2 year',
    status: 'Expired',
  },
]
