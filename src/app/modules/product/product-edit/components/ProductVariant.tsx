import {useCallback, useEffect, useMemo, useState} from 'react'
import {KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {
  createProduct,
  createProductVariant,
  deleteProductVariant,
  getProductVariantType,
  updateProduct,
  updateProductVariant,
} from '../../core/_requests'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {Variant} from '../../core/_models'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {uniqBy} from 'lodash'
import {useProductForm} from '../core/ProductFormProvider'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {useSwal} from '@/app/core/SwalProvider'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {CreatableDropdownSelect} from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'
import {toast} from 'react-toastify'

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
  const [updateCreateLoading, setUpdateCreateLoading] = useState<boolean>(false)

  const {id} = useParams()
  const navigate = useNavigate()
  const {data, isReadOnly} = useDetailResponse()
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
    const populatedVariants: any[] = []
    if (variants?.length) {
      variants?.forEach((variant) => {
        variant?.combination?.forEach((combination) => {
          const oneVariant = variantTypes?.find(
            (x) => x.value?.toLowerCase() === combination.type?.toLowerCase()
          )
          if (oneVariant && !types.includes(oneVariant)) {
            types.push(oneVariant)
          }

          populatedVariants.push({
            ...combination,
            sku: variant.sku,
            barcode: variant.barcode,
          })
        })
      })
    }

    if (types.length) {
      const tmpFormVariant: FormVariantProps[] = []
      types.forEach((x) => {
        const rawProductVariants = populatedVariants
          ?.filter((v) => v.type?.toLowerCase() === x.value?.toLowerCase())
          .map(
            (x) =>
              ({
                product_variant_id: x.product_variant_id || '',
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

    let generateSkuWithResult: any = []
    /**
     * If there is a new variant, the new combination will not have
     * a SKU, so we need to check using __isNew__
     */
    combinationResult?.forEach((arrResult: any[]) => {
      let isNew = false
      let processedResult = arrResult.slice(0)
      processedResult?.forEach((v) => {
        if (v.__isNew__) {
          isNew = true
        }
      })

      const obj = {
        result: processedResult,
        sku: '',
        barcode: '',
      }

      data?.variant?.forEach((x, i) => {
        let childMatchCount = 0,
          isMatch = false
        obj.result?.forEach((w) => {
          x?.combination?.forEach((y) => {
            if (y.variant === w.value) {
              childMatchCount++
            } else {
              childMatchCount--
            }
          })
        })

        if (childMatchCount === 0) {
          isMatch = true
        }

        if (isMatch) {
          x?.combination?.forEach((_, idx) => {
            processedResult[idx].sku_code = x.sku
            processedResult[idx].barcode = x.barcode
          })
        }
      })

      obj.sku = processedResult?.[0]?.sku_code || ''
      obj.barcode = processedResult?.[0]?.barcode || ''

      // if (!isNew && !resetSkuAndBarcode) {
      // if (!isNew) {

      //   obj.sku = processedResult[0].sku_code
      //   obj.barcode = processedResult[0].barcode
      // }
      generateSkuWithResult.push(obj)
    })

    generateSkuWithResult = generateSkuWithResult?.map((x, i) => {
      let isNew = false,
        newResult = x?.result?.slice(0)
      newResult?.forEach((v) => {
        if (v.__isNew__) {
          isNew = true
        }
      })

      if (isNew) {
        newResult = newResult?.map((v) => {
          const obj = {...v}
          if (obj.product_variant_id) {
            delete obj.product_variant_id
          }

          return obj
        })
      }

      return {...x, result: newResult}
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

  const handleSubmit = async () => {
    setUpdateCreateLoading(true)
    const body = {
      brand_partnership_id: '',
      category_id: generalFormValue?.category?.value,
      code_product: generalFormValue?.code_product,
      name: generalFormValue?.name,
      image_thumbnail_url: generalFormValue?.image_thumbnail_url,
      images_url: generalFormValue?.images_url,
      tags: generalFormValue?.tags?.map((x) => x.value),
      description: generalFormValue?.description,
      product_variant: [],
      collections: collections?.map((x) => x.value),
      coa_id: generalFormValue?.coa?.value,
    }

    if (id) {
      // processing variant
      const tmpToUpdate: any[] = []
      const toCreate: any[] = []
      generatedVariants.forEach((combination) => {
        let isNew = true
        combination.result?.forEach((x) => {
          if (x.product_variant_id) {
            isNew = false
          }
        })

        /**
         * Different with new combination, for the update, we need to push the combination
         * itself, that will compared with the previous variant combination
         */
        if (!isNew) {
          tmpToUpdate.push(combination)
        }

        /**
         * New Combination
         * ==============================
         * that doesn't exist from API. if some product variant is has product_variant_id
         * it will be undefined, because it combined with variant that hasn't
         * product_variant_id
         */
        if (isNew) {
          combination.result?.forEach((x) => {
            toCreate.push({
              value: x.value,
              type: x.type,
              sku: combination.sku,
              barcode: combination.barcode,
            })
          })
        }
      })

      /**
       * compare with previous variant combination
       * to compare previous variant combination and match the product_variant_id
       * if the combination already exist, check is the name is same, if it is, just
       * change the product_variant_id with previous data and update the SKU and Barcode
       */
      data?.variant?.forEach((x, i) => {
        let isMatch = false,
          tmpUpdateIndex = -1
        tmpToUpdate?.forEach((v, idx) => {
          let childMatchCount = 0
          v?.result?.forEach((w) => {
            x?.combination?.forEach((y) => {
              if (y.variant === w.value) {
                childMatchCount++
              } else {
                childMatchCount--
              }
            })
          })
          if (childMatchCount === 0) {
            isMatch = true
            tmpUpdateIndex = idx
          }
        })
        if (isMatch) {
          x?.combination?.forEach((v, idx) => {
            tmpToUpdate[tmpUpdateIndex].result[idx].product_variant_id = v.product_variant_id
          })
        }
      })

      /**
       * after compared successfully, populated processed variant same shape
       * with toCreate list
       */
      const toUpdate: any[] = []
      tmpToUpdate?.forEach((x) => {
        x.result?.forEach((v) => {
          toUpdate.push({
            product_variant_id: v.product_variant_id,
            value: v.value,
            type: v.type,
            sku: x.sku,
            barcode: x.barcode,
          })
        })
      })

      // check previous variant that doesnt exist
      const toDelete: any[] = []
      data?.variant?.forEach((x) => {
        x?.combination?.forEach((v) => {
          let isExist = false
          toUpdate.forEach((upd) => {
            if (upd.product_variant_id === v.product_variant_id) {
              isExist = true
            }
          })

          if (!isExist) {
            toDelete.push(v)
          }
        })
      })

      if (toCreate?.length) {
        await Promise.all(
          toCreate.map(async (x) => {
            const body = {
              product_id: id,
              sku: x.sku,
              barcode: x.barcode,
              type: x.type,
              variant: x.value,
              weight: 0,
              length: 0,
              width: 0,
              height: 0,
            }

            await createProductVariant(body)
          })
        )
      }

      if (toUpdate?.length) {
        await Promise.all(
          toUpdate.map(async (x) => {
            const body = {
              product_id: id,
              sku: x.sku,
              barcode: x.barcode,
              type: x.type,
              variant: x.value,
              weight: 0,
              length: 0,
              width: 0,
              height: 0,
            }

            await updateProductVariant(x.product_variant_id, body)
          })
        )
      }

      if (toDelete?.length) {
        await Promise.all(
          toDelete.map(async (x) => {
            await deleteProductVariant(x.product_variant_id)
          })
        )
      }

      updateProduct(id, body)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            toast.success('Product berhasil diubah')
            navigate('/master-data/product/list')
          }
        })
        .catch((err) => {
          console.error(err)
        })
        .finally(() => {
          setUpdateCreateLoading(false)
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
          toast.success('Product berhasil dibuat')
          navigate('/master-data/product/list')
        }
      })
      .catch((err) => {
        console.error(err)
      })
      .finally(() => {
        setUpdateCreateLoading(false)
      })
  }

  return (
    <div className='d-flex flex-column gap-5'>
      <div className='card card-flush shadow-wit-2'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Variant</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <label className='form-label'>Add Variant Product</label>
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
                    isDisabled={isReadOnly}
                  />
                </div>
                <div style={{flex: '1'}}>
                  <CreatableDropdownSelect
                    key={`variants-${JSON.stringify(form)}`}
                    placeholder='Variant'
                    value={form?.variants}
                    isMulti
                    onChange={onChangeVariants(ix)}
                    isDisabled={isReadOnly}
                  />
                </div>
                {!isReadOnly && (
                  <button
                    type='button'
                    data-repeater-delete=''
                    disabled={!canDeleteVariant || isReadOnly}
                    onClick={() => deleteVariant(ix)}
                    className='btn btn-sm btn-icon btn-light-danger'
                  >
                    <KTIcon iconName='cross' className='fs-1' />
                  </button>
                )}
              </div>
            ))}
          </div>
          {!isReadOnly && (
            <>
              <div className='form-group mt-5'>
                <button
                  type='button'
                  data-repeater-create=''
                  className='btn btn-sm btn-light-primary'
                  onClick={addAnotherVariant}
                  disabled={!canAddAnotherVariant || isReadOnly}
                >
                  <i className='ki-duotone ki-plus fs-2'></i>Add another variation
                </button>
              </div>
              <div className='d-flex justify-content-end'>
                <button
                  className='btn btn-light btn-sm me-3'
                  disabled={isReadOnly}
                  onClick={() => {
                    updateGeneratedVariants([])
                    setIsVariantGenerated(false)
                  }}
                >
                  Discard
                </button>
                <button
                  className='btn btn-primary btn-sm'
                  disabled={!canGenerate() || isReadOnly}
                  onClick={() => {
                    if (generatedVariants && generatedVariants?.length > 0) {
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
            </>
          )}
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
                            <InputGroup
                              value={x?.sku || ''}
                              onChange={onChangeSku(genIndex)}
                              readOnly={isReadOnly}
                            />
                          </td>
                          <td>
                            <InputGroup
                              value={x?.barcode || ''}
                              onChange={onChangeBarcode(genIndex)}
                              readOnly={isReadOnly}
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
            {isReadOnly ? 'Back' : 'Cancel'}
          </a>
        </Link>
        {!isReadOnly && (
          <button
            className='btn btn-primary'
            disabled={!generalFormValid || !isGeneratedVariantsValid()}
            onClick={handleSubmit}
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  )
}

export {ProductVariant}
