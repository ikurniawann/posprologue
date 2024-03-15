import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { FC, useMemo } from 'react'
import { useProductPrice } from '../../../core/PriceProvider'
import { VariantCombination } from '../../../core/_models'
import Select, { components } from 'react-select'
import clsx from 'clsx'

type Props = {
  isEnd: boolean
  combination: VariantCombination
}

const discountOpts = [
  {
    label: 'Nominal',
    value: 'decimal',
  },
  {
    label: 'Percent',
    value: 'percent',
  },
]

const ProductDiscountCellItem: FC<Props> = ({ isEnd, combination }) => {
  const { form, setForm } = useProductPrice()

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return { ...x, discount: e.target.value }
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
          return { ...x, discount_type: value }
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{ fontSize: 10 }}>
          Discount sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{ fontSize: 10 }}>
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

  if (isEnd) {
    return (
      <div
        className='border-bottom-dashed w-100 p-3 d-flex flex-column justify-content-center'
        style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
      >
        {renderInput()}
        {renderPriceSet()}
      </div>
    )
  }
  return (
    <div className='w-100 p-3 d-flex flex-column justify-content-center' style={{ flex: 1 }}>
      {renderInput()}
      {renderPriceSet()}
    </div>
  )
}

export { ProductDiscountCellItem }
