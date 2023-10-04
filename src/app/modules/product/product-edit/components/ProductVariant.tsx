import React, {useCallback, useMemo, useState} from 'react'
import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'

const variants = [
  {label: 'Color', value: 'color'},
  {label: 'Size', value: 'size'},
  {label: 'Duration', value: 'duration'},
]

type BaseOption = {
  label: string
  value: any
}
type FormVariantProps = {
  variantType: BaseOption | undefined
  variants: Array<BaseOption | undefined>
}

const initialFormVariant: Array<FormVariantProps> = [
  {
    variantType: undefined,
    variants: [],
  },
]

const ProductVariant = () => {
  const [formVariant, setFormVariant] = useState(initialFormVariant)
  const [generated, setGenerated] = useState<boolean>(false)
  const [generatedCombination, setGeneratedCombination] = useState([])

  const addAnotherVariant = () => {
    setFormVariant((prevValue) => [
      ...prevValue,
      {
        variantType: undefined,
        variants: [],
      },
    ])
  }

  const deleteVariant = (index: number) => {
    const copyFormVariant = [...formVariant]
    setFormVariant(copyFormVariant.filter((_, ix) => ix !== index))
  }

  const onChangeVariantType = (index: number) => (newValue) => {
    const copyVariant = [...formVariant]
    copyVariant[index].variantType = newValue
    setFormVariant(copyVariant)
  }

  const onChangeVariants = (index: number) => (newValue) => {
    const copyVariant = [...formVariant]
    copyVariant[index].variants = newValue
    setFormVariant(copyVariant)
  }

  const onGenerateCombinations = () => {
    const generateVariantCombinations = (
      data: any,
      index: number,
      currentCombination: any[] = [],
      combinations: any[] = []
    ) => {
      if (index === data.length) {
        combinations.push([...currentCombination])
        return
      }

      const currentVariantData = data[index]
      for (const variant of currentVariantData.variants) {
        currentCombination.push(variant)
        generateVariantCombinations(data, index + 1, currentCombination, combinations)
        currentCombination.pop()
      }
    }
    const copyFormVariant = [...formVariant]
    const combinationResult = []
    generateVariantCombinations(copyFormVariant, 0, [], combinationResult)
    setGeneratedCombination(combinationResult)

    setGenerated(true)
  }

  const getOptions = () => {
    const currentVariantTypes = formVariant
      .filter((x) => Boolean(x.variantType))
      .map((x) => x.variantType?.value)
    return variants?.filter((variant) => !currentVariantTypes?.includes(variant?.value))
  }

  const canDeleteVariant = useMemo(() => formVariant?.length > 1, [formVariant])
  const canAddAnotherVariant = useMemo(() => formVariant?.length < variants?.length, [formVariant])
  const canGenerate = useCallback(() => {
    let isCanGenerate = true

    formVariant.forEach((form) => {
      if (isCanGenerate) {
        /**
         * Check variant types is selected
         */
        if (!form.variantType) {
          isCanGenerate = false
        }

        /**
         * Check is variants already selected/created
         */
        if (!form.variants.length) {
          isCanGenerate = false
        }
      }
    })

    return isCanGenerate
  }, [formVariant])

  return (
    <div className='d-flex flex-column gap-5'>
      <div className='card card-flush'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Variant</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <label className='form-label'>Add Product Variations</label>
          <div className='d-flex flex-column gap-3'>
            {formVariant.map((form, ix) => (
              <div
                key={ix}
                data-repeater-item=''
                className='form-group d-flex flex-wrap align-items-center gap-5 w-100'
              >
                <div className='w-100 w-md-200px'>
                  <DropdownSelect
                    key={`variant-type-${JSON.stringify(form)}`}
                    options={getOptions()}
                    placeholder='Select a variation'
                    value={form?.variantType}
                    onChange={onChangeVariantType(ix)}
                    isClearable
                  />
                </div>
                <div style={{flex: '1'}}>
                  <DropdownSelect
                    key={`variants-${JSON.stringify(form)}`}
                    isCreatable
                    placeholder='Variant'
                    value={form?.variants}
                    isMulti
                    onChange={onChangeVariants(ix)}
                  />
                </div>
                <button
                  type='button'
                  data-repeater-delete=''
                  disabled={!canDeleteVariant}
                  onClick={() => deleteVariant(ix)}
                  className='btn btn-sm btn-icon btn-light-danger'
                >
                  <KTIcon iconName='cross' className='fs-1' />
                </button>
              </div>
            ))}
          </div>
          <div className='form-group mt-5'>
            <button
              type='button'
              data-repeater-create=''
              className='btn btn-sm btn-light-primary'
              onClick={addAnotherVariant}
              disabled={!canAddAnotherVariant}
            >
              <i className='ki-duotone ki-plus fs-2'></i>Add another variation
            </button>
          </div>
          <div className='d-flex justify-content-end'>
            <button
              className='btn btn-primary btn-sm'
              disabled={!canGenerate()}
              onClick={onGenerateCombinations}
            >
              Generate
            </button>
          </div>
        </div>
      </div>
      {generated && (
        <div className='card card-flush'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Variant Combinations</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='table-responsive'>
              <table className='table align-middle table-row-dashed fs-6 no-footer'>
                <thead>
                  <tr className='text-start fw-bolder fs-7 text-uppercase gs-0'>
                    <th>No</th>
                    <th>Combination</th>
                    <th>SKU</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className='text-gray-600 fw-bold'>
                  {generatedCombination?.map((x: any[], genIndex: number) => {
                    return (
                      <>
                        <tr key={`variant-${genIndex}`}>
                          <td>{genIndex + 1}</td>

                          <td>{x?.map((v) => v?.label).join(', ')}</td>

                          <td>
                            <InputGroup />
                          </td>
                          <td>
                            <InputGroup />
                          </td>
                        </tr>
                      </>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export {ProductVariant}
