import { FC } from 'react'
import { BalanceSheetAccountNameCell } from './BalanceSheetAccountNameCell'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'

type Props = {
  balanceSheet: BalanceSheet
}

const BalanceSheetCategoryCell: FC<Props> = ({ balanceSheet }) => {

  return <div key={balanceSheet.assets_liability_number + '-category'} className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {balanceSheet.data?.map((detail, i) => {
        if (i < (balanceSheet.data || []).length - 1) {
          return (
            <>
              <div
                key={detail.category?.guid + '-category'}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
              >
                {detail?.category?.category_name?.en}
              </div>
              <BalanceSheetAccountNameCell datum={detail} />
              <div
                key={detail.category?.guid + '-balance-last'}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
              >
                Total {detail?.category?.category_name?.en}
              </div>
            </>
          )
        }
        return (
          <>
            <div key={detail.category?.guid} className='w-100 py-3 d-flex align-items-center fw-bold' style={{ flex: 1 }}>
              {detail?.category?.category_name?.en}
            </div>
            <BalanceSheetAccountNameCell datum={detail} />
            <div
              key={detail.category?.guid + '-category-total'}
              className='border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold'
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
              Total {detail?.category?.category_name?.en}
            </div>
          </>
        )
      })}
    </div>
  </div>

}

export { BalanceSheetCategoryCell }
