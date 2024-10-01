import {removeDots} from '@/app/utils'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {InitialStockRawMaterial} from '../../../core/_models'

type Props = {
  index?: number
  raw_material?: InitialStockRawMaterial
}

const ProductPriceMinQtyCellItem: FC<Props> = ({index, raw_material}) => {
  const {form, setForm} = useProductPrice()

  const currentPrice = useMemo(() => {
    const comb = form.find((x) => x.guid === raw_material?.guid)
    return comb
  }, [form])

  const onChange = (e) => {
    let minimal_stock = e.target.value?.replaceAll('.', '')
    if (minimal_stock?.length) {
      try {
        minimal_stock = parseInt(minimal_stock)?.toString()
      } catch (error) {
        minimal_stock = ''
      }
    }

    const copyForm = form
    setForm(
      copyForm.map((x) => {
        if (x.guid === raw_material?.guid) {
          return {...x, minimal_stock: minimal_stock?.length ? minimal_stock : ''}
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (
      !currentPrice?.is_add_stock &&
      parseInt(removeDots(currentPrice?.minimal_stock?.toString())) >= 0
    ) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Quantity sudah ditentukan
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Quantity belum ditentukan
      </span>
    )
  }

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(currentPrice?.minimal_stock?.toString()))
    return isNaN(inNum) ? '' : inNum ?? ''
  }, [currentPrice])

  return (
    <div className='row'>
      <div className='d-flex col-12'>
        <input
          type='text'
          className='form-control py-2 w-25'
          value={'Rp.'}
          style={{borderRadius: '5px 0 0 5px'}}
          disabled
        />
        <input
          value={getValue}
          className='form-control py-2 border-start-0 border-end-0'
          onChange={onChange}
          style={{borderRadius: '0 0 0 0'}}
        />
        <input
          type='text'
          className='form-control py-2 w-25'
          value={raw_material?.small_unit_name}
          style={{borderRadius: '0 5px 5px 0'}}
          disabled
        />
      </div>
      {/* <input className='form-control py-2' value={getValue} onChange={onChange} /> */}
    </div>
  )
}

export {ProductPriceMinQtyCellItem}
