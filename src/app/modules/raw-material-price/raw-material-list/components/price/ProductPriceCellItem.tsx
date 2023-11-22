import {formatRupiah, removeDots} from '@/app/utils'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import { RawMaterial } from '@/app/modules/raw-material/core/_models'

type Props = {
  index?: number,
  raw_material?: RawMaterial,
}

const ProductPriceCellItem: FC<Props> = ({index, raw_material}) => {
  const {form, setForm} = useProductPrice()

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku)
    return comb
  }, [form])

  const onChange = (e) => {
    let price = e.target.value?.replaceAll('.', '')
    if (price?.length) {
      try {
        price = parseInt(price)?.toString()
      } catch (error) {
        price = '0'
      }
    }
    console.log(price)
    // const copyForm = form.slice(0)
    // setForm(
    //   copyForm.map((x) => {
    //     if (x.product_variant_sku) {
    //       return {...x, price: price?.length ? formatRupiah(price) : ''}
    //     }

    //     return x
    //   })
    // )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Harga sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Harga belum diset
      </span>
    )
  }

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(currentCombination?.price?.toString()))
    return formatRupiah(inNum ?? 0)
  }, [currentCombination])

  return (
    <div>
      <div className='d-flex w-100'>
      <input
            type='text'
            className='form-control py-2 w-25'
            value={'Rp.'}
            style={{borderRadius: '5px 0 0 5px'}}
            disabled
          />
       <input
            // value={getValue}
            className='form-control py-2 border-start-0'
            onChange={onChange}
            style={{borderRadius: '0 5px 5px 0'}}
          />
      {/* <input className='form-control py-2' value={getValue} onChange={onChange} /> */}
    </div>
    {renderPriceSet()}
    </div>
    
  )
}

export {ProductPriceCellItem}
