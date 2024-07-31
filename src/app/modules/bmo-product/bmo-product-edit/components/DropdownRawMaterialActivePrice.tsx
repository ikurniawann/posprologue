import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {initialFilter as initialFilterRawMaterial} from '@/app/modules/raw-material/core/_models'
import {
  getActivePriceRawMaterials,
  getRawMaterials,
} from '@/app/modules/raw-material/core/_requests'

type Props = {
  value: any
  onChange: (newValue: any) => void
  currentId?: any
}

export default function DropdownRawMaterialActivePrice({value, onChange, currentId}: Props) {
  const loadRawMaterial: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterRawMaterial = {
        ...initialFilterRawMaterial,
        filter: {
          ...initialFilterRawMaterial.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getActivePriceRawMaterials(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
          // job_level: 'Job 1',
          // job_level: item?.level?.guid,
          raw: {
            ...item,
            large_unit_id: item.small_unit_id,
            large_unit_name: item.small_unit_name,
            raw_material_id: item.guid,
            raw_material_name: item.name,
          },
        })) || []

      if (currentId) {
        options = options.filter((opt) => opt?.value !== currentId)
      }

      return {
        options,
        hasMore: page < (data?.response?.total_page || 0),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return []
    }
  }

  return (
    <>
      <DropdownSelectAsyncPaginate
        value={value}
        onChange={onChange}
        loadOptions={loadRawMaterial}
      />
    </>
  )
}
