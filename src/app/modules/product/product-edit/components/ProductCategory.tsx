import {FilterProductCategory} from '@/app/modules/product-category/core/_models'
import {
  createProductCategory,
  getProductCategories,
} from '@/app/modules/product-category/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {CreatableDropdownSelect} from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
}

const ProductCategory: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isValid = true,
  errorMessage,
  readOnly = false,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const [opts, setOpts] = useState<any>()

  const loadOptionsCategories = async (limit = 10) => {
    try {
      const body = {
        filter: {
          name: '',
          set_name: false,
        },
        page: 1,
        limit,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterProductCategory>

      const resp = await getProductCategories(body)
      if (resp?.response?.code === '00') {
        if ((resp?.response?.data || []).length < (resp?.response?.total_data || 0)) {
          loadOptionsCategories(resp?.response?.total_data)
          return
        }
        setOpts(resp?.response?.data?.map((x) => ({label: x.name, value: x.id})))
        // const {data} = resp.response
        // return {
        //   options: data?.map((x) => ({label: x.name, value: x.id})),
        //   hasMore: page < (resp?.response?.total_page || 0),
        // }
      }

      return []
      // return {options: [], hasMore: false, additional: page}
    } catch (error) {
      return []
      // return {
      //   options: [],
      //   hasMore: false,
      // }
    }
  }

  // const loadOptions: any = async (q, _, additional) => {
  //   const {page} = additional!
  //   const {options: responseOptions, hasMore} = await loadOptionsCategories(q, page)

  //   return {
  //     options: responseOptions,
  //     hasMore,
  //     additional: {
  //       page: page + 1,
  //     },
  //   }
  // }

  // useEffect(() => {
  //   onValueChange(currentValue)
  // }, [currentValue])

  useEffect(() => {
    loadOptionsCategories()
  }, [])

  const handleCreateCategory = (name: string) => {
    const generatedCode = name?.toLowerCase().replaceAll(' ', '-')
    const body = {
      name,
      code_category: generatedCode,
      image_thumbnail_url: null,
      description: null,
    } as any

    createProductCategory(body)
      .then((d) => {
        if (d.response?.code === RESP.SUCCESS) {
          const data = d.response.data
          onValueChange({label: data.name, value: data.id})
        }
      })
      .catch((err) => console.error(err))
  }

  return (
    <div className='col-6 mb-10'>
      <label htmlFor='category-select' className='required form-label'>
        Category
      </label>
      <CreatableDropdownSelect
        className='form-control-solid'
        key={'product-category'}
        placeholder='Select Category'
        onCreateOption={(inputValue) => {
          handleCreateCategory(inputValue)
        }}
        // loadOptions={loadOptions}
        options={opts}
        value={currentValue}
        onBlur={onBlur}
        onChange={(newValues) => onValueChange(newValues)}
        isDisabled={readOnly}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </div>
  )
}

export {ProductCategory}
