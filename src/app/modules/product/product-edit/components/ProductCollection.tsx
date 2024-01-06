import {FilterProductCollection} from '@/app/modules/product-collection/core/_models'
import {getProductCollections} from '@/app/modules/product-collection/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {useEffect} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {
  addProductToCollection,
  createProduct,
  removeProductFromCollection,
  updateProduct,
} from '../../core/_requests'
import {useProductForm} from '../core/ProductFormProvider'

const ProductCollection = () => {
  const {id} = useParams()
  const {data, isReadOnly} = useDetailResponse()
  const navigate = useNavigate()
  const {
    collections,
    generalFormValue,
    generatedVariants,
    isGeneratedVariantsValid,
    updateCollections,
    checkCollections,
  } = useProductForm()

  const loadOptionsCollections = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_code_collection: false,
          code_collection: '',
          set_name: false,
          name: '',
          set_description: false,
          description: '',
          set_order_number: false,
          order_number: 0,
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'DESC',
      } as BaseRequest<FilterProductCollection>

      const resp = await getProductCollections(body)
      if (resp?.response?.code === RESP.SUCCESS) {
        const {data} = resp.response
        return {
          options: (data ?? [])?.map((x) => ({label: x.name, value: x.id})),
          hasMore: page < (resp?.response?.total_page || 0),
        }
      }

      return {options: [], hasMore: false, additional: page}
    } catch (error) {
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadOptionsCollections(q, page)
    
    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    if (data && id) {
      updateCollections(data?.collection?.map((x) => ({value: x.id, label: x.name})) as any[])
    }
  }, [data, id])

  const handleSubmit = async () => {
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
      const {toAdd, toRemove} = checkCollections(data?.collection || [])
      if (toAdd && toAdd?.length) {
        // mapping add collection
        const body = {
          data: toAdd.map((x) => ({
            collection_id: x,
            product_id: [id],
          })),
        }
        await addProductToCollection(body)
      }

      if (toRemove && toRemove?.length) {
        // mapping remove collection
        const body = {
          data: toRemove,
        }
        await removeProductFromCollection(body)
      }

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
    <div className='col-6 mb-10'>
      <label className='form-label'>Collections</label>
      <DropdownSelectAsyncPaginate
        loadOptions={loadOptions}
        placeholder={isReadOnly ? 'No Collection Selected' : 'Select Collections'}
        isMulti
        value={collections}
        onChange={(newValue) => updateCollections(newValue as any[])}
        isDisabled={isReadOnly}
      />
    </div>
  )
}

export {ProductCollection}
