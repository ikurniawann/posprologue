import { KTIcon } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Coa, initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'
import { useEffect, useState } from 'react'
import { BeginingBalanceTable } from './beginning-balance-table/BeginingBalanceTable'

type Props = {
  readOnly?: boolean
  currents?: any
  onChange?: any,
  journalType: string
}

const initialForm = {
  account_id: '',
  account_name: '',
  debit: 0,
  credit: 0,
  remarks: '',
}

const JournalEntryFormBeginningBalance: React.FC<Props> = ({ readOnly, currents, onChange, journalType }) => {
  const [formData, setFormData] = useState({
    // Initialize formData with an empty list
    items: [initialForm],
  })
  let [accounts, setAccounts] = useState<Coa[]>([])

  let [beginningBalances, setBeginningBalances] = useState<BalanceSheet[]>([])

  const loadAllCoa = async (page?: number) => {
    try {
      const requestBody = initialFilterCOA
      requestBody!.filter!.order_point = []
      requestBody!.filter!.set_order_point = false
      requestBody!.limit = 10
      requestBody!.page = page ?? 1
      const data = await getCoaDropdown(requestBody)
      const result_data = data?.response?.data!
      if (requestBody?.page === 1) {
        accounts = result_data
        setAccounts(result_data)
      } else {
        const newData = [...accounts, ...result_data]
        accounts = newData
        setAccounts(accounts)
      }
      if (requestBody!.page! < data.response?.total_page!) {
        loadAllCoa(requestBody!.page! + 1)
      }
      return result_data
    } catch (error) {
      console.error(error)
      return null
    }
  }

  const loadCoa = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterCOA
      requestBody!.filter!.set_account_code = inputValue !== ''
      requestBody!.filter!.account_code = inputValue ? inputValue : 'empty'
      requestBody!.filter!.set_account_name = inputValue !== ''
      requestBody!.filter!.account_name = inputValue
      requestBody!.filter!.order_point = []
      requestBody!.filter!.set_order_point = false
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getCoaDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item?.id,
          label: '(' + item?.account_code + ') ' + item?.account_name?.en,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsCoa: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadCoa(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }


  const handleInputChange = (index, value, name: string) => {
    const updatedItems = [...formData.items]
    const current = updatedItems[index]

    if (name === 'account_id') {
      updatedItems[index] = {
        ...current,
        account_id: value.value,
        account_name: value.label,
      } // Update the value at the specified index
    } else {
      updatedItems[index] = {
        ...current,
        [name]:
          name === 'debit' || name === 'credit' ? parseInt(value.target.value) : value.target.value,
      } // Update the value at the specified index
    }

    setFormData({
      ...formData,
      items: updatedItems,
    })
    onChange(updatedItems)
  }

  const handleRemoveItem = (index) => {
    if (formData.items.length === 1) {
      setFormData({
        items: [initialForm],
      })
      return
    }
    const updatedItems = [...formData.items]
    updatedItems.splice(index, 1) // Remove the item at the specified index
    setFormData({
      ...formData,
      items: updatedItems,
    })
    onChange(updatedItems)
  }

  useEffect(() => {
    if (currents && currents.length > 0) {
      setFormData({ items: currents })
    } else {
      setFormData({ items: [initialForm] })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currents])

  useEffect(() => {
    loadAllCoa()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const categoryAssets = accounts?.filter((item) =>
      item.account_category?.assets_liabilities === 1
    ).map((item) => item.account_category?.guid)
    const categoryLiabilities = accounts?.filter((item) =>
      item.account_category?.assets_liabilities === 2
    ).map((item) => item.account_category?.guid)
    const categoryEqualities = accounts?.filter((item) =>
      item.account_category?.assets_liabilities === 3
    ).map((item) => item.account_category?.guid)

    const uniqueCategoryAssests = Array.from(new Set(categoryAssets));
    const uniqueCategoryLiabilities = Array.from(new Set(categoryLiabilities));
    const uniqueCategoryEqualities = Array.from(new Set(categoryEqualities));

    const newValue = [
      {
        assets_liability_number: 1,
        assets_liability: 'ASSETS',
        data: uniqueCategoryAssests?.map((itemCategory) => {
          const category = accounts?.find((item) =>
            item?.account_category?.guid! === itemCategory
          )?.account_category
          const account_data = accounts?.filter((item) =>
            item?.account_category?.guid! === itemCategory
          )

          return {
            category: category,
            accounts: account_data.map((item) => {
              return {
                id: item?.id,
                brand: {
                  id: '',
                  brand: ''
                },
                assets_liability: 'ASSETS',
                account_code: item.account_code,
                account_name: item.account_name,
                is_looked: item.is_looked,
                normal_balance: category?.normal_balance ?? 1
              }
            }),
            total_balance_category: 0
          }
        })
      },
      {
        assets_liability_number: 2,
        assets_liability: 'LIABILITIES',
        data: uniqueCategoryLiabilities?.map((itemCategory) => {
          const category = accounts?.find((item) =>
            item?.account_category?.guid! === itemCategory
          )?.account_category
          const account_data = accounts?.filter((item) =>
            item?.account_category?.guid! === itemCategory
          )

          return {
            category: category,
            accounts: account_data.map((item) => {
              return {
                id: item?.id,
                brand: {
                  id: '',
                  brand: ''
                },
                assets_liability: 'LIABILITIES',
                account_code: item.account_code,
                account_name: item.account_name,
                is_looked: item.is_looked,
              }
            }),
            total_balance_category: 0
          }
        })
      },
      {
        assets_liability_number: 3,
        assets_liability: 'EQUITY',
        data: uniqueCategoryEqualities?.map((itemCategory) => {
          const category = accounts?.find((item) =>
            item?.account_category?.guid! === itemCategory
          )?.account_category
          const account_data = accounts?.filter((item) =>
            item?.account_category?.guid! === itemCategory
          )

          return {
            category: category,
            accounts: account_data.map((item) => {
              return {
                id: item?.id,
                brand: {
                  id: '',
                  brand: ''
                },
                assets_liability: 'EQUITY',
                account_code: item.account_code,
                account_name: item.account_name,
                is_looked: item.is_looked,
              }
            }),
            total_balance_category: 0
          }
        })
      },
    ]

    setBeginningBalances(newValue)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accounts])

  return (
    <>
      <div className='card card-flush py-4'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Data Entry</h2>
          </div>
        </div>
        <BeginingBalanceTable beginningBalances={beginningBalances}/>
      </div>
    </>
  )
}

export { JournalEntryFormBeginningBalance }
