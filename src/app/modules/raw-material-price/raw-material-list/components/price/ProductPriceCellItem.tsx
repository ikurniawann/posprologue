import {RawMaterial} from '@/app/modules/raw-material/core/_models'
import {formatRupiah, removeDots} from '@/app/utils'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'

type Props = {
  index?: number
  raw_material?: RawMaterial
}

const ProductPriceCellItem: FC<Props> = ({index, raw_material}) => {
  const {form, setForm} = useProductPrice()

  const currentPrice = useMemo(() => {
    const comb = form.find((x) => x.guid === raw_material?.guid)
    return comb
  }, [form])

  const options = [
    {
      value: raw_material?.large_unit_id,
      label: raw_material?.large_unit_name,
    },
    {
      value: raw_material?.small_unit_id,
      label: raw_material?.small_unit_name,
    },
  ]

  const onChange = (e) => {
    let price = e.target.value?.replaceAll('.', '')
    if (price?.length) {
      try {
        price = parseInt(price)?.toString()
      } catch (error) {
        price = ''
      }
    }

    const copyForm = form
    setForm(
      copyForm.map((x) => {
        if (x.guid === raw_material?.guid) {
          return {...x, price: price?.length ? formatRupiah(price) : ''}
        }

        return x
      })
    )
  }

  const priceFrom = useMemo(() => {
    return currentPrice?.price_from
  }, [currentPrice])

  const renderPriceSet = () => {
    if (!currentPrice?.is_add && parseInt(removeDots(currentPrice?.price?.toString())) >= 0) {
      if (currentPrice?.price_from === 'BOM') {
        return (
          <span className='text-success' style={{fontSize: 10}}>
            Harga Bill of Material
          </span>
        )
      }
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
    const inNum = parseInt(removeDots(currentPrice?.price?.toString()))
    return isNaN(inNum) ? '' : formatRupiah(inNum ?? '')
  }, [currentPrice])

  return (
    <div>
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
            disabled={priceFrom === 'BOM'}
            onChange={onChange}
            style={{borderRadius: '0 0 0 0'}}
          />
          <input
            type='text'
            className='form-control py-2 w-25'
            value={raw_material?.large_unit_name}
            style={{borderRadius: '0 5px 5px 0'}}
            disabled
          />
          {/* <input className='form-control py-2' value={getValue} onChange={onChange} /> */}
        </div>
        {/* <div className='col-3'>
          <Select
            className='h-100'
            placeholder='Unit'
            options={options}
            // value={selectedOption}
            styles={{ control: (base) => ({ ...base, width: '100px' }) }}
          // onChange={handleOptionChange}
          />
        </div> */}
      </div>
      {renderPriceSet()}
    </div>
  )
}

export {ProductPriceCellItem}
