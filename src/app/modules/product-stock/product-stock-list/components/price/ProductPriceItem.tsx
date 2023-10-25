import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FC} from 'react'
import {Variant} from '../../../core/_models'

type Props = {
  variant: Variant | undefined
}

const ProductPriceItem: FC<Props> = ({variant}) => {
  return (
    <div className='border rounded p-3'>
      <h5 className='mb-0'>{variant?.combination?.map((x) => x.variant).join(' - ')}</h5>
      <p style={{fontSize: 12}} className='text-muted'>
        {variant?.sku}
      </p>
      <InputGroup
        label='Price'
        placeholder='Rp 100.000'
        type='number'
        // onChange={handleChange('name')}
        // onBlur={handleBlur('name')}
        // value={values.name}
        // isValid={!Boolean(errors.name)}
        // errorMessage={touched?.name ? (errors.name as string) : ''}
      />
    </div>
  )
}

export {ProductPriceItem}
