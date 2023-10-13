import {useCallback, useEffect, useMemo, useState} from 'react'
import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {createProduct, getProductVariantType, updateProduct} from '../../core/_requests'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {Variant} from '../../core/_models'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {uniqBy, update} from 'lodash'
import {useProductForm} from '../core/ProductFormProvider'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {useSwal} from '@/app/core/SwalProvider'
import {RESP} from '@/_metronic/helpers/network/network-consts'

interface VariantOptionType extends OptionType {
  sku_code?: string
  barcode?: string
}

export type FormVariantProps = {
  variantType: OptionType | undefined
  variants: Array<VariantOptionType | undefined>
  sku?: string
  barcode?: string
}

const ProductVariant = () => {
  const [variantTypes, setVariantTypes] = useState<Array<OptionType>>([])

  const {id} = useParams()
  const navigate = useNavigate()
  const {data} = useDetailResponse()
  const {swal} = useSwal()
  const {
    generatedVariants,
    isVariantGenerated,
    formVariant,
    generalFormValid,
    generalFormValue,
    collections,
    updateGeneratedVariants,
    setIsVariantGenerated,
    setFormVariant,
    isGeneratedVariantsValid,
  } = useProductForm()

  const populateVariantTypes = (variants: Variant[]) => {
    const types: Array<OptionType> = []
    if (variants?.length) {
      variants?.forEach((variant) => {
        const oneVariant = variantTypes?.find((x) => x.value === variant.type)
        if (oneVariant && !types.includes(oneVariant)) {
          types.push(oneVariant)
        }
      })
    }

    if (types.length) {
      const tmpFormVariant: FormVariantProps[] = []
      types.forEach((x) => {
        const rawProductVariants = variants
          ?.filter((v) => v.type === x.value)
          .map(
            (x) =>
              ({
                label: x.variant,
                value: x.variant,
                sku_code: x.sku,
                barcode: x.barcode,
              } as VariantOptionType)
          )

        let sku = '',
          barcode = ''

        const productVariants = uniqBy(rawProductVariants, (x) => x.value)

        const obj: FormVariantProps = {
          variantType: x,
          variants: productVariants,
          sku,
          barcode,
        }
        tmpFormVariant.push(obj)
      })

      setFormVariant(tmpFormVariant)
      onGenerateCombinations(tmpFormVariant, false)
    }
  }

  // useEffect(() => {
  //   if (formVariant && formVariant?.length) {
  //     let canGenerate = true
  //     formVariant?.forEach((x) => {
  //       if (!x?.variantType || !x?.variants?.length) {
  //         canGenerate = false
  //       }
  //     })

  //     if (canGenerate) {
  //       onGenerateCombinations()
  //     }
  //   }
  // }, [formVariant])

  useEffect(() => {
    if (data && variantTypes?.length) {
      populateVariantTypes(data?.variant || [])
    }
  }, [data, variantTypes])

  const getVariantType = () => {
    getProductVariantType()
      .then((data) => {
        const datas = data?.response?.data?.map(
          (x) =>
            ({
              label: x.product_variant_type,
              value: x.product_variant_type?.toLowerCase(),
            } as OptionType)
        )
        setVariantTypes(datas || [])
      })
      .catch((err) => {
        console.error(err)
      })
  }

  useEffect(() => {
    getVariantType()
  }, [])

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

  const onGenerateCombinations = (variants = formVariant, resetSkuAndBarcode = true) => {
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
        currentCombination.push({...variant, type: currentVariantData?.variantType?.value})
        generateVariantCombinations(data, index + 1, currentCombination, combinations)
        currentCombination.pop()
      }
    }
    const copyFormVariant = [...variants]
    const combinationResult = []
    generateVariantCombinations(copyFormVariant, 0, [], combinationResult)

    const generateSkuWithResult: any = []
    /**
     * If there is a new variant, the new combination will not have
     * a SKU, so we need to check using __isNew__
     */
    combinationResult?.forEach((arrResult: any[]) => {
      let isNew = false
      arrResult?.forEach((v) => {
        if (v.__isNew__) {
          isNew = true
        }
      })

      const obj = {
        result: arrResult,
        sku: '',
        barcode: '',
      }
      if (!isNew && !resetSkuAndBarcode) {
        obj.sku = arrResult[0].sku_code
        obj.barcode = arrResult[0].barcode
      }
      generateSkuWithResult.push(obj)
    })
    updateGeneratedVariants(generateSkuWithResult)

    setIsVariantGenerated(true)
  }

  const getOptions = () => {
    const currentVariantTypes = formVariant
      .filter((x) => Boolean(x.variantType))
      .map((x) => x.variantType?.value)
    return variantTypes?.filter((variant) => !currentVariantTypes?.includes(variant?.value))
  }

  const canDeleteVariant = useMemo(() => formVariant?.length > 1, [formVariant])
  const canAddAnotherVariant = useMemo(
    () => formVariant?.length < variantTypes?.length,
    [formVariant]
  )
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

  // useEffect(() => {
  //   updateGeneratedVariants(generatedCombination)
  // }, [generatedCombination])

  const onChangeSku = (index: number) => (e) => {
    const tmpGeneratedVariants = [...generatedVariants]
    tmpGeneratedVariants[index].sku = e.target.value
    updateGeneratedVariants(tmpGeneratedVariants)
  }

  const onChangeBarcode = (index: number) => (e) => {
    const tmpGeneratedVariants = [...generatedVariants]
    tmpGeneratedVariants[index].barcode = e.target.value
    updateGeneratedVariants(tmpGeneratedVariants)
  }

  const handleSubmit = () => {
    const body = {
      brand_partnership_id: '',
      category_id: generalFormValue?.category?.value,
      code_product: generalFormValue?.code_product,
      name: generalFormValue?.name,
      image_thumbnail_url: '',
      images_url: [],
      tags: generalFormValue?.tags?.map((x) => x.value),
      description: generalFormValue?.description,
      product_variant: [],
      collections: collections?.map((x) => x.value),
    }

    if (id) {
      updateProduct(id, body)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/master-data/product/list')
          }
        })
        .catch((err) => {
          console.error(err)
        })
      return
    }

    if (isGeneratedVariantsValid()) {
      const productVariants = generatedVariants.map((variant) => {
        const obj = {
          sku: variant?.sku,
          barcode: variant?.barcode,
          combination: variant?.result?.map((comb) => ({
            type: comb.type,
            variant: comb.value,
          })),
          weight: 0,
          length: 0,
          width: 0,
          height: 0,
        }

        return obj
      })

      body.product_variant = productVariants as any
    }

    createProduct(body)
      .then((data) => {
        if (data?.response?.code === RESP.SUCCESS) {
          navigate('/master-data/product/list')
        }
      })
      .catch((err) => {
        console.error(err)
      })
  }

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
              className='btn btn-light btn-sm me-3'
              onClick={() => {
                updateGeneratedVariants([])
                setIsVariantGenerated(false)
              }}
            >
              Discard
            </button>
            <button
              className='btn btn-primary btn-sm'
              disabled={!canGenerate()}
              onClick={() => {
                if (generatedVariants) {
                  swal
                    ?.fire({
                      html: 'Apakah anda yakin ingin mengubah varian pada produk ini? Data yang sudah diubah tidak akan bisa dikembalikan lagi.',
                      icon: 'warning',
                      buttonsStyling: false,
                      confirmButtonText: 'Ya, ubah!',
                      cancelButtonText: 'Tidak, batal',
                      showCancelButton: true,
                      customClass: {
                        confirmButton: 'btn fw-bold btn-danger',
                        cancelButton: 'btn fw-bold btn-active-light-primary',
                      },
                    })
                    .then((result) => {
                      if (result.isConfirmed) {
                        onGenerateCombinations()
                      }
                    })
                  return
                }

                onGenerateCombinations()
              }}
            >
              Generate
            </button>
          </div>
        </div>
      </div>
      {isVariantGenerated && (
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
                    {formVariant
                      ?.filter((x) => x?.variantType && x.variants?.length)
                      .map((fv) => (
                        <td key={fv.variantType?.value}>{fv.variantType?.label}</td>
                      ))}
                    <th>SKU</th>
                    <th>Barcode</th>
                  </tr>
                </thead>
                <tbody className='text-gray-600 fw-bold'>
                  {generatedVariants?.map((x: any, genIndex: number) => {
                    return (
                      <>
                        <tr key={`variant-${genIndex}`}>
                          <td>{genIndex + 1}</td>

                          {/* <td>{x?.map((v) => v?.label).join(', ')}</td> */}
                          {x?.result?.map((v) => (
                            <td>{v?.label}</td>
                          ))}

                          <td>
                            <InputGroup value={x?.sku || ''} onChange={onChangeSku(genIndex)} />
                          </td>
                          <td>
                            <InputGroup
                              value={x?.barcode || ''}
                              onChange={onChangeBarcode(genIndex)}
                            />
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
      <div className='d-flex justify-content-end mt-5'>
        <Link to='/master-data/product/list'>
          <a href='#' className='btn btn-light me-5'>
            Cancel
          </a>
        </Link>
        <button
          className='btn btn-primary'
          disabled={!generalFormValid || !isGeneratedVariantsValid()}
          onClick={handleSubmit}
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}

export {ProductVariant}
