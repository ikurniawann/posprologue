import {FilterProductCollection} from '@/app/modules/product-collection/core/_models'
import {getProductCollections} from '@/app/modules/product-collection/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import React, {useState} from 'react'
import {useProductForm} from '../core/ProductFormProvider'

const ProductCollection = () => {
  const {collections, updateCollections} = useProductForm()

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
          options: data?.map((x) => ({label: x.name, value: x.id})),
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

  return (
    <>
      <div className='card card-flush'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Collection</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <div className='col-12 mb-10'>
            <label className='required form-label'>Add Collections</label>
            <DropdownSelectAsyncPaginate
              loadOptions={loadOptions}
              placeholder='Select Collections'
              isMulti
              value={collections}
              onChange={(newValue) => updateCollections(newValue as any[])}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export {ProductCollection}
