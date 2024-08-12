import clsx from 'clsx'
import DropdownRawMaterial from './DropdownRawMaterial'
import {useState} from 'react'
import {useFormikContext} from 'formik'

type RowForm = {
  raw_material: any
  quantity: string
}

const RawMaterialRowForm = ({push}) => {
  const {values, setFieldValue} = useFormikContext<any>()
  const [form, setForm] = useState<RowForm>({
    raw_material: null,
    quantity: '',
  })

  const handleAdd = () => {
    // handle push
    if (!form.raw_material || !form.quantity) {
      return
    }
    const rawMaterials = values?.raw_material
    const isExist = rawMaterials?.some((x) => x.raw_material?.value === form.raw_material?.value)
    if (isExist) {
      setFieldValue(
        'raw_material',
        rawMaterials?.map((x) => {
          return {
            ...x,
            qty: form.quantity,
          }
        })
      )
      setForm({raw_material: null, quantity: ''})
      return
    }
    push({
      __isNew__: true,
      raw_material: {
        ...form.raw_material,
        raw: {
          ...form.raw_material.raw,
          bom: 0,
        },
      },
      qty: form.quantity,
    })
    setForm({raw_material: null, quantity: ''})
  }

  return (
    <tr>
      <td className='w-50' colSpan={3}>
        <DropdownRawMaterial
          value={form.raw_material}
          onChange={(newValue: any) => {
            setForm({...form, raw_material: newValue})
          }}
        />
      </td>
      <td className='w-125px'></td>
      <td className='w-125px'></td>
      <td className='w-150px'>
        <div className='d-flex flex-row gap-3'>
          <div className='d-flex w-100'>
            <div className='input-group'>
              <input
                type='text'
                className={clsx('form-control', {
                  // 'is-invalid': Boolean(errors?.details?.[index]?.quantity),
                })}
                aria-label='Quantity'
                aria-describedby='qty'
                disabled={!Boolean(form?.raw_material)}
                // onBlur={handleBlur(`raw_material.[${index}].qty`)}
                // value={(values?.raw_material?.[index]?.qty || '')?.toString()}
                value={form.quantity}
                onChange={(e) => {
                  try {
                    parseInt(e.target.value)
                    setForm({...form, quantity: e.target.value})
                  } catch (error) {}
                }}
              />
              <span className='input-group-text' style={{fontSize: 12}} id='qty'>
                {form?.raw_material?.raw?.large_unit_name || 'unit'}
              </span>
            </div>
          </div>
        </div>
      </td>
      <td>
        <button className='btn btn-primary w-100' type='button' onClick={handleAdd}>
          Add
        </button>
      </td>
    </tr>
  )
}

export default RawMaterialRowForm
