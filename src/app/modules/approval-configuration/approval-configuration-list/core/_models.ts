export interface IOutlet {
    id?: number
    configuration_name?: string
    transaction_type?: string
    total?: string
    created_by?: string
    approval?: string
  }
  
  export const IOutletDummyState: IOutlet[] = [
    {
      id: 1,
      configuration_name: 'Configuration 1',
      transaction_type: 'Transaction Type 1',
      total: '> Rp 10.000.000,00',
      created_by: 'Dummy 1',
      approval: 'Jhon Doe',
    },
    {
      id: 2,
      configuration_name: 'Configuration 2',
      transaction_type: 'Transaction Type 2',
      total: '> Rp 20.000.000,00',
      created_by: 'Dummy 2',
      approval: 'Jhon Doe',
    },
    {
      id: 3,
      configuration_name: 'Configuration 3',
      transaction_type: 'Transaction Type 3',
      total: '> Rp 30.000.000,00',
      created_by: 'Dummy 3',
      approval: 'Jhon Doe',
    },
    {
      id: 4,
      configuration_name: 'Configuration 4',
      transaction_type: 'Transaction Type 4',
      total: '> Rp 40.000.000,00',
      created_by: 'Dummy 4',
      approval: 'Jhon Doe',
    },
    {
      id: 5,
      configuration_name: 'Configuration 5',
      transaction_type: 'Transaction Type 5',
      total: '> Rp 50.000.000,00',
      created_by: 'Dummy 5',
      approval: 'Jhon Doe',
    },
  ]
  