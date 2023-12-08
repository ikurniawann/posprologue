import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductDiscountCellItem} from '../../components/price/ProductDiscountCellItem'
import Select, {components} from 'react-select'
import clsx from 'clsx'

type Props = {
  product: any
}

const discountOpts = [
  {
    label: 'Decimal',
    value: 'decimal',
  },
  {
    label: 'Percent',
    value: 'percent',
  },
]

const ProductDiscountCell: FC<Props> = ({product}) => {
  const {form, setForm} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, discount: e.target.value}
        }

        return x
      })
    )
  }

  const onChangeType = (value) => {
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, discount_type: value}
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Discount sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Discount belum diset
      </span>
    )
  }

  const renderInput = () => (
    <div className='d-flex flex-row gap-3'>
      <div className='min-w-200px'>
        <input
          className='form-control py-2'
          value={currentCombination?.discount}
          onChange={onChange}
        />
      </div>
      <div className='min-w-200px'>
        <Select
          styles={{
            control: (provided) => ({
              ...provided,
              padding: 0,
              minHeight: 36,
              height: 36,
            }),
            input: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
            placeholder: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
            singleValue: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
          }}
          components={{
            IndicatorSeparator: null,
            Control: (props) => (
              <components.Control
                {...props}
                className={clsx(props.className, 'custom-dropdown-control')}
              />
            ),
            Input: (props) => (
              <components.Input
                {...props}
                className={clsx(props.className, 'custom-dropdown-input')}
              />
            ),
          }}
          options={discountOpts}
          value={currentCombination?.discount_type}
          onChange={onChangeType}
        />
      </div>
    </div>
  )

  return (
    <div className='w-100 h-100 min-w-200px'>
      {/* <div className='d-flex flex-column align-items-center h-100'> */}
      {/* {product.combination?.map((comb, i) => (
          <ProductDiscountCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))} */}
      {/* </div> */}
      {renderInput()}
      {renderPriceSet()}
    </div>
  )
}

export {ProductDiscountCell}
