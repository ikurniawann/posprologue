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
  const [beginningBalances, setBeginningBalances] = useState<BalanceSheet[]>([])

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
    // COA removed: balance sheet table shows empty structure
    setBeginningBalances([
      { assets_liability_number: 1, assets_liability: 'ASSETS', data: [] },
      { assets_liability_number: 2, assets_liability: 'LIABILITIES', data: [] },
      { assets_liability_number: 3, assets_liability: 'EQUITY', data: [] },
    ])
  }, [])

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
