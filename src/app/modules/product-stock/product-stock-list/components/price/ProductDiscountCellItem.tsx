import {VariantCombination} from '@/app/modules/product-price/core/_models'
import {formatRupiah} from '@/app/utils'
import {FC, useMemo} from 'react'

type Props = {
  isMid: boolean
  isEnd: boolean
  combination: VariantCombination
}

const ProductDiscountCellItem: FC<Props> = ({isEnd, isMid, combination}) => {
  const getValue = useMemo(() => {
    // let discount = 0,
    //   price = 0

    // // // change from formatted value to number
    // const currentPrice = parseInt(removeDots(combination?.price?.[0]?.price?.toString()))
    // const currentDiscount = parseInt(removeDots(combination?.price?.[0]?.discount?.toString())) ?? 0

    // // run the discount logic
    // if (combination?.price?.[0]?.discount_type === 'percent') {
    //   discount = currentDiscount ? (currentDiscount / 100) * currentPrice : 0
    //   price = currentPrice - discount
    // } else {
    //   price = currentPrice - currentDiscount
    // }
    const disc = combination?.price?.[0]?.discount ?? 0
    if (combination?.price?.[0]?.discount_type === 'percent') {
      return `${disc}%`
    }
    return `Rp. ${formatRupiah(disc)}`
  }, [combination])

  if (isEnd) {
    if (isMid) {
      return (
        <div
          className='border-bottom-dashed w-100 py-3 d-flex flex-column justify-content-center'
          style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
        >
          <div
            className='form-control bg-white'
            style={{
              borderColor: 'transparent',
              paddingTop: 14.5,
              paddingBottom: 14.7,
            }}
          >
            {getValue}
          </div>
        </div>
      )
    }
    return (
      <div
        className='border-bottom-dashed w-100 py-3 d-flex flex-column justify-content-center'
        style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
      >
        <div
          className='form-control py-2 bg-white'
          style={{
            borderColor: 'transparent',
          }}
        >
          {getValue}
        </div>
      </div>
    )
  }

  return (
    <div className='w-100 py-3 d-flex flex-column justify-content-center' style={{flex: 1}}>
      <div
        className='form-control py-2 bg-white'
        style={{
          borderColor: 'transparent',
        }}
      >
        {getValue}
      </div>
    </div>
  )
}

export {ProductDiscountCellItem}
